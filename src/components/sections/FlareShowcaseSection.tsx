import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';

export function FlareShowcaseSection() {
  return (
    <section
      data-scroll="flare-section"
      className="border-y border-[var(--border-subtle)] bg-[var(--bg-tint-yellow)] px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* Left Editorial Story + Checklist (matching Recording 2026-12-10 164033.mp4) */}
        <div className="lg:col-span-5">
          <div className="text-[11px] font-extrabold tracking-[0.16em] text-[var(--text-accent)] uppercase">
            Engineering Craft · C++ + DSA + Full-Stack
          </div>

          <h2 className="font-display mt-2 text-3xl font-extrabold leading-[1.08] tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.7rem]">
            Design.{' '}
            <span className="relative inline-block px-2">
              <svg
                aria-hidden="true"
                viewBox="0 0 180 76"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -inset-x-2 -inset-y-1.5 h-[calc(100%+12px)] w-[calc(100%+16px)] overflow-visible"
              >
                <ellipse
                  cx="90"
                  cy="38"
                  rx="82"
                  ry="30"
                  transform="rotate(-3 90 38)"
                  fill="none"
                  stroke="#FF4D29"
                  strokeWidth="4"
                  className="lp-draw"
                />
              </svg>
              <span className="relative z-10">Build.</span>
            </span>
            <span className="mt-1 block">Ship what matters.</span>
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Every click, data structure, and API call stays aligned—combining clean React UIs with C++ algorithmic discipline, Node.js, and FastAPI backends.
          </p>

          <ul className="mt-5 space-y-2.5 text-sm font-medium text-[var(--text-primary)]">
            {[
              'Strong C++ & Data Structures & Algorithms problem-solving foundation',
              'Role-based OAuth 2.0 & JWT auth across scalable full-stack flows',
              'Real-time Socket.io channels & ~30% faster deployments',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="lp-btn inline-flex items-center gap-2 rounded-xl bg-[#0A0D16] px-5 py-2.5 text-sm font-bold text-white"
            >
              <span>Explore Projects</span>
            </a>
            <a
              href="#skills"
              className="inline-flex items-center gap-1 text-sm font-bold text-[var(--text-primary)] underline decoration-[#FF4D29] underline-offset-4 hover:text-[#BF2F12]"
            >
              <span>See tech stack</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Right Interactive Flare Card with Cursor Trail + Spotlight Focus Ring */}
        <div className="relative lg:col-span-7">
          {/* Top-right coral 4-point sparkle badge */}
          <svg
            aria-hidden="true"
            viewBox="0 0 40 40"
            data-scroll="flare-sparkle"
            className="pointer-events-none absolute -right-3 -top-4 z-20 h-9 w-9 drop-shadow-xs"
          >
            <path
              d="M20 2 L24 15 L37 19 L24 23 L20 36 L16 23 L3 19 L16 15 Z"
              fill="#FF4D29"
              stroke="#0A0D16"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>

          <div data-scroll="flare-frame" className="lp-card relative rounded-3xl p-4 sm:p-6">
            {/* Browser Bar + Mode Held Indicator + REC dot */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
              <div className="flex items-center gap-2">
                <span className="fx-ctrl-hold inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase">
                  <span>⌘</span>
                  <span>Ctrl · Track</span>
                </span>
                <span className="fx-key-moment inline-flex items-center gap-1 rounded-full bg-[#FFF1EC] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#BF2F12] dark:bg-[#431407] dark:text-[#FF7352]">
                  <Sparkles className="h-3 w-3" />
                  KEY MOMENT
                </span>
              </div>

              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-[var(--text-secondary)]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF4D29]" />
                <span>LIVE 0:06</span>
              </div>
            </div>

            {/* Simulated Wireframe Window with Animated Coral Bezier Trail & Deploy Spotlight */}
            <div className="relative h-44 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[#FAF6F0] p-4 dark:bg-[#141926]">
              {/* Top chrome bar */}
              <div className="flex items-center justify-between border-b border-black/10 pb-2 dark:border-white/10">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-black/20 dark:bg-white/20" />
                  <span className="h-2 w-2 rounded-full bg-black/20 dark:bg-white/20" />
                  <span className="h-2 w-2 rounded-full bg-black/20 dark:bg-white/20" />
                </div>
                <span className="font-mono text-[10px] text-[var(--text-muted)]">
                  release-pipeline.ui
                </span>
              </div>

              {/* Skeleton cards */}
              <div className="mt-3 space-y-2">
                <div className="h-2.5 w-36 rounded-full bg-black/12 dark:bg-white/15" />
                <div className="h-2 w-52 rounded-full bg-black/8 dark:bg-white/10" />
                <div className="h-2 w-44 rounded-full bg-black/8 dark:bg-white/10" />
              </div>

              {/* Bottom right wireframe action buttons */}
              <div className="absolute bottom-4 right-5 flex items-center gap-2.5">
                <span className="rounded-lg border border-black/15 bg-white px-3 py-1.5 font-mono text-[11px] font-bold text-[#5B6172] dark:border-white/15 dark:bg-[#0D111A] dark:text-[#9CA3B5]">
                  Save draft
                </span>
                <div className="relative">
                  {/* Concentric pulsing coral focus ring centered on Deploy */}
                  <span
                    aria-hidden="true"
                    className="fx-target-ring pointer-events-none absolute -inset-2 rounded-full border-2 border-[#FF4D29] bg-[#FF4D29]/15"
                  />
                  <span className="relative inline-flex items-center rounded-lg border-2 border-[#0A0D16] bg-white px-3.5 py-1.5 font-mono text-[11px] font-extrabold text-[#0A0D16] shadow-[2px_2px_0_#0A0D16] dark:border-white/40 dark:bg-[#0D111A] dark:text-white">
                    Publish
                  </span>
                </div>
              </div>

              {/* Animated Orange-Red Bezier Laser Trail */}
              <svg
                aria-hidden="true"
                viewBox="0 0 320 176"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <path
                  d="M 62 40 C 130 52, 188 84, 248 124"
                  fill="none"
                  stroke="#FF4D29"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  className="fx-trail-draw"
                />
              </svg>

              {/* Animated Mouse Cursor gliding cleanly into Publish */}
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="fx-cursor-sweep pointer-events-none absolute left-0 top-0 z-20 h-6 w-6 drop-shadow-sm"
              >
                <path
                  d="M4 3 L19 11 L12 13 L9 20 Z"
                  fill="#FFFFFF"
                  stroke="#0A0D16"
                  strokeWidth="1.9"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Narration caption pill */}
            <div className="mt-3 flex items-center justify-between gap-2 px-1 text-xs">
              <span className="font-medium text-[var(--text-primary)]">
                &ldquo;Ship React UI, FastAPI &amp; Gemini RAG in one flow.&rdquo;
              </span>
              <span className="hidden font-mono text-[10px] font-bold text-[#FF4D29] sm:inline">
                SYNCED
              </span>
            </div>

            {/* Monospace Agent/Telemetry Output Readout */}
            <div className="mt-3 rounded-xl border border-[var(--ink-border)] bg-[#0D111A] p-3.5 font-mono text-[11px] text-[#E5E7EB]">
              <div className="text-[10px] font-extrabold tracking-wider text-[#9CA3B5] uppercase">
                What the build ships
              </div>
              <div className="mt-1.5 text-[#FACC15]">
                0:06 feature_event · source: prod_pipeline
              </div>
              <div className="mt-0.5 text-[#D1D5DB]">
                &quot;Verified auth + real-time + RAG routes.&quot;
              </div>
              <div className="mt-0.5 text-[#34D399]">
                rag_accuracy: 0.97 · deploy_delta: -30%
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
