import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Loader2, Send } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { ContactError, sendContactEmail, type ContactErrorKind } from '@/services/emailService';
import { SectionHeading } from './SectionHeading';

const EMAIL = 'richardbmelath@gmail.com';
const EMAIL_PATTERN = /^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]+$/;
const EMPTY = { name: '', email: '', subject: '', message: '' };
const ease = [0.23, 1, 0.32, 1] as const;

type Field = keyof typeof EMPTY;

const copy = {
  en: {
    name: 'Your name',
    email: 'Your email',
    subject: 'Subject',
    optional: 'optional',
    message: 'Message',
    placeholder: 'What are you working on, and how can I help?',
    send: 'Send message',
    sending: 'Sending',
    missing: { name: 'Please enter your name.', email: 'Please enter a valid email address.', message: 'Please write a short message.' },
    errors: {
      invalid: 'Something in the form was not accepted. Please check your email address and message.',
      busy: 'Too many messages in a short time. Please try again in a few minutes.',
      failed: 'Your message could not be sent. It is still here, so you can try again or email me directly.',
    } satisfies Record<ContactErrorKind, string>,
    sentTitle: 'Message sent',
    sentText: (name: string, email: string) => `Thank you, ${name}. I will reply to ${email}.`,
    again: 'Write another message',
    copyEmail: 'Copy email address',
    copied: 'Copied',
    place: 'Trier, Germany',
    localTime: 'local time',
  },
  de: {
    name: 'Ihr Name',
    email: 'Ihre E-Mail-Adresse',
    subject: 'Betreff',
    optional: 'optional',
    message: 'Nachricht',
    placeholder: 'Woran arbeiten Sie, und wie kann ich helfen?',
    send: 'Nachricht senden',
    sending: 'Wird gesendet',
    missing: { name: 'Bitte geben Sie Ihren Namen ein.', email: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.', message: 'Bitte schreiben Sie eine kurze Nachricht.' },
    errors: {
      invalid: 'Das Formular wurde nicht angenommen. Bitte prüfen Sie E-Mail-Adresse und Nachricht.',
      busy: 'Zu viele Nachrichten in kurzer Zeit. Bitte versuchen Sie es in ein paar Minuten erneut.',
      failed: 'Ihre Nachricht konnte nicht gesendet werden. Der Text ist noch da: Versuchen Sie es erneut oder schreiben Sie mir direkt.',
    } satisfies Record<ContactErrorKind, string>,
    sentTitle: 'Nachricht gesendet',
    sentText: (name: string, email: string) => `Vielen Dank, ${name}. Ich antworte an ${email}.`,
    again: 'Weitere Nachricht schreiben',
    copyEmail: 'E-Mail-Adresse kopieren',
    copied: 'Kopiert',
    place: 'Trier, Deutschland',
    localTime: 'Ortszeit',
  },
};

const LocalTime = () => {
  const { language } = useLanguage();
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 10_000);
    return () => clearInterval(timer);
  }, []);
  const time = new Intl.DateTimeFormat(language === 'de' ? 'de-DE' : 'en-GB', {
    timeZone: 'Europe/Berlin',
    hour: '2-digit',
    minute: '2-digit',
  }).format(now);
  return <>{copy[language].place}, {time} {copy[language].localTime}</>;
};

