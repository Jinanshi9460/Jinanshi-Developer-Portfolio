/**
 * Compact, seam-hugging inter-section GSAP ScrollTrigger transitions:
 * - Tilted diagonal ribbons overlapping section borders cleanly (zero dead whitespace gaps)
 * - Section-spanning Windmill runner inside #projects (travels from section start to end)
 */

export function BridgeWormHeroToAbout() {
  return (
    <div
      data-bridge="worm"
      aria-hidden="true"
      className="pointer-events-none relative z-20 mx-auto -my-5 max-w-6xl overflow-hidden px-4 sm:-my-7 sm:px-6 lg:px-8"
    >
      <div className="-rotate-2 transform">
        <svg viewBox="0 0 1100 105" className="h-16 w-full overflow-visible sm:h-20">
          <defs>
            <linearGradient id="gradBridgeWorm" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FF4D29" />
              <stop offset="50%" stopColor="#D50050" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
            <radialGradient id="gradWormOrb" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="45%" stopColor="#F472B6" />
              <stop offset="100%" stopColor="#9108FF" />
            </radialGradient>
          </defs>

          {/* Subtle slanted baseline trace */}
          <path
            d="M 24 24 C 220 12, 340 84, 540 62 C 740 40, 860 88, 1076 58"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="6 8"
            className="text-[var(--ink-border)]/20"
          />

          {/* Neo-Brutalist ink outer casing */}
          <path
            data-bridge-el="worm-casing"
            d="M 24 24 C 220 12, 340 84, 540 62 C 740 40, 860 88, 1076 58"
            fill="none"
            stroke="#0A0D16"
            strokeWidth="28"
            strokeLinecap="round"
            className="dark:stroke-[#E5E7EB]"
          />

          {/* Glossy thick gradient 3D worm ribbon */}
          <path
            id="bridge-worm-path"
            data-bridge-el="worm-core"
            d="M 24 24 C 220 12, 340 84, 540 62 C 740 40, 860 88, 1076 58"
            fill="none"
            stroke="url(#gradBridgeWorm)"
            strokeWidth="22"
            strokeLinecap="round"
          />

          {/* Specular highlight stripe */}
          <path
            data-bridge-el="worm-highlight"
            d="M 24 20 C 220 8, 340 80, 540 58 C 740 36, 860 84, 1076 54"
            fill="none"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Traveling orb riding the ribbon tip */}
          <g id="bridge-worm-orb">
            <circle
              cx="0"
              cy="0"
              r="14"
              fill="url(#gradWormOrb)"
              stroke="#0A0D16"
              strokeWidth="2.4"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}

/**
 * Rendered along the right margin INSIDE #projects so the 4-petal Windmill
 * glides & spins smoothly from the exact Start (top) to End (bottom) of the section.
 */
