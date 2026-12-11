import { CheckCircle2, Play, Sparkles } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../../data/portfolioData';
import { ConnectedWorkflowSection } from './ConnectedWorkflowSection';
import { FlareShowcaseSection } from './FlareShowcaseSection';

const STICKY_NOTES = [
  {
    tilt: '-rotate-1',
    tapeClass: 'lp-tape-pink',
    surfaceClass: 'bg-[#FEF5C8] dark:bg-[#231e10]',
    iconColor: 'text-[#FF4D29]',
    text: 'Build end-to-end apps with React, Node.js, Express, and FastAPI across real multi-role workflows.',
    tag: 'Full-Stack Core',
  },
  {
    tilt: 'rotate-1',
    tapeClass: 'lp-tape',
    surfaceClass: 'bg-[#EAF2FF] dark:bg-[#131d2f]',
    iconColor: 'text-[#3B82F6]',
    text: 'Solve algorithmic challenges in C++ with clean time and space complexity across trees, graphs, DP, and arrays.',
    tag: 'C++ & DSA',
  },
  {
    tilt: '-rotate-[0.8deg]',
    tapeClass: 'lp-tape-mint',
    surfaceClass: 'bg-[#E8F9EE] dark:bg-[#102219]',
    iconColor: 'text-[#16A34A]',
    text: 'Deliver clean algorithms and faster releases backed by C++, DSA, and 2 remote engineering internships.',
    tag: 'Shipping Velocity',
  },
];

export function AboutSketchSection() {
  return (
    <div id="about" className="scroll-mt-16">
      {/* Start Here — 3 Tilted Pastel Sticky Notes with Washi Tape */}
      <section className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <div className="text-xs font-semibold text-[var(--text-secondary)]">
            At a glance
          </div>
          <a
            href="#projects"
            className="lp-btn mt-3 inline-flex items-center gap-2.5 rounded-full bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-bold text-[var(--text-primary)]"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#FF4D29]/40 bg-[#FFF1EC] text-[#FF4D29]">
              <Play className="h-3 w-3 fill-current" />
            </span>
            <span>See 3 real products shipped end-to-end in practice</span>
          </a>

          <div className="mt-14 flex items-center justify-center gap-3">
            <span className="text-xs font-extrabold tracking-[0.16em] text-[var(--text-primary)] uppercase">
              Start Here
            </span>
            <svg width="72" height="12" viewBox="0 0 72 12" fill="none" aria-hidden="true">
              <path
                d="M2 5 Q36 1, 70 4 M4 10 Q36 7, 68 9"
                stroke="#FACC15"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div data-scroll="sticky-grid" className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-3">
            {STICKY_NOTES.map((note) => (
              <div
                key={note.tag}
                data-scroll="sticky-note"
                className={`relative rounded-xl border-2 border-[var(--ink-border)] p-6 text-left shadow-[4px_4px_0_var(--ink-border)] transition duration-200 hover:rotate-0 hover:-translate-y-1 ${note.tilt} ${note.surfaceClass}`}
              >
                {/* Translucent top tape strip */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-1 rounded-xs ${note.tapeClass}`}
                />

                <div className="mt-1 flex items-start gap-3">
                  <CheckCircle2 className={`mt-0.5 h-5 w-5 shrink-0 ${note.iconColor}`} />
                  <p className="text-[15px] leading-relaxed font-semibold text-[var(--text-primary)]">
                    {note.text}
                  </p>
                </div>

                <div className="lp-hand mt-4 text-right text-lg font-bold text-[var(--text-secondary)]">
                  — {note.tag}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ruled Blue-Lined Notebook Summary Card */}
      <section data-scroll="mobile-fade" className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div
            data-scroll="notebook-card"
            className="lp-card lp-ruled relative overflow-hidden rounded-2xl p-6 sm:p-10"
          >
            <div className="flex flex-col gap-8 md:flex-row md:items-center md:gap-10">
              {/* Featured portrait */}
              <div
                data-scroll="notebook-polaroid"
                className="relative mx-auto w-full max-w-[280px] shrink-0 -rotate-2 rounded-xl border-2 border-[var(--ink-border)] bg-[var(--bg-surface)] p-2 shadow-[4px_4px_0_var(--ink-border)] md:mx-0 md:w-[280px]"
              >
                <span
                  aria-hidden="true"
                  className="lp-tape absolute -top-2.5 left-1/2 z-10 h-5 w-14 -translate-x-1/2 rounded-xs"
                />
                <img
                  src="/assets/warm-gradient-corporate-headshot.png"
                  alt="Jinanshi in a corporate navy blazer"
                  className="aspect-[3/4] w-full rounded-lg border border-[var(--ink-border)] object-cover object-top"
                />
                <div className="lp-hand mt-2 text-center text-lg font-bold text-[var(--text-primary)]">
                  Jinanshi · Dev
                </div>
              </div>

              <div className="min-w-0 flex-1">
                <div className="inline-flex items-center gap-2 text-[11px] font-extrabold tracking-[0.14em] text-[var(--text-accent)] uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>About Me · Quick Answer</span>
                </div>

                <h2 className="font-display mt-3 text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                  Turning complex problems into fast, reliable software.
                </h2>

                <p className="mt-4 text-[16px] leading-[32px] font-medium text-[var(--text-primary)]">
                  {PORTFOLIO_PROFILE.aboutSummary} {PORTFOLIO_PROFILE.aboutExtended}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {[
                    'C++ & DSA',
                    'Full-Stack Architecture',
                    'Real-Time Systems',
                    'Clean UI Engineering',
                  ].map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-[var(--ink-border)] bg-[var(--bg-surface)] px-3.5 py-1 text-xs font-bold text-[var(--text-primary)] shadow-[2px_2px_0_var(--ink-border)]"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS — Connected Staggered 3-Card Looping Sketchbook Animation */}
      <ConnectedWorkflowSection />

      {/* Pastel yellow section with interactive cursor-trail spotlight card */}
      <FlareShowcaseSection />
    </div>
  );
}
