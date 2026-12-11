import { useState } from 'react';
import {
  Check,
  ChevronDown,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Moon,
  Sun,
} from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../../data/portfolioData';

interface FaqAndFooterSectionProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenContact: () => void;
}

const FAQ_ITEMS = [
  {
    q: 'What roles are you currently looking for?',
    a: 'Software Engineer (SDE), Software Developer, and Full-Stack Developer roles or internships where I can apply strong C++, Data Structures & Algorithms, and scalable backend/frontend architecture.',
  },
  {
    q: 'Which tech stacks do you ship fastest in?',
    a: 'C++ for algorithmic systems & problem solving, paired with React.js, Tailwind CSS, Node.js / Express.js, Python FastAPI, MongoDB, SQLite, and JWT / Google OAuth 2.0 on the web stack.',
  },
  {
    q: 'How do you apply C++ and Data Structures & Algorithms in practice?',
    a: 'I use C++ daily for solving algorithmic challenges across trees, graphs, dynamic programming, and sliding-window patterns—translating that time/space complexity discipline directly into faster backend queries, indexing (SQLite FTS5), and clean API architecture.',
  },
  {
    q: 'Have you worked in production or remote team workflows?',
    a: 'Yes—across two remote internships (Codec Technologies and Edunet Foundation AICTE), where I built 3+ full-stack applications and helped reduce average deployment time by around 30%.',
  },
  {
    q: 'How can I review your code or get in touch quickly?',
    a: 'Every project repo is live on github.com/Jinanshi9460, my resume PDF can be downloaded directly from this page, or you can email jainjinanshi18@gmail.com.',
  },
];

const MARQUEE_BADGES = [
  'C++',
  'Data Structures & Algorithms',
  'React.js',
  'Node.js',
  'FastAPI',
  'Express.js',
  'MongoDB',
  'Socket.io',
  'OAuth 2.0 & JWT',
  'SQLite FTS5',
  'Python',
  'Tailwind CSS',
];

