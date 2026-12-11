import { Check, Cpu, MousePointerClick } from 'lucide-react';

export function ConnectedWorkflowSection() {
  return (
    <section className="px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Eyebrow + Handwritten Caveat Headline (matching video top title) */}
        <div className="text-center">
          <div className="text-[11px] font-extrabold tracking-[0.16em] text-[var(--text-accent)] uppercase">
            How I Work
          </div>
          <h2 className="lp-hand mt-2 text-4xl font-bold tracking-tight text-[#BF2F12] dark:text-[#FF7352] sm:text-5xl">
            Scope it. Build it. Ship it.
          </h2>
        </div>

        {/* Wide Staggered 3-Card Connected Sketchbook Canvas (generous 96px desktop gaps for clear loop-de-loop connectors) */}
        <div data-scroll="workflow-canvas" className="relative mt-12">
          {/* Hand-drawn looping curved dashed SVG connectors centered inside wide card gaps (Desktop lg+) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 320"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 z-20 hidden h-full w-full overflow-visible lg:block"
          >
            {/* Arrow 1: Exits Card 1 right edge (278,138), loops cleanly through open corridor (276..364), points into Card 2 left edge (360,202) */}
            <circle
              cx="279"
              cy="140"
              r="4.2"
              fill="#FF4D29"
              stroke="#0A0D16"
              strokeWidth="1.8"
            />
            <path
              d="M 279 140 C 312 136, 336 108, 326 88 C 316 70, 298 88, 314 134 C 326 170, 340 196, 360 202"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeDasharray="6 7"
              strokeLinecap="round"
              className="lp-dash-flow text-[#0A0D16] dark:text-[#E5E7EB]"
            />
            <path
              id="workflow-loop-1"
              d="M 279 140 C 312 136, 336 108, 326 88 C 316 70, 298 88, 314 134 C 326 170, 340 196, 360 202"
              fill="none"
              stroke="#FF4D29"
              strokeWidth="2.6"
              strokeLinecap="round"
              opacity="0.72"
            />
            <path
              d="M 349 193 L 361 202 L 350 211"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-[#0A0D16] dark:text-[#E5E7EB]"
            />

            {/* Arrow 2: Exits Card 2 right edge (638,200), loops upward through open corridor (636..724), points into Card 3 left edge (720,126) */}
            <circle
              cx="639"
              cy="200"
              r="4.2"
              fill="#3B82F6"
              stroke="#0A0D16"
              strokeWidth="1.8"
            />
            <path
              d="M 639 200 C 674 198, 696 176, 686 150 C 676 126, 656 144, 672 178 C 684 202, 698 134, 720 126"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeDasharray="6 7"
              strokeLinecap="round"
              className="lp-dash-flow text-[#0A0D16] dark:text-[#E5E7EB]"
            />
            <path
              id="workflow-loop-2"
              d="M 639 200 C 674 198, 696 176, 686 150 C 676 126, 656 144, 672 178 C 684 202, 698 134, 720 126"
              fill="none"
              stroke="#3B82F6"
              strokeWidth="2.6"
              strokeLinecap="round"
              opacity="0.72"
            />
            <path
              d="M 709 118 L 721 126 L 711 136"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-[#0A0D16] dark:text-[#E5E7EB]"
            />

            {/* Scroll-driven pointer gliding along the open connector curve */}
            <g id="workflow-motion-cursor" opacity="0">
              <path
                d="M 0 0 L 15 7.5 L 8 9.5 L 5.5 16 Z"
                fill="#FF4D29"
                stroke="#0A0D16"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </g>
          </svg>

          <div className="relative z-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-3 lg:gap-24">
            {/* CARD 1: Tilted Left + Yellow Tape + Animated Cursor Selection Wireframe */}
            <div data-scroll="workflow-card">
              <div className="lp-card relative -rotate-2 rounded-2xl p-4 transition duration-200 hover:rotate-0">
              <span
                aria-hidden="true"
                className="lp-tape pointer-events-none absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-1 rounded-xs"
              />

              {/* Animated Wireframe UI Scene */}
              <div className="relative h-36 overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[#F7F3EC] p-3 dark:bg-[#141926]">
                <div className="flex items-center justify-between border-b border-black/10 pb-1.5 dark:border-white/10">
                  <div className="flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-[#FF5F56]" />
                    <span className="h-2 w-2 rounded-full bg-[#FFBD2E]" />
                    <span className="h-2 w-2 rounded-full bg-[#27C93F]" />
                  </div>
                  <span className="rounded bg-[#FF4D29]/15 px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#BF2F12] dark:text-[#FF7352]">
                    UI SPEC
                  </span>
                </div>

                {/* Skeleton UI lines + Animated Highlight Target Box */}
                <div className="mt-2.5 grid grid-cols-12 gap-2">
                  <div className="col-span-5 space-y-1.5">
                    <div className="h-2 w-full rounded bg-black/10 dark:bg-white/10" />
                    <div className="h-2 w-4/5 rounded bg-black/10 dark:bg-white/10" />
                    <div className="mt-2 h-8 rounded-md bg-white p-1.5 shadow-2xs dark:bg-[#0D111A]">
                      <div className="h-1.5 w-3/4 rounded bg-[#3B82F6]/45" />
                      <div className="mt-1 h-1.5 w-1/2 rounded bg-black/15 dark:bg-white/15" />
                    </div>
                  </div>
                  <div className="wf-box-select col-span-7 flex flex-col justify-between rounded-lg border-2 bg-white p-2 dark:bg-[#0D111A]">
                    <div className="flex items-center justify-between">
                      <span className="h-2 w-10 rounded bg-[#10B981]/60" />
                      <span className="font-mono text-[8px] font-bold text-[#047857] dark:text-[#34D399]">
                        READY
                      </span>
                    </div>
                    <div className="space-y-1">
                      <div className="h-1.5 w-full rounded bg-black/10 dark:bg-white/15" />
                      <div className="h-1.5 w-2/3 rounded bg-black/10 dark:bg-white/15" />
                    </div>
                    <div className="h-4 w-14 rounded bg-[#10B981] text-center font-mono text-[8px] font-bold leading-4 text-white">
                      deploy
                    </div>
                  </div>
                </div>

                {/* Animated Mouse Pointer Cursor */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="wf-cursor-move pointer-events-none absolute left-0 top-0 z-20 h-6 w-6 drop-shadow-sm"
                >
                  <path
                    d="M4 3 L19 11 L12 13 L9 20 Z"
                    fill="#FF4D29"
                    stroke="#0A0D16"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Numbered Badge + Caveat Label */}
              <div className="mt-4 flex items-center gap-2.5 px-1">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FF4D29] font-display text-sm font-extrabold text-white">
                  1
                </span>
                <span className="lp-hand text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                  You scope the product
                </span>
              </div>
              </div>
            </div>

            {/* CARD 2: Dropped Lower Center (lg:mt-20 margin prevents transform overlap on mobile resize) */}
            <div data-scroll="workflow-card" className="lg:mt-20">
              <div className="lp-card relative rotate-[1.4deg] rounded-2xl p-4 transition duration-200 hover:rotate-0">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-1 rounded-xs border border-black/10 bg-[#93C5FD]/70"
              />

              {/* Animated C++ + Backend Stack Mini-Scene */}
              <div className="h-36 overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[#0D111A] p-3 font-mono text-[10px] text-[#E5E7EB]">
                <div className="flex items-center justify-between border-b border-white/10 pb-1.5 text-[9px] text-[#9CA3B5]">
                  <span>core · c++ &amp; stack</span>
                  <span className="rounded bg-[#3B82F6]/20 px-1.5 py-0.5 font-bold text-[#60A5FA]">
                    COMPILING
                  </span>
                </div>

                <div className="mt-2.5 text-[#D1D5DB]">
                  Clean logic wires UI + APIs:
                </div>

                <div className="mt-2 flex flex-wrap gap-1.5">
                  <span className="rounded bg-white/10 px-2 py-0.5 text-[9px] font-bold text-[#60A5FA]">
                    C++ / DSA
                  </span>
                  <span className="rounded bg-white/10 px-2 py-0.5 text-[9px] font-bold text-[#34D399]">
                    React
                  </span>
                  <span className="rounded bg-white/10 px-2 py-0.5 text-[9px] font-bold text-[#FACC15]">
                    FastAPI
                  </span>
                </div>

                <div className="mt-3">
                  <div className="flex items-center justify-between text-[9px] text-[#9CA3B5]">
                    <span>Syncing JWT &amp; Socket.io</span>
                    <span className="text-[#60A5FA]">O(n log n)</span>
                  </div>
                  <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div className="wf-scan-bar h-full w-full rounded-full bg-gradient-to-r from-[#3B82F6] via-[#60A5FA] to-[#34D399]" />
                  </div>
                </div>
              </div>

              {/* Numbered Badge + Caveat Label */}
              <div className="mt-4 flex items-center gap-2.5 px-1">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#3B82F6] font-display text-sm font-extrabold text-white">
                  2
                </span>
                <span className="lp-hand text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                  Optimize logic &amp; wire APIs
                </span>
              </div>
              </div>
            </div>

            {/* CARD 3: Elevated Right + Mint/Pink Tape + Animated Diff + Pulsing Check Seal */}
            <div data-scroll="workflow-card">
              <div className="lp-card relative -rotate-1 rounded-2xl p-4 transition duration-200 hover:rotate-0">
              <span
                aria-hidden="true"
                className="lp-tape-mint pointer-events-none absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-2 rounded-xs"
              />

              {/* Animated Diff + Glowing Green Checkmark Seal */}
              <div className="relative flex h-36 flex-col justify-between overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[#F9FAFB] p-3 dark:bg-[#111827]">
                <div className="flex items-center justify-between border-b border-black/10 pb-1.5 font-mono text-[9px] text-[#6B7280] dark:border-white/10 dark:text-[#9CA3B5]">
                  <span>deploy-check.diff</span>
                  <span className="font-bold text-[#16A34A] dark:text-[#34D399]">
                    ALL TESTS PASS
                  </span>
                </div>

                <div className="space-y-1.5 font-mono text-[10px]">
                  <div className="rounded bg-[#FEE2E2] px-2 py-1 text-[#B91C1C] line-through dark:bg-[#450A0A]/60 dark:text-[#FCA5A5]">
                    - manual bottleneck &amp; latency
                  </div>
                  <div className="rounded bg-[#DCFCE7] px-2 py-1 font-bold text-[#15803D] dark:bg-[#064E3B]/70 dark:text-[#6EE7B7]">
                    + O(log n) paths · 30% faster deploy
                  </div>
                  <div className="rounded bg-[#DCFCE7] px-2 py-1 font-bold text-[#15803D] dark:bg-[#064E3B]/70 dark:text-[#6EE7B7]">
                    + ship live build with CI/CD
                  </div>
                </div>

                {/* Pulsing Green Verification Seal */}
                <div className="wf-seal-pop absolute bottom-2.5 right-2.5 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#0A0D16] bg-[#22C55E] text-white shadow-[2px_2px_0_#0A0D16]">
                  <Check className="h-6 w-6 stroke-[3]" />
                </div>
              </div>

              {/* Numbered Badge + Caveat Label */}
              <div className="mt-4 flex items-center gap-2.5 px-1">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#16A34A] font-display text-sm font-extrabold text-white">
                  3
                </span>
                <span className="lp-hand text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                  Tests pass, shipped &amp; ready
                </span>
              </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 3 Synchronized Radial-Progress Step Badges (strictly below connector paths) */}
        <div data-scroll="workflow-rings" className="mt-14 flex flex-wrap items-center justify-center gap-6 sm:gap-10 lg:mt-20">
            {/* Step Ring 1: Architect */}
            <div data-scroll="workflow-ring" className="flex flex-col items-center gap-2">
              <div className="relative flex h-14 w-14 items-center justify-center">
                <svg viewBox="0 0 48 48" className="h-full w-full -rotate-90">
                  <circle
                    cx="24"
                    cy="24"
                    r="20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    className="text-[#0A0D16]/25 dark:text-[#E5E7EB]/25"
                  />
                  <circle
                    cx="24"
                    cy="24"
                    r="20"
                    fill="none"
                    stroke="#0A0D16"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    className="wf-ring-1 dark:stroke-[#E5E7EB]"
                  />
                </svg>
                <span className="absolute flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#0A0D16] bg-[#FF4D29] text-white dark:border-[#E5E7EB]">
                  <MousePointerClick className="h-4 w-4" />
                </span>
              </div>
              <span className="font-mono text-[10px] font-extrabold tracking-[0.14em] text-[var(--text-primary)] uppercase">
                Scope
              </span>
            </div>

            <span
              aria-hidden="true"
              className="hidden h-px w-12 border-t-2 border-dashed border-[#0A0D16] dark:border-[#E5E7EB] sm:block"
            />

            {/* Step Ring 2: Build */}
            <div data-scroll="workflow-ring" className="flex flex-col items-center gap-2">
              <div className="relative flex h-14 w-14 items-center justify-center">
                <svg viewBox="0 0 48 48" className="h-full w-full -rotate-90">
                  <circle
                    cx="24"
                    cy="24"
                    r="20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    className="text-[#0A0D16]/25 dark:text-[#E5E7EB]/25"
                  />
                  <circle
                    cx="24"
                    cy="24"
                    r="20"
                    fill="none"
                    stroke="#0A0D16"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    className="wf-ring-2 dark:stroke-[#E5E7EB]"
                  />
                </svg>
                <span className="absolute flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#0A0D16] bg-[#3B82F6] text-white dark:border-[#E5E7EB]">
                  <Cpu className="h-4 w-4" />
                </span>
              </div>
              <span className="font-mono text-[10px] font-extrabold tracking-[0.14em] text-[var(--text-primary)] uppercase">
                Build &amp; DSA
              </span>
            </div>

            <span
              aria-hidden="true"
              className="hidden h-px w-12 border-t-2 border-dashed border-[#0A0D16] dark:border-[#E5E7EB] sm:block"
            />

            {/* Step Ring 3: Ship */}
            <div data-scroll="workflow-ring" className="flex flex-col items-center gap-2">
              <div className="relative flex h-14 w-14 items-center justify-center">
                <svg viewBox="0 0 48 48" className="h-full w-full -rotate-90">
                  <circle
                    cx="24"
                    cy="24"
                    r="20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    className="text-[#0A0D16]/25 dark:text-[#E5E7EB]/25"
                  />
                  <circle
                    cx="24"
                    cy="24"
                    r="20"
                    fill="none"
                    stroke="#0A0D16"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    className="wf-ring-3 dark:stroke-[#E5E7EB]"
                  />
                </svg>
                <span className="absolute flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#0A0D16] bg-[#22C55E] text-[#0A0D16] dark:border-[#E5E7EB]">
                  <Check className="h-4 w-4 stroke-[2.8]" />
                </span>
              </div>
              <span className="font-mono text-[10px] font-extrabold tracking-[0.14em] text-[var(--text-primary)] uppercase">
                Ship Live
              </span>
            </div>
        </div>
      </div>
    </section>
  );
}
