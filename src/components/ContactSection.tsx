import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  Github, 
  Linkedin, 
  Twitter, 
  Copy, 
  Check, 
  Clock, 
  ShieldCheck, 
  Terminal,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Cpu
} from 'lucide-react';
import { toast } from 'sonner';
import { useLanguage } from '@/context/LanguageContext';
import { sendContactEmail, EmailDispatchResponse } from '@/services/emailService';

export const ContactSection = () => {
  const { t, language } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [currentTime, setCurrentTime] = useState('');
  const [sentReceipt, setSentReceipt] = useState<EmailDispatchResponse | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const primaryEmail = 'richardbmelath@gmail.com';
  const sentViaRelay = sentReceipt?.provider === 'formsubmit_fallback';

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Europe/Berlin',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      };
      setCurrentTime(new Intl.DateTimeFormat(language === 'de' ? 'de-DE' : 'en-GB', options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [language]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedEmail(true);
    toast.success('Email copied to clipboard!');
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleReset = () => {
    setSentReceipt(null);
    setErrorMessage(null);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const { name, email, subject, message } = formData;
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error('Please complete all required fields.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const receipt = await sendContactEmail({
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim(),
        message: message.trim(),
      });

      setSentReceipt(receipt);
      toast.success('Transmission confirmed! Your message was sent to Richard Biju Melath.');
    } catch (err) {
      console.error('Contact form error:', err);
      const msg = err instanceof Error ? err.message : 'Your message could not be sent.';
      setErrorMessage(msg);
      toast.error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 relative scene">
      <div className="container mx-auto max-w-5xl relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="max-w-2xl mb-12"
        >
          <h2 className="text-5xl sm:text-6xl md:text-7xl leading-[0.9] font-display text-ink uppercase">
            {t('contact.title1')} <span>{t('contact.title2')}</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-ink-soft leading-relaxed font-sans">
            {t('contact.desc')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
          {/* Left Column: Direct Info (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-4"
          >
            {/* Direct Contact Card */}
            <div className="panel p-5 sm:p-6 rounded-xl space-y-3">
              <div>
                <h3 className="text-base font-bold text-ink">
                  Richard Biju Melath
                </h3>
                <p className="text-xs text-ink-soft mt-0.5">
                  AI & Software Developer • Data Science
                </p>
              </div>

              {/* Email */}
              <div className="p-3 rounded-lg bg-ink/[0.06] border border-ink/15 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-xs uppercase text-ink-soft">Email</div>
                  <a
                    href={`mailto:${primaryEmail}`}
                    className="text-xs font-semibold text-ink hover:underline truncate block"
                  >
                    {primaryEmail}
                  </a>
                </div>
                <button
                  onClick={() => copyToClipboard(primaryEmail)}
                  className="p-1.5 rounded-md bg-ink/[0.06] hover:bg-ink/15 text-ink hover:text-ink transition-colors shrink-0 cursor-pointer"
                  title="Copy email"
                >
                  {copiedEmail ? <Check size={12} className="text-ink" /> : <Copy size={12} />}
                </button>
              </div>

              {/* Phone */}
              <div className="p-3 rounded-lg bg-ink/[0.06] border border-ink/15 flex items-center justify-between">
                <div>
                  <div className="text-xs uppercase text-ink-soft">{language === 'de' ? 'Mobil' : 'Mobile'}</div>
                  <a
                    href="tel:+4915510975729"
                    className="text-xs font-semibold text-ink hover:underline"
                  >
                    +49 155 10975729
                  </a>
                </div>
                <a
                  href="https://wa.me/4915510975729"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-ink-soft hover:text-ink px-2 py-1 rounded bg-ink/[0.06] hover:bg-ink/15 transition-colors"
                >
                  WhatsApp
                </a>
              </div>

              {/* Location & Time */}
              <div className="p-3 rounded-lg bg-ink/[0.06] border border-ink/15 space-y-1">
                <div className="text-xs uppercase text-ink-soft">Location</div>
                <div className="text-xs text-ink font-sans">
                  {language === 'de' ? 'Trier, Deutschland' : 'Trier, Germany'}
                </div>
                <div className="text-xs text-ink-soft pt-1 flex items-center gap-1">
                  <Clock size={11} />
                  <span>{language === 'de' ? 'Ortszeit' : 'Local time'}: {currentTime || '…'}</span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="panel p-3.5 rounded-xl flex items-center justify-between text-xs">
              <span className="text-ink-soft">Social Profiles:</span>
              <div className="flex items-center gap-2">
                <a
                  href="https://github.com/richard-b-melath"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-md bg-ink/[0.06] hover:bg-ink hover:text-paper text-ink transition-colors"
                  title="GitHub"
                >
                  <Github size={14} />
                </a>
                <a
                  href="https://www.linkedin.com/in/richardbmelath/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-md bg-ink/[0.06] hover:bg-ink hover:text-paper text-ink transition-colors"
                  title="LinkedIn"
                >
                  <Linkedin size={14} />
                </a>
                <a
                  href={`mailto:${primaryEmail}`}
                  className="p-1.5 rounded-md bg-ink/[0.06] hover:bg-ink hover:text-paper text-ink transition-colors"
                  title="Direct Mail"
                >
                  <Mail size={14} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Transmission Form (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 15 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            <div className="panel p-5 sm:p-6 rounded-xl relative">
              {sentReceipt ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35 }}
                  className="py-3 space-y-5"
                >
                  <div className="flex items-start gap-4">
                    <div className="relative flex items-center justify-center shrink-0 mt-0.5">
                      <span className="animate-ping absolute inline-flex h-10 w-10 rounded-full bg-emerald-400 opacity-25" />
                      <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-300">
                        <CheckCircle2 size={20} />
                      </div>
                    </div>
                    <div>
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-400/10 border border-emerald-400/20 text-emerald-300 text-xs font-medium mb-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span>{sentViaRelay ? 'FORMSUBMIT RELAY // ACCEPTED' : 'SMTP 250 OK // INBOX DISPATCHED'}</span>
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-ink ">
                        {t('contact.success.title')}
                      </h3>
                      <p className="text-sm text-ink-soft mt-1 font-sans leading-relaxed">
                        {t(sentViaRelay ? 'contact.success.sub.relay' : 'contact.success.sub')}
                      </p>
                    </div>
                  </div>

                  {/* Telemetry Receipt Box */}
                  <div className="p-4 rounded-xl bg-ink/[0.06] border border-ink/15 space-y-2.5 text-xs ">
                    <div className="flex items-center justify-between pb-2 border-b border-ink/15 text-xs">
                      <span className="text-ink-soft uppercase">
                        {t('contact.success.status')}:
                      </span>
                      <span className="text-emerald-300 font-semibold flex items-center gap-1">
                        <Check size={12} />
                        {t(sentViaRelay ? 'contact.success.delivered.relay' : 'contact.success.delivered')}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <span className="text-ink-soft uppercase">
                        {t('contact.success.recipient')}:
                      </span>
                      <span className="text-ink font-medium truncate max-w-[220px]">
                        {sentReceipt.recipient}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <span className="text-ink-soft uppercase">
                        {t('contact.success.ticket')}:
                      </span>
                      <span className="text-ink font-medium">
                        {sentReceipt.ticketId}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <span className="text-ink-soft uppercase">
                        Gateway Protocol:
                      </span>
                      <span className="text-ink">
                        {sentViaRelay ? 'FormSubmit (formsubmit.co)' : 'Google SMTP (smtp.gmail.com)'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <span className="text-ink-soft uppercase">
                        {t('contact.success.time')}:
                      </span>
                      <span className="text-ink-soft">
                        {new Date(sentReceipt.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                      </span>
                    </div>
                  </div>

                  {/* Reset Action */}
                  <div className="pt-1">
                    <button
                      onClick={handleReset}
                      className="w-full h-10 rounded-lg btn-primary font-semibold text-xs uppercase flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <RefreshCw size={13} />
                      <span>{t('contact.success.reset')}</span>
                    </button>
                  </div>
                </motion.div>
              ) : (
                <>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-ink">{t('contact.form.title')}</h3>
                      <p className="text-xs text-ink-soft mt-0.5">
                        {t('contact.form.sub')}
                      </p>
                    </div>
                    <div className="w-7 h-7 rounded-md bg-ink/[0.06] flex items-center justify-center text-ink">
                      <Send size={13} />
                    </div>
                  </div>

                  {errorMessage && (
                    <div className="mb-4 p-3.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs text-ink flex items-start gap-2.5">
                      <AlertCircle size={16} className="text-amber-300 shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <div className="text-amber-300 font-semibold text-xs">
                          {t('contact.error.title')}
                        </div>
                        <div className="text-sm text-ink font-sans leading-relaxed">
                          {errorMessage}
                        </div>
                        <div className="text-xs text-ink-soft pt-1 ">
                          Direct email channel: <a href={`mailto:${primaryEmail}`} className="text-ink underline">{primaryEmail}</a>
                        </div>
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs uppercase text-ink-soft mb-1">
                          {t('contact.form.name')}
                        </label>
                        <input
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Your name"
                          className="w-full bg-raised border border-ink/35 focus:border-ink rounded-lg px-3 py-2 text-xs text-ink placeholder-ink-soft transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-xs uppercase text-ink-soft mb-1">
                          {t('contact.form.email')}
                        </label>
                        <input
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="your.email@domain.com"
                          className="w-full bg-raised border border-ink/35 focus:border-ink rounded-lg px-3 py-2 text-xs text-ink placeholder-ink-soft transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs uppercase text-ink-soft mb-1">
                        {t('contact.form.subject')}
                      </label>
                      <input
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        placeholder="e.g. Software Role / AI Consulting / Research"
                        className="w-full bg-raised border border-ink/35 focus:border-ink rounded-lg px-3 py-2 text-xs text-ink placeholder-ink-soft transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase text-ink-soft mb-1">
                        {t('contact.form.message')}
                      </label>
                      <textarea
                        name="message"
                        required
                        rows={4}
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Provide details about your project, team, or opportunity..."
                        className="w-full bg-raised border border-ink/35 focus:border-ink rounded-lg px-3 py-2 text-xs text-ink placeholder-ink-soft transition-colors resize-none font-sans"
                      />
                    </div>

                    <div className="pt-1">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full h-10 rounded-lg btn-primary font-semibold text-xs uppercase flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        {isSubmitting ? (
                          <>
                            <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity }}>
                              <RefreshCw size={13} />
                            </motion.div>
                            <span>{t('contact.form.submitting')}</span>
                          </>
                        ) : (
                          <>
                            <Send size={13} />
                            <span>{t('contact.form.submit')}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </>
              )}

              <div className="mt-4 pt-2.5 border-t border-ink/15 flex items-center justify-between text-xs text-ink-soft">
                <span className="flex items-center gap-1">
                  <ShieldCheck size={11} className="text-ink" />
                  Google SMTP Encrypted Gateway
                </span>
                <span>Response Target: &lt; 24h</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <iframe name="hidden_iframe" style={{ display: 'none' }} title="hidden_submission_frame" />
    </section>
  );
};
