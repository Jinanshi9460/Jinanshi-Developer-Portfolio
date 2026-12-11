import { useEffect, useState, type FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, Check, Copy, ExternalLink, Loader2, Mail, Send, X } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CONTACT_TOPICS = ['Full-Time SWE', 'Internship', 'Project Collab', 'General'] as const;
type ContactTopic = (typeof CONTACT_TOPICS)[number];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SUBMIT_TIMEOUT_MS = 8000;

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [topic, setTopic] = useState<ContactTopic>('Full-Time SWE');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle');
  const [deliveryMode, setDeliveryMode] = useState<'api' | 'mail'>('api');
  const [errorMessage, setErrorMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const emailJsServiceId = (import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined)?.trim();
  const emailJsTemplateId = (import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined)?.trim();
  const emailJsPublicKey = (import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined)?.trim();
  const hasEmailJsConfig = Boolean(emailJsServiceId && emailJsTemplateId && emailJsPublicKey);
  const web3FormsKey = (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined)?.trim();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const resetForm = () => {
    setName('');
    setSenderEmail('');
    setTopic('Full-Time SWE');
    setMessage('');
    setHoneypot('');
    setStatus('idle');
    setErrorMessage('');
  };

  const handleClose = () => {
    if (status === 'sent') resetForm();
    onClose();
  };

  const buildMailUrls = () => {
    const cleanName = name.trim() || 'Visitor';
    const subjectText = `Portfolio [${topic}] Inquiry from ${cleanName}`;
    const bodyText = `Name: ${cleanName}\nEmail: ${senderEmail.trim()}\nTopic: ${topic}\n\n${message.trim()}`;
    const subject = encodeURIComponent(subjectText);
    const body = encodeURIComponent(bodyText);

    return {
      mailtoUrl: `mailto:${PORTFOLIO_PROFILE.email}?subject=${subject}&body=${body}`,
      gmailUrl: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        PORTFOLIO_PROFILE.email
      )}&su=${subject}&body=${body}`,
    };
  };

  const openMailClientFallback = () => {
    const { mailtoUrl } = buildMailUrls();
    window.location.href = mailtoUrl;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (honeypot) return;

    const cleanName = name.trim();
    const cleanEmail = senderEmail.trim();
    const cleanMessage = message.trim();

    if (cleanName.length < 2) {
      setStatus('error');
      setErrorMessage('Please enter your name.');
      return;
    }
    if (!EMAIL_PATTERN.test(cleanEmail)) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (cleanMessage.length < 10) {
      setStatus('error');
      setErrorMessage('Please write a short message (at least 10 characters).');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), SUBMIT_TIMEOUT_MS);
    const subjectLine = `Portfolio [${topic}] Inquiry from ${cleanName}`;

    try {
      // 1. Try custom HTML backend route (/api/contact -> Resend) first
      let deliveredViaResend = false;
      const apiRes = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          topic,
          subject: subjectLine,
          message: cleanMessage,
        }),
      }).catch(() => null);

      if (apiRes && apiRes.ok) {
        deliveredViaResend = true;
      } else if (apiRes && apiRes.status !== 404 && apiRes.status !== 503) {
        const apiErr = (await apiRes.json().catch(() => ({}))) as { error?: string };
        throw new Error(apiErr.error || 'Email service failed to send message.');
      }

      if (!deliveredViaResend) {
        if (hasEmailJsConfig && emailJsServiceId && emailJsTemplateId && emailJsPublicKey) {
          const timeoutPromise = new Promise<never>((_, reject) => {
            controller.signal.addEventListener('abort', () => {
              reject(new DOMException('Request timed out', 'AbortError'));
            });
          });

          await Promise.race([
            emailjs.send(
              emailJsServiceId,
              emailJsTemplateId,
              {
                name: cleanName,
                email: cleanEmail,
                from_name: cleanName,
                from_email: cleanEmail,
                reply_to: cleanEmail,
                topic,
                subject: subjectLine,
                message: cleanMessage,
              },
              { publicKey: emailJsPublicKey }
            ),
            timeoutPromise,
          ]);
        } else if (web3FormsKey) {
          const response = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            signal: controller.signal,
            body: JSON.stringify({
              access_key: web3FormsKey,
              name: cleanName,
              email: cleanEmail,
              replyto: cleanEmail,
              subject: subjectLine,
              topic,
              message: cleanMessage,
            }),
          });

          const data = (await response.json().catch(() => ({}))) as {
            success?: boolean | string;
            message?: string;
          };

          const isOk = response.ok && (data.success === true || data.success === 'true');
          if (!isOk) {
            throw new Error(
              data.message || 'Email API rejected the request. Check your form key.'
            );
          }
        } else {
          setDeliveryMode('mail');
          setStatus('sent');
          openMailClientFallback();
          return;
        }
      }

      setDeliveryMode('api');
      setStatus('sent');
    } catch (err) {
      const timedOut = err instanceof DOMException && err.name === 'AbortError';
      setStatus('error');
      setErrorMessage(
        timedOut
          ? 'Request timed out. Use your mail app or Gmail below to send directly.'
          : err instanceof Error
            ? `${err.message} Use your mail app or Gmail below instead.`
            : 'Network error while sending. Use your mail app or Gmail below instead.'
      );
    } finally {
      window.clearTimeout(timeoutId);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const { gmailUrl, mailtoUrl } = buildMailUrls();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="lp-card relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-3xl p-6 sm:p-7"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close contact dialog"
              className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[var(--ink-border)] bg-[var(--bg-surface-raised)] text-[var(--text-primary)] transition hover:bg-[#FF4D29] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <h3
              id="contact-modal-title"
              className="font-display text-2xl font-extrabold text-[var(--text-primary)]"
            >
              Let&apos;s <span className="text-[#FF4D29]">Talk</span>
            </h3>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Send a message directly to Jinanshi or copy her email below.
            </p>

            <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-[var(--ink-border)] bg-[var(--bg-tint-yellow)] px-3.5 py-2.5 text-xs">
              <span className="truncate font-mono font-semibold text-[var(--text-primary)]">
                {PORTFOLIO_PROFILE.email}
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex shrink-0 items-center gap-1 font-bold text-[#BF2F12] hover:underline dark:text-[#FF7352]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" /> Copy
                  </>
                )}
              </button>
            </div>

            {status === 'sent' ? (
              <div className="mt-5 rounded-2xl border-2 border-[var(--ink-border)] bg-[var(--bg-tint-mint)] p-5 text-center shadow-[3px_3px_0_var(--ink-border)]">
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border-2 border-[var(--ink-border)] bg-[#22C55E] text-white">
                  <Check className="h-5 w-5" />
                </div>
                <h4 className="font-display mt-3 text-lg font-extrabold text-[var(--text-primary)]">
                  {deliveryMode === 'api' ? 'Message Sent!' : 'Ready to Send!'}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {deliveryMode === 'api' ? (
                    <>
                      Thanks {name.trim()} — your {topic.toLowerCase()} note was delivered to{' '}
                      <span className="font-semibold text-[var(--text-primary)]">
                        {PORTFOLIO_PROFILE.email}
                      </span>
                      .
                    </>
                  ) : (
                    <>
                      Your mail app should open with everything pre-filled. You can also open this
                      directly in Gmail below.
                    </>
                  )}
                </p>

                {deliveryMode === 'mail' && (
                  <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                    <a
                      href={gmailUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--ink-border)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-bold text-[var(--text-primary)] transition hover:border-[#FF4D29]"
                    >
                      <ExternalLink className="h-3.5 w-3.5 text-[#FF4D29]" />
                      Open in Gmail
                    </a>
                    <a
                      href={mailtoUrl}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--ink-border)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-bold text-[var(--text-primary)] transition hover:border-[#FF4D29]"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Mail App
                    </a>
                  </div>
                )}

                <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="rounded-full border border-[var(--ink-border)] bg-[var(--bg-surface)] px-4 py-1.5 text-xs font-bold text-[var(--text-primary)] transition hover:bg-[var(--bg-surface-raised)]"
                  >
                    Send Another
                  </button>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="lp-btn lp-cta-gradient rounded-full px-5 py-1.5 text-xs font-bold text-white"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-3.5">
                {/* Spam honeypot */}
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />

                {/* Topic selector chips */}
                <div>
                  <span className="mb-1.5 block text-xs font-bold text-[var(--text-secondary)]">
                    Inquiry Topic
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {CONTACT_TOPICS.map((item) => {
                      const active = topic === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setTopic(item)}
                          className={`rounded-full border px-3 py-1 text-[11px] font-bold transition ${
                            active
                              ? 'border-[var(--ink-border)] bg-[#0A0D16] text-white dark:bg-[#FF4D29]'
                              : 'border-[var(--border-strong)] bg-[var(--bg-surface-raised)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1 block text-xs font-bold text-[var(--text-secondary)]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (status === 'error') setStatus('idle');
                    }}
                    placeholder="Alex Sharma"
                    className="w-full rounded-xl border-2 border-[var(--border-strong)] bg-[var(--bg-surface-raised)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none transition focus:border-[#FF4D29]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1 block text-xs font-bold text-[var(--text-secondary)]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => {
                      setSenderEmail(e.target.value);
                      if (status === 'error') setStatus('idle');
                    }}
                    placeholder="alex@company.com"
                    className="w-full rounded-xl border-2 border-[var(--border-strong)] bg-[var(--bg-surface-raised)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none transition focus:border-[#FF4D29]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1 block text-xs font-bold text-[var(--text-secondary)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (status === 'error') setStatus('idle');
                    }}
                    placeholder="Hi Jinanshi, I'd love to discuss a software engineering role..."
                    className="w-full resize-none rounded-xl border-2 border-[var(--border-strong)] bg-[var(--bg-surface-raised)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none transition focus:border-[#FF4D29]"
                  />
                </div>

                {status === 'error' && errorMessage && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border border-[#DC2626]/40 bg-[#FEF2F2] px-3 py-2 text-xs text-[#991B1B] dark:bg-[#450A0A]/40 dark:text-[#FCA5A5]"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <div className="space-y-1.5">
                      <p>{errorMessage}</p>
                      <div className="flex flex-wrap gap-3">
                        <a
                          href={gmailUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-bold underline underline-offset-2"
                        >
                          <ExternalLink className="h-3 w-3" /> Open in Gmail
                        </a>
                        <button
                          type="button"
                          onClick={openMailClientFallback}
                          className="inline-flex items-center gap-1 font-bold underline underline-offset-2"
                        >
                          <Mail className="h-3 w-3" /> Open Mail App
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="lp-btn lp-cta-gradient inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-75"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" /> Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