export function BridgeWindmillSectionTracker() {
  return (
    <div
      data-bridge="windmill"
      aria-hidden="true"
      className="pointer-events-none absolute bottom-12 left-4 top-14 z-20 hidden w-24 flex-col items-center xl:flex"
    >
      {/* Vertical full-section dashed rail */}
      <div className="relative h-full w-full">
        <div className="absolute bottom-4 left-1/2 top-4 w-px -translate-x-1/2 border-l-2 border-dashed border-[var(--ink-border)]/25" />

        {/* Windmill runner moving top -> bottom across #projects */}
        <div
          data-bridge-el="windmill-runner"
          className="mx-auto flex h-24 w-24 items-center justify-center"
        >
          <svg
            data-bridge-el="windmill-svg"
            viewBox="0 0 140 140"
            className="h-24 w-24 drop-shadow-[4px_4px_0_var(--ink-border)]"
          >
            <defs>
              <linearGradient id="gradWindmill" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F9A8D4" />
                <stop offset="50%" stopColor="#9108FF" />
                <stop offset="100%" stopColor="#38BDF8" />
              </linearGradient>
            </defs>
            <g stroke="#0A0D16" strokeWidth="2.6" strokeLinejoin="round">
              <path d="M 70 70 C 40 70, 22 48, 28 18 C 58 18, 70 40, 70 70 Z" fill="#FF7352" />
              <path d="M 70 70 C 70 40, 92 22, 122 28 C 122 58, 100 70, 70 70 Z" fill="#A855F7" />
              <path d="M 70 70 C 100 70, 118 92, 112 122 C 82 122, 70 100, 70 70 Z" fill="#38BDF8" />
              <path d="M 70 70 C 70 100, 48 118, 18 112 C 18 82, 40 70, 70 70 Z" fill="url(#gradWindmill)" />
              <circle cx="70" cy="70" r="9" fill="#FAF6F0" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

export function BridgePlaneProjectsToSkills() {
  return (
    <div
      data-bridge="plane"
      aria-hidden="true"
      className="pointer-events-none relative z-20 mx-auto -my-5 max-w-6xl overflow-hidden px-4 sm:-my-7 sm:px-6 lg:px-8"
    >
      <div className="rotate-[2.5deg] transform">
        <svg viewBox="0 0 1100 105" className="h-16 w-full overflow-visible sm:h-20">
          <defs>
            <linearGradient id="gradBridgePlane" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FF4D29" />
              <stop offset="50%" stopColor="#D50050" />
              <stop offset="100%" stopColor="#3B82F6" />
            </linearGradient>
          </defs>

          {/* Diagonal subtle trajectory trace */}
          <path
            d="M 24 22 C 260 4, 410 88, 630 62 C 820 40, 930 78, 1076 82"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeDasharray="6 8"
            className="text-[var(--ink-border)]/20"
          />

          {/* Scrub-drawn gradient flight trail */}
          <path
            id="bridge-plane-path"
            d="M 24 22 C 260 4, 410 88, 630 62 C 820 40, 930 78, 1076 82"
            fill="none"
            stroke="url(#gradBridgePlane)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Tilted Paper Plane riding diagonal seam */}
          <g id="bridge-plane-craft">
            <path
              d="M -20 -11 L 24 0 L -20 11 L -9 0 Z"
              fill="url(#gradBridgePlane)"
              stroke="#0A0D16"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M -9 0 L 24 0"
              stroke="#FFFFFF"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}

export function BridgeParallaxBlobsSkillsToCap() {
  return (
    <div
      data-bridge="blobs"
      aria-hidden="true"
      className="pointer-events-none relative z-20 mx-auto -my-2 max-w-5xl overflow-hidden px-4 py-1 sm:px-6 lg:px-8"
    >
      <div className="relative flex min-h-[104px] flex-wrap items-center justify-around gap-4 sm:min-h-[120px]">
        <svg
          data-bridge-el="blobs-wheel"
          viewBox="0 0 120 120"
          className="h-20 w-20 opacity-85 sm:h-24 sm:w-24"
        >
          <circle cx="60" cy="60" r="50" fill="none" stroke="#FF4D29" strokeWidth="6" strokeDasharray="36 14" strokeLinecap="round" />
          <circle cx="60" cy="60" r="36" fill="none" stroke="#3B82F6" strokeWidth="6" strokeDasharray="24 12" strokeLinecap="round" />
          <circle cx="60" cy="60" r="22" fill="none" stroke="#22C55E" strokeWidth="6" strokeDasharray="16 10" strokeLinecap="round" />
          <circle cx="60" cy="60" r="7" fill="#0A0D16" className="dark:fill-white" />
        </svg>

        <div
          data-bridge-el="blob-slow"
          className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#0A0D16] bg-gradient-to-br from-[#FF7352] to-[#38BDF8] font-display text-base font-extrabold text-white shadow-[4px_4px_0_#0A0D16] sm:h-20 sm:w-20"
        >
          C++
        </div>

        <div
          data-bridge-el="blob-fast"
          className="relative flex h-20 w-16 items-center justify-center sm:h-24 sm:w-20"
        >
          <svg
            viewBox="0 0 100 120"
            className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[4px_4px_0_#0A0D16]"
          >
            <defs>
              <linearGradient id="gradBlobDsa" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#D50050" />
                <stop offset="100%" stopColor="#9108FF" />
              </linearGradient>
            </defs>
            <path
              d="M 22 14 C 36 2, 64 2, 78 14 C 92 26, 92 42, 82 58 C 92 74, 92 94, 78 106 C 64 118, 36 118, 22 106 C 8 94, 8 74, 18 58 C 8 42, 8 26, 22 14 Z"
              fill="url(#gradBlobDsa)"
              stroke="#0A0D16"
              strokeWidth="3"
            />
          </svg>
          <span className="font-display relative z-10 text-sm font-extrabold text-white">
            DSA
          </span>
        </div>

        <div
          data-bridge-el="blob-med"
          className="relative flex h-16 w-16 items-center justify-center sm:h-20 sm:w-20"
        >
          <svg
            viewBox="0 0 100 100"
            className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[4px_4px_0_#0A0D16]"
          >
            <defs>
              <linearGradient id="gradBlobClover" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#22C55E" />
                <stop offset="100%" stopColor="#3B82F6" />
              </linearGradient>
            </defs>
            <path
              d="M 30 12 C 44 4, 56 16, 50 32 C 66 26, 78 38, 70 50 C 78 62, 66 74, 50 68 C 56 84, 44 96, 30 88 C 16 96, 4 84, 10 68 C 2 74, -10 62, 10 50 C -10 38, 2 26, 10 32 C 4 16, 16 4, 30 12 Z"
              transform="translate(15 2) scale(0.95)"
              fill="url(#gradBlobClover)"
              stroke="#0A0D16"
              strokeWidth="3"
            />
          </svg>
          <span className="font-display relative z-10 text-xs font-extrabold text-white">
            API
          </span>
        </div>
      </div>
    </div>
  );
}

export function BridgePortalCapToExperience() {
  return (
    <div
      data-bridge="portal"
      aria-hidden="true"
      className="pointer-events-none relative z-20 mx-auto -mb-5 max-w-5xl overflow-hidden px-4 py-2 sm:px-6 lg:px-8"
    >
      <div className="flex items-center justify-center gap-4 sm:gap-7">
        <div
          data-bridge-el="portal-bar-left"
          className="hidden h-12 w-3.5 rounded-full border-2 border-[#0A0D16] bg-gradient-to-b from-[#38BDF8] to-[#9108FF] sm:block"
        />

        <span className="font-display text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
          Code
        </span>

        <div
          data-bridge-el="portal-pill"
          className="relative flex h-11 w-28 items-center rounded-full border-2 border-[#0A0D16] bg-gradient-to-r from-[#FFECE6] via-[#F5E8FF] to-[#E6F4FF] px-2 shadow-[4px_4px_0_var(--ink-border)] sm:h-12 sm:w-40"
        >
          <span
            data-bridge-el="portal-marble"
            className="h-7 w-7 rounded-full border-2 border-[#0A0D16] bg-gradient-to-br from-[#FF4D29] via-[#D50050] to-[#9108FF] shadow-xs sm:h-8 sm:w-8"
          />
        </div>

        <span className="font-display text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
          Ship
        </span>

        <div
          data-bridge-el="portal-bar-right"
          className="hidden h-12 w-3.5 rounded-full border-2 border-[#0A0D16] bg-gradient-to-b from-[#FF4D29] to-[#FACC15] sm:block"
        />
      </div>
    </div>
  );
}

export function BridgeOrbExpToFaq() {
  return (
    <div
      data-bridge="orb"
      aria-hidden="true"
      className="pointer-events-none relative z-20 mx-auto -my-2 max-w-4xl overflow-hidden px-4 py-2 sm:px-6 lg:px-8"
    >
      <div className="flex items-center justify-between gap-4 border-b-2 border-dashed border-[var(--ink-border)]/25 pb-3">
        <div className="relative flex w-48 items-center sm:w-64">
          <div
            data-bridge-el="rolling-orb"
            className="relative flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#0A0D16] bg-gradient-to-br from-[#38BDF8] via-[#9108FF] to-[#FF4D29] shadow-[3px_3px_0_#0A0D16]"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-white/85 shadow-2xs" />
          </div>
        </div>

        <div className="font-display text-lg font-extrabold tracking-tight text-[var(--text-primary)] sm:text-xl">
          Quick answers ↓
        </div>
      </div>
    </div>
  );
}
