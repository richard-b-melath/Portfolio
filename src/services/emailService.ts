export interface ContactFormData {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

/** 'invalid' = the visitor can correct it, 'busy' = too many tries, 'failed' = nothing got through */
export type ContactErrorKind = 'invalid' | 'busy' | 'failed';

export class ContactError extends Error {
  constructor(readonly kind: ContactErrorKind) {
    super(`Contact form: ${kind}`);
  }
}

const RELAY_URL = 'https://formsubmit.co/ajax/richardbmelath@gmail.com';

const postJson = (url: string, body: unknown) =>
  fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body),
  });

/** Sends through the site's own mail server. Returns false when that server is down or not set up. */
async function sendDirect(data: ContactFormData): Promise<boolean> {
  let response: Response;
  try {
    response = await postJson('/api/send-email', data);
  } catch (err) {
    console.warn('Mail endpoint unavailable, using the relay:', err);
    return false;
  }

  // Problems the visitor has to resolve; the relay must not be used to get around them
  if (response.status === 400) throw new ContactError('invalid');
  if (response.status === 403) throw new ContactError('failed');
  if (response.status === 429) throw new ContactError('busy');

  const json = await response.json().catch(() => null);
  return response.ok && json?.success === true;
}

/** Backup for when the mail server cannot be used. */
async function sendViaRelay(data: ContactFormData): Promise<boolean> {
  try {
    const response = await postJson(RELAY_URL, {
      name: data.name,
      email: data.email,
      _subject: `[Portfolio] ${data.subject || 'New message'} from ${data.name}`,
      message: data.message,
      _template: 'table',
      _captcha: 'false',
    });
    // FormSubmit answers 200 with success "false" when it has not accepted the message
    const json = await response.json();
    return response.ok && String(json.success) === 'true';
  } catch (err) {
    console.error('Mail relay error:', err);
    return false;
  }
}

/** Resolves once the message has been accepted, otherwise throws a ContactError. */
export async function sendContactEmail(data: ContactFormData): Promise<void> {
  if (await sendDirect(data)) return;
  if (await sendViaRelay(data)) return;
  throw new ContactError('failed');
}
