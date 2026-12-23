export interface ContactFormData {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

export interface EmailDispatchResponse {
  success: boolean;
  provider: 'google_smtp' | 'formsubmit_fallback';
  messageId?: string;
  recipient: string;
  timestamp: string;
  ticketId: string;
  error?: string;
}

// Problems the visitor has to resolve; the fallback must not be used to get around them
const VISITOR_ERROR_STATUSES = [400, 403, 429];

export async function sendContactEmail(data: ContactFormData): Promise<EmailDispatchResponse> {
  const ticketId = `TX-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
  const nowIso = new Date().toISOString();
  const primaryRecipient = 'richardbmelath@gmail.com';

  // 1. Try primary SMTP endpoint (/api/send-email)
  let visitorError: string | null = null;
  try {
    const response = await fetch('/api/send-email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        ...data,
        ticketId,
      }),
    });

    if (response.ok) {
      const json = await response.json();
      if (json.success) {
        return {
          success: true,
          provider: 'google_smtp',
          messageId: json.messageId,
          recipient: json.recipient || primaryRecipient,
          timestamp: json.timestamp || nowIso,
          ticketId,
        };
      }
    } else if (VISITOR_ERROR_STATUSES.includes(response.status)) {
      const json = await response.json();
      visitorError = json.error || 'Your message could not be sent.';
    } else {
      console.warn(`SMTP endpoint failed with status ${response.status}, using fallback.`);
    }
  } catch (err) {
    console.warn('SMTP endpoint unavailable, using fallback:', err);
  }

  if (visitorError) throw new Error(visitorError);

  // 2. Fallback to FormSubmit AJAX (uses SMTP mailer to forward to richardbmelath@gmail.com)
  // Used on static hosting, or when the SMTP endpoint is down or not configured
  try {
    const fallbackRes = await fetch(`https://formsubmit.co/ajax/${primaryRecipient}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        _subject: `[Portfolio Dispatch ${ticketId}] ${data.subject || 'New Message'} from ${data.name}`,
        message: data.message,
        ticketId,
        _template: 'table',
        _captcha: 'false',
      }),
    });

    // FormSubmit answers 200 with success "false" when it has not accepted the message
    const fallbackJson = await fallbackRes.json();
    if (fallbackRes.ok && String(fallbackJson.success) === 'true') {
      return {
        success: true,
        provider: 'formsubmit_fallback',
        recipient: primaryRecipient,
        timestamp: nowIso,
        ticketId,
      };
    }
    console.error('Fallback email delivery rejected:', fallbackJson.message);
  } catch (fallbackErr) {
    console.error('Fallback email delivery error:', fallbackErr);
  }

  throw new Error(
    `Your message could not be delivered. Please write directly to ${primaryRecipient}`
  );
}
