import { ArrowRight, Orbit, Trophy, UploadCloud } from 'lucide-react';
import { ACHIEVEMENT_HIGHLIGHTS } from '../../data/portfolioData';

export function CurvedArchMilestonesSection() {
  const [sih, adobe, isro] = ACHIEVEMENT_HIGHLIGHTS;

  return (
    <div className="mb-12">
      <div className="text-center">
        <div className="text-[11px] font-extrabold tracking-[0.16em] text-[var(--text-accent)] uppercase">
          National Challenges &amp; Space Tech
        </div>
        <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Hackathons &amp; technical milestones.
        </h2>
      </div>

      {/* Curved black dotted S-wave arch and three solid black-ringed milestone hubs */}
      <div data-scroll="arch-section" className="relative mt-10 hidden lg:block">
        <svg
          aria-hidden="true"
          viewBox="0 0 1000 110"
          preserveAspectRatio="none"
          data-scroll="arch-path"
          className="h-24 w-full overflow-visible"
        >
          <path
            d="M 165 52 C 275 30, 395 88, 500 52 C 610 14, 725 18, 835 52"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeDasharray="4 9"
            strokeLinecap="round"
            className="lp-dash-flow text-[#0A0D16] dark:text-[#E5E7EB]"
          />
        </svg>

        {/* Left Solid Red Hub Seated Along Curve (above Card 1) */}
        <div className="absolute left-[16.5%] top-[47%] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2">
          <div data-scroll="arch-hub" className="relative flex h-12 w-12 items-center justify-center rounded-full border-[2.5px] border-[#0A0D16] bg-[#FF4D29] text-white shadow-[0_6px_16px_rgba(255,77,41,0.3)] dark:border-[#E5E7EB]">
            <Trophy className="h-5 w-5" />
          </div>
          <span className="font-mono text-[10px] font-extrabold tracking-[0.16em] text-[var(--text-primary)] uppercase">
            Agri-Tech
          </span>
        </div>

        {/* Center Solid Blue Hub (above Card 2) */}
        <div className="absolute left-1/2 top-[47%] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2">
          <div data-scroll="arch-hub" className="relative flex h-12 w-12 items-center justify-center rounded-full border-[2.5px] border-[#0A0D16] bg-[#3B82F6] text-white shadow-[0_6px_16px_rgba(59,130,246,0.28)] dark:border-[#E5E7EB]">
            <UploadCloud className="h-5 w-5" />
          </div>
          <span className="font-mono text-[10px] font-extrabold tracking-[0.16em] text-[var(--text-primary)] uppercase">
            Innovation
          </span>
        </div>

        {/* Right Solid Emerald Hub Seated Along Curve (above Card 3) */}
        <div className="absolute left-[83.5%] top-[47%] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2">
          <div data-scroll="arch-hub" className="relative flex h-12 w-12 items-center justify-center rounded-full border-[2.5px] border-[#0A0D16] bg-[#22C55E] text-[#0A0D16] shadow-[0_6px_16px_rgba(34,197,94,0.28)] dark:border-[#E5E7EB]">
            <Orbit className="h-5 w-5" />
          </div>
          <span className="font-mono text-[10px] font-extrabold tracking-[0.16em] text-[var(--text-primary)] uppercase">
            Space Tech
          </span>
        </div>
      </div>

      {/* Three tilted sketchbook cards with animated hand-drawn milestone scenes */}
      <div data-scroll="arch-cards-grid" className="mt-6 grid grid-cols-1 gap-7 lg:mt-4 lg:grid-cols-3">
        {/* CARD 1: Soft Butter Yellow (-1deg) · Smart India Hackathon */}
        <div data-scroll="arch-card" className="flex flex-col justify-between rounded-3xl border border-black/12 bg-[#FFF8D6] p-6 shadow-[0_12px_30px_rgba(10,13,22,0.06)] transition duration-200 hover:-translate-y-1 hover:rotate-0 dark:border-white/12 dark:bg-[#231e0f] lg:-rotate-1">
          <div>
            <div className="arch-scene arch-scene--field relative h-36 overflow-hidden rounded-2xl border-2 border-dashed border-[#0A0D16]/35 bg-[#FFF1B8] dark:border-white/25 dark:bg-[#302711]">
              <span className="lp-hand absolute left-3 top-2 z-10 text-base font-bold text-[#7C4A17] dark:text-[#FDE68A]">
                Krishi Seva
              </span>
              <span className="absolute right-3 top-3 rounded-full border border-[#0A0D16]/25 bg-[#FAF6F0]/75 px-2 py-0.5 font-mono text-[8px] font-bold text-[#7C4A17] dark:border-white/20 dark:bg-black/20 dark:text-[#FDE68A]">
                SIH · 2025
              </span>
              <svg aria-hidden="true" viewBox="0 0 360 150" className="absolute inset-0 h-full w-full">
                <g className="arch-field-sun">
                  <circle cx="293" cy="50" r="15" fill="#FFB547" stroke="#0A0D16" strokeWidth="2" />
                  <path d="M293 24v-7m0 66v-7m26-26h8m-68 0h8m44-18 6-6m-48 48 6-6m36 0 6 6m-48-48 6 6" stroke="#0A0D16" strokeWidth="2" strokeLinecap="round" />
                </g>
                <path d="M0 104 Q73 76 139 105 T276 99 Q322 83 360 99 V150 H0Z" fill="#B7D987" stroke="#0A0D16" strokeWidth="2.2" strokeLinejoin="round" />
                <path d="M0 122 Q74 96 151 124 T300 116 Q334 107 360 116 V150 H0Z" fill="#7EAD5C" stroke="#0A0D16" strokeWidth="2.2" strokeLinejoin="round" />
                <path d="M26 150 Q106 111 181 150m-37 0q68-33 137 0m-4 0q39-20 83 0" fill="none" stroke="#416A3D" strokeWidth="2" strokeLinecap="round" strokeDasharray="5 6" className="arch-field-row" />
                <g className="arch-field-sprout" fill="none" stroke="#0A0D16" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M223 126V88" />
                  <path d="M223 107q-25-3-24-22 20 1 24 22Z" fill="#74A85C" />
                  <path d="M223 99q2-23 23-26 1 19-23 26Z" fill="#9BCB6A" />
                  <path d="M211 127q12-6 24 0" />
                </g>
                <path d="M40 77q8-10 17 0m-8-8v16" fill="none" stroke="#FF4D29" strokeWidth="2" strokeLinecap="round" className="arch-field-mark" />
                <text x="20" y="139" fill="#0A0D16" fontSize="8" fontFamily="monospace" fontWeight="700">SOIL · SEED · SUPPORT</text>
              </svg>
            </div>

            <div className="mt-6 font-mono text-[11px] font-extrabold tracking-[0.14em] text-[var(--text-muted)] uppercase">
              Milestone 01
            </div>
            <h3 className="font-display mt-1.5 text-xl font-extrabold text-[var(--text-primary)]">
              {sih.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {sih.subtitle} — built an intelligent farmer support &amp; crop workflow solution.
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <svg width="38" height="10" viewBox="0 0 38 10" fill="none" aria-hidden="true">
              <path
                d="M2 6 Q10 1, 18 6 T34 6"
                stroke="#FF4D29"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
            <ArrowRight className="h-4 w-4 text-[var(--text-muted)]" />
          </div>
        </div>

        {/* CARD 2: Warm Neutral Cream (0deg) · Adobe India Hackathon */}
        <div data-scroll="arch-card" className="flex flex-col justify-between rounded-3xl border border-black/12 bg-[#F6F3EC] p-6 shadow-[0_12px_30px_rgba(10,13,22,0.06)] transition duration-200 hover:-translate-y-1 dark:border-white/12 dark:bg-[#171b26]">
          <div>
            <div className="arch-scene arch-scene--idea relative h-36 overflow-hidden rounded-2xl border-2 border-dashed border-[#0A0D16]/35 bg-[#EAF2FF] dark:border-white/25 dark:bg-[#172238]">
              <span className="lp-hand absolute left-3 top-2 z-10 text-base font-bold text-[#315D9C] dark:text-[#BFDBFE]">
                Sketch → prototype
              </span>
              <svg aria-hidden="true" viewBox="0 0 360 150" className="absolute inset-0 h-full w-full">
                <path d="M48 102 97 82 128 103M232 101l39-22 43 23" fill="none" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 5" className="arch-idea-connector" />
                <g className="arch-idea-nodes" fill="#FAF6F0" stroke="#0A0D16" strokeWidth="2">
                  <rect x="35" y="91" width="31" height="25" rx="5" transform="rotate(-8 35 91)" />
                  <rect x="286" y="91" width="34" height="27" rx="5" transform="rotate(7 286 91)" />
                  <circle cx="282" cy="54" r="5" fill="#FF4D29" />
                  <circle cx="77" cy="54" r="4" fill="#3B82F6" />
                </g>
                <g className="arch-idea-bulb" stroke="#0A0D16" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M180 44c-18 0-30 13-30 29 0 12 7 19 15 27 4 4 5 9 5 13h20c0-4 1-9 5-13 8-8 15-15 15-27 0-16-12-29-30-29Z" fill="#FDE047" />
                  <path d="M170 116h20m-18 7h16m-13 6h10" fill="none" />
                  <path d="M180 30v-9m-29 21-7-7m65 7 7-7m-50 24q21 5 28 20" fill="none" className="arch-idea-rays" />
                </g>
                <path d="M180 83q-6-10-12 0 6 10 12 0m0 0q6-10 12 0-6 10-12 0" fill="none" stroke="#FF4D29" strokeWidth="2" className="arch-idea-spark" />
                <text x="26" y="136" fill="#315D9C" fontSize="8" fontFamily="monospace" fontWeight="700">TEAM IDEAS</text>
                <text x="271" y="136" fill="#315D9C" fontSize="8" fontFamily="monospace" fontWeight="700">LIVE DEMO</text>
              </svg>
            </div>

            <div className="mt-6 font-mono text-[11px] font-extrabold tracking-[0.14em] text-[var(--text-muted)] uppercase">
              Milestone 02
            </div>
            <h3 className="font-display mt-1.5 text-xl font-extrabold text-[var(--text-primary)]">
              {adobe.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {adobe.subtitle} — rapid ideation, engineering architecture, and interactive demo execution.
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <svg width="38" height="10" viewBox="0 0 38 10" fill="none" aria-hidden="true">
              <path
                d="M2 6 Q10 1, 18 6 T34 6"
                stroke="#3B82F6"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
            <ArrowRight className="h-4 w-4 text-[var(--text-muted)]" />
          </div>
        </div>

        {/* CARD 3: Soft Mint Green (+1deg) · ISRO Start Programme 2026 */}
        <div data-scroll="arch-card" className="flex flex-col justify-between rounded-3xl border border-black/12 bg-[#EAF9F0] p-6 shadow-[0_12px_30px_rgba(10,13,22,0.06)] transition duration-200 hover:-translate-y-1 hover:rotate-0 dark:border-white/12 dark:bg-[#0f2119] lg:rotate-1">
          <div>
            <div className="arch-scene arch-scene--orbit relative h-36 overflow-hidden rounded-2xl border-2 border-dashed border-[#0A0D16]/35 bg-[#DDF4E6] dark:border-white/25 dark:bg-[#142B21]">
              <span className="lp-hand absolute left-3 top-2 z-10 text-base font-bold text-[#176B4D] dark:text-[#A7F3D0]">
                Space &amp; systems
              </span>
              <span className="absolute bottom-2 left-3 z-10 font-mono text-[8px] font-bold tracking-widest text-[#176B4D] dark:text-[#A7F3D0]">
                ISRO START · 2026
              </span>
              <svg aria-hidden="true" viewBox="0 0 360 150" className="absolute inset-0 h-full w-full">
                <path d="M98 83C118 25 245 22 269 77c24 55-84 73-143 47-31-13-40-26-28-41Z" fill="none" stroke="#176B4D" strokeWidth="1.8" strokeDasharray="5 5" className="arch-orbit-path" />
                <path d="M111 90c21-45 117-61 149-22" fill="none" stroke="#0A0D16" strokeWidth="1.2" strokeLinecap="round" strokeDasharray="2 6" />
                <g className="arch-orbit-planet">
                  <circle cx="184" cy="79" r="23" fill="#7CC8A0" stroke="#0A0D16" strokeWidth="2.4" />
                  <path d="M166 72q17-12 35-2m-30 17q16-10 36-2m-27 14q10-6 20-3" fill="none" stroke="#176B4D" strokeWidth="2" strokeLinecap="round" />
                </g>
                <g className="arch-orbit-satellite" stroke="#0A0D16" strokeWidth="2" strokeLinejoin="round">
                  <path d="m259 43 8-8 10 10-8 8Z" fill="#FDE047" />
                  <path d="m267 35-8-7-7 7 7 8m18 2 8-7 7 7-8 8m-24-3-5 5m21-17 5-5" fill="#BFDBFE" />
                  <circle cx="268" cy="44" r="2" fill="#FF4D29" stroke="none" />
                </g>
                <g className="arch-orbit-stars" fill="none" stroke="#FF4D29" strokeWidth="2" strokeLinecap="round">
                  <path d="M94 46v10m-5-5h10M291 98v8m-4-4h8M137 35v6m-3-3h6" />
                </g>
                <circle cx="108" cy="91" r="4" fill="#FF4D29" stroke="#0A0D16" strokeWidth="1.5" className="arch-orbit-marker" />
                <text x="224" y="130" fill="#176B4D" fontSize="8" fontFamily="monospace" fontWeight="700">ORBITAL SCIENCE</text>
              </svg>
            </div>

            <div className="mt-6 font-mono text-[11px] font-extrabold tracking-[0.14em] text-[var(--text-muted)] uppercase">
              Milestone 03
            </div>
            <h3 className="font-display mt-1.5 text-xl font-extrabold text-[var(--text-primary)]">
              {isro.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {isro.subtitle} — specialized exposure to orbital science &amp; real-world telemetry systems.
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <svg width="38" height="10" viewBox="0 0 38 10" fill="none" aria-hidden="true">
              <path
                d="M2 6 Q10 1, 18 6 T34 6"
                stroke="#16A34A"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