export const ContactSection = () => {
  const { t, language } = useLanguage();
  const text = copy[language];
  const [form, setForm] = useState(EMPTY);
  const [invalid, setInvalid] = useState<Partial<Record<Field, boolean>>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState<ContactErrorKind | null>(null);
  const [copied, setCopied] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const change = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = e.target.name as Field;
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setInvalid((prev) => ({ ...prev, [field]: false }));
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the address stays visible and selectable
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;

    const data = { name: form.name.trim(), email: form.email.trim(), subject: form.subject.trim(), message: form.message.trim() };
    const problems = { name: !data.name, email: !EMAIL_PATTERN.test(data.email), message: !data.message };
    setInvalid(problems);
    const first = (['name', 'email', 'message'] as const).find((field) => problems[field]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus('sending');
    setError(null);
    try {
      await sendContactEmail(data);
      setStatus('sent');
    } catch (err) {
      setError(err instanceof ContactError ? err.kind : 'failed');
      setStatus('idle');
    }
  };

  const reset = () => {
    setForm(EMPTY);
    setInvalid({});
    setError(null);
    setStatus('idle');
  };

  const fieldProps = (field: Field) => ({
    id: `contact-${field}`,
    name: field,
    value: form[field],
    onChange: change,
    className: 'field',
    'aria-invalid': invalid[field] || undefined,
    'aria-describedby': invalid[field] ? `contact-${field}-error` : undefined,
  });

  const problem = (field: 'name' | 'email' | 'message') =>
    invalid[field] && <p id={`contact-${field}-error`} className="mt-1.5 text-sm font-semibold text-[#ffa3a3]">{text.missing[field]}</p>;

  return (
    <section id="contact" className="scene relative !bg-role px-4 sm:px-6 py-16 lg:py-24 text-white transition-colors duration-500">
      <div className="mx-auto max-w-6xl grid gap-10 lg:gap-16 lg:grid-cols-[1fr_1.1fr] items-center">
        <div>
          <SectionHeading className="!text-6xl sm:!text-7xl lg:!text-8xl">{`${t('contact.title1')} ${t('contact.title2')}`}</SectionHeading>
          <p className="mt-5 max-w-[40ch] text-lg leading-relaxed">{t('contact.desc')}</p>

          <address className="mt-8 not-italic space-y-3 text-lg sm:text-xl font-bold">
            <p className="flex items-center gap-2">
              <a href={`mailto:${EMAIL}`} className="py-1 underline-offset-4 hover:underline">{EMAIL}</a>
              <button type="button" onClick={copyEmail} aria-label={copied ? text.copied : text.copyEmail} className="h-11 w-11 grid place-items-center rounded-md hover:bg-black/20 press">
                {copied ? <Check size={18} /> : <Copy size={18} />}
              </button>
            </p>
            <p className="flex flex-wrap items-center gap-x-6 gap-y-1">
              <a href="tel:+4915510975729" className="py-1 underline-offset-4 hover:underline">+49 155 10975729</a>
              <a href="https://wa.me/4915510975729" target="_blank" rel="noopener noreferrer" className="py-1 underline underline-offset-4">WhatsApp</a>
            </p>
            <p className="text-base font-normal"><LocalTime /></p>
          </address>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          transition={{ duration: 0.7, ease }}
          className="rounded-2xl bg-paper text-ink p-5 sm:p-8 lg:min-h-[32rem] flex flex-col justify-center"
        >
          <AnimatePresence mode="wait" initial={false}>
            {status === 'sent' ? (
              <motion.div key="sent" role="status" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="py-6">
                <svg viewBox="0 0 96 96" className="w-24 h-24" aria-hidden="true">
                  <motion.circle cx="48" cy="48" r="46" fill="rgb(var(--role))" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', duration: 0.6, bounce: 0.25 }} />
                  <motion.path d="M28 50 L42 64 L69 35" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, delay: 0.3, ease }} />
                </svg>
                <h3 className="mt-6 font-display text-5xl leading-none">{text.sentTitle}</h3>
                <p className="mt-3 text-lg leading-relaxed text-ink-soft break-words">{text.sentText(form.name.trim(), form.email.trim())}</p>
                <button type="button" onClick={reset} className="mt-7 h-12 px-5 rounded-md btn-secondary">{text.again}</button>
              </motion.div>
            ) : (
              <motion.form key="form" ref={formRef} onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.2 }} className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block font-bold">{text.name}</label>
                  <input {...fieldProps('name')} autoComplete="name" maxLength={100} />
                  {problem('name')}
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-2 block font-bold">{text.email}</label>
                  <input {...fieldProps('email')} type="email" autoComplete="email" maxLength={254} />
                  {problem('email')}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="contact-subject" className="mb-2 block font-bold">
                    {text.subject} <span className="font-normal text-ink-soft">({text.optional})</span>
                  </label>
                  <input {...fieldProps('subject')} maxLength={200} />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="contact-message" className="mb-2 block font-bold">{text.message}</label>
                  <textarea {...fieldProps('message')} rows={5} maxLength={5000} placeholder={text.placeholder} className="field resize-y min-h-[8rem]" />
                  {problem('message')}
                </div>

                {error && <p role="alert" className="sm:col-span-2 rounded-md bg-[#4a1d22] p-4 leading-relaxed text-white">{text.errors[error]}</p>}

                <button type="submit" disabled={status === 'sending'} className="sm:col-span-2 h-14 rounded-md btn-primary text-lg flex items-center justify-center gap-2.5 disabled:cursor-wait">
                  {status === 'sending' ? <Loader2 size={20} className="animate-spin" aria-hidden="true" /> : <Send size={19} aria-hidden="true" />}
                  {status === 'sending' ? text.sending : text.send}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
