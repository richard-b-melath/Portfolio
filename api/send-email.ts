import type { IncomingMessage, ServerResponse } from 'node:http';
// The .js extension is required: Vercel runs this as a native ES module
import { sendPortfolioEmail, statusForResult } from '../src/server/smtpService.js';

type ApiRequest = IncomingMessage & { body?: unknown };
type ApiResponse = ServerResponse & {
  status: (code: number) => ApiResponse;
  json: (body: unknown) => void;
};

const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;

// Best effort: each serverless instance keeps its own counts
const recentRequests = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  for (const [key, times] of recentRequests) {
    if (now - times[times.length - 1] > RATE_WINDOW_MS) recentRequests.delete(key);
  }

  const times = (recentRequests.get(ip) || []).filter((time) => now - time < RATE_WINDOW_MS);
  if (times.length >= RATE_LIMIT) return true;

  recentRequests.set(ip, [...times, now]);
  return false;
}

function clientIp(req: ApiRequest): string {
  const header = req.headers['x-real-ip'] || req.headers['x-forwarded-for'];
  const value = Array.isArray(header) ? header[0] : header;
  return value?.split(',')[0].trim() || req.socket?.remoteAddress || 'unknown';
}

function isCrossSite(req: ApiRequest): boolean {
  const { origin, host } = req.headers;
  if (!origin) return false;
  try {
    return new URL(origin).host !== host;
  } catch {
    return true;
  }
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'POST') {
    res.status(405).json({ success: false, error: 'Method Not Allowed. Use POST.' });
    return;
  }

  if (isCrossSite(req)) {
    res.status(403).json({ success: false, error: 'Requests from other sites are not allowed.' });
    return;
  }

  if (isRateLimited(clientIp(req))) {
    res.status(429).json({
      success: false,
      error: 'Too many messages sent. Please try again in a few minutes.',
    });
    return;
  }

  try {
    const payload = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;

    const result = await sendPortfolioEmail(payload, {
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      secure: process.env.SMTP_SECURE,
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
      to: process.env.SMTP_TO,
    });

    res.status(statusForResult(result)).json(result);
  } catch (error) {
    console.error('Serverless send-email error:', error);
    res.status(500).json({ success: false, error: 'Server error while sending email.' });
  }
}