export function FaqAndFooterSection({
  theme,
  onToggleTheme,
  onOpenContact,
}: FaqAndFooterSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <>
      {/* Ruled-Paper FAQ Accordion Section */}
      <section id="faq" className="scroll-mt-16 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <div className="text-[11px] font-extrabold tracking-[0.16em] text-[var(--text-accent)] uppercase">
              Questions
            </div>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              The short answers.
            </h2>
          </div>

          <div data-scroll="faq-card" className="lp-card lp-ruled mt-8 overflow-hidden rounded-2xl">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className="border-b border-[var(--border-subtle)] last:border-b-0"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition hover:bg-black/[0.02] dark:hover:bg-white/[0.03]"
                  >
                    <span className="font-display text-base font-extrabold text-[var(--text-primary)] sm:text-lg">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[var(--text-secondary)] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#FF4D29]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final Pastel Yellow CTA Banner (matching "Show your agent the next change.") */}
      <section id="contact" className="scroll-mt-16 px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div
            data-scroll="cta-banner"
            className="relative overflow-hidden rounded-3xl border-2 border-[var(--ink-border)] bg-[var(--bg-tint-yellow)] px-6 py-12 text-center shadow-[6px_6px_0_var(--ink-border)] sm:px-12 sm:py-16"
          >
            {/* Soft corner decorative circles + scrubbed coral sparkle */}
            <svg
              aria-hidden="true"
              viewBox="0 0 40 40"
              data-scroll="cta-sparkle"
              className="pointer-events-none absolute right-6 top-6 h-8 w-8 drop-shadow-xs"
            >
              <path
                d="M20 2 L24 15 L37 19 L24 23 L20 36 L16 23 L3 19 L16 15 Z"
                fill="#FF4D29"
                stroke="#0A0D16"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-[#34D399]/25"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-8 -top-10 h-36 w-36 rounded-full bg-[#FF4D29]/15"
            />

            <h2 className="font-display relative z-10 mx-auto max-w-2xl text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
              Let&apos;s build your{' '}
              <span className="relative inline-block px-2">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 280 76"
                  preserveAspectRatio="none"
                  data-scroll="cta-oval"
                  className="pointer-events-none absolute -inset-x-2 -inset-y-1.5 h-[calc(100%+12px)] w-[calc(100%+16px)] overflow-visible"
                >
                  <ellipse
                    cx="140"
                    cy="38"
                    rx="132"
                    ry="30"
                    transform="rotate(-2 140 38)"
                    fill="none"
                    stroke="#FF4D29"
                    strokeWidth="4"
                  />
                </svg>
                <span className="relative z-10">next product.</span>
              </span>
            </h2>

            <p className="relative z-10 mx-auto mt-4 max-w-xl text-sm text-[var(--text-secondary)] sm:text-base">
              Looking for a Software Engineer skilled in C++, DSA &amp; Full-Stack systems? Send a quick message or download my resume.
            </p>

            <div className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={onOpenContact}
                className="lp-btn inline-flex items-center gap-2 rounded-full bg-[#0A0D16] px-6 py-3 text-sm font-bold text-white"
              >
                <MessageCircle className="h-4 w-4 text-[#FF4D29]" />
                <span>Let&apos;s Talk</span>
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="lp-btn inline-flex items-center gap-2 rounded-full bg-[var(--bg-surface)] px-5 py-3 text-sm font-bold text-[var(--text-primary)]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#16A34A]" />
                    <span>Copied {PORTFOLIO_PROFILE.email}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>{PORTFOLIO_PROFILE.email}</span>
                  </>
                )}
              </button>

              <a
                href={PORTFOLIO_PROFILE.resumePath}
                download="Jinanshi_Resume_SWE_FullStack.pdf"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-bold text-[var(--text-primary)] underline decoration-[#FF4D29] underline-offset-4 hover:text-[#BF2F12]"
              >
                <Download className="h-4 w-4" />
                <span>Resume PDF</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Multi-Column Footer + Infinite Tech Ticker */}
      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <a href="#hero" className="inline-flex items-center gap-2">
                <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden="true">
                  <path
                    d="M16 2.5 19.5 12.5 29.5 16 19.5 19.5 16 29.5 12.5 19.5 2.5 16 12.5 12.5Z"
                    fill="#FF4D29"
                    stroke="#0A0D16"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                  <circle cx="16" cy="16" r="2" fill="#FAF6F0" />
                </svg>
                <span className="font-display text-xl font-extrabold text-[var(--text-primary)]">
                  Jinanshi<span className="text-[#FF4D29]">.</span>
                </span>
              </a>
              <p className="mt-3 max-w-xs text-sm text-[var(--text-secondary)]">
                {PORTFOLIO_PROFILE.fullTitle} building scalable full-stack web apps &amp; intelligent AI workflows.
              </p>

              <div className="mt-4 flex items-center gap-2.5">
                <a
                  href={PORTFOLIO_PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface-raised)] text-[var(--text-primary)] transition hover:border-[#FF4D29]"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PORTFOLIO_PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface-raised)] text-[var(--text-primary)] transition hover:border-[#FF4D29]"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${PORTFOLIO_PROFILE.email}`}
                  aria-label="Email"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface-raised)] text-[var(--text-primary)] transition hover:border-[#FF4D29]"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="md:col-span-3">
              <div className="text-xs font-extrabold tracking-wider text-[var(--text-primary)] uppercase">
                Explore
              </div>
              <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                <li>
                  <a href="#about" className="hover:text-[var(--text-primary)]">
                    About Me
                  </a>
                </li>
                <li>
                  <a href="#projects" className="hover:text-[var(--text-primary)]">
                    Projects
                  </a>
                </li>
                <li>
                  <a href="#skills" className="hover:text-[var(--text-primary)]">
                    Technical Arsenal
                  </a>
                </li>
                <li>
                  <a href="#experience" className="hover:text-[var(--text-primary)]">
                    Experience &amp; Education
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-[var(--text-primary)]">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <div className="text-xs font-extrabold tracking-wider text-[var(--text-primary)] uppercase">
                Direct Contact
              </div>
              <ul className="mt-3 space-y-2.5 text-sm text-[var(--text-secondary)]">
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-[#FF4D29]" />
                  <a
                    href={`mailto:${PORTFOLIO_PROFILE.email}`}
                    className="hover:text-[var(--text-primary)]"
                  >
                    {PORTFOLIO_PROFILE.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Infinite Horizontal Stack Ticker */}
          <div className="mt-10 overflow-hidden border-y border-[var(--border-subtle)] py-4">
            <div className="lp-marquee-track gap-3">
              {[...MARQUEE_BADGES, ...MARQUEE_BADGES].map((item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl border-2 border-[var(--ink-border)] bg-[var(--bg-canvas)] px-4 py-1.5 font-mono text-xs font-bold text-[var(--text-primary)] shadow-[2px_2px_0_var(--ink-border)]"
                >
                  <span className="h-2 w-2 rounded-full bg-[#FF4D29]" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-3 text-xs text-[var(--text-muted)] sm:flex-row">
            <span>
              © {new Date().getFullYear()} {PORTFOLIO_PROFILE.name}. Crafted cleanly for fast reading.
            </span>

            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface-raised)] px-3.5 py-1.5 font-semibold text-[var(--text-primary)] transition hover:border-[var(--ink-border)]"
            >
              {theme === 'light' ? (
                <>
                  <Moon className="h-3.5 w-3.5" /> Switch to Dark Mode
                </>
              ) : (
                <>
                  <Sun className="h-3.5 w-3.5" /> Switch to Paper Mode
                </>
              )}
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
