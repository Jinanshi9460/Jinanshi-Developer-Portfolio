import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SKILL_GROUPS, type SkillGroup } from '../../data/portfolioData';
import { scrollToPortfolioSection } from '../../lib/gsapHeroText';

type SkillFilter = 'All' | 'Core SWE & DSA' | 'Full-Stack Web';

const FILTER_MAP: Record<SkillFilter, string[]> = {
  All: ['languages', 'tools-core', 'frontend', 'backend', 'databases', 'ai-ml'],
  'Core SWE & DSA': ['languages', 'tools-core', 'backend', 'databases'],
  'Full-Stack Web': ['frontend', 'backend', 'databases', 'languages'],
};

interface CardDecoration {
  side: 'left' | 'right';
  tiltClass: string;
  floatClass: string;
  tapeClass: string;
  actionLabel: string;
  actionHref: string;
  darkPillCta?: boolean;
  spokeCoords: { x1: number; y1: number; x2: number; y2: number };
}

const CARD_CONFIG: Record<string, CardDecoration> = {
  languages: {
    side: 'left',
    tiltClass: 'lg:-rotate-[1.2deg]',
    floatClass: 'arsenal-float-a',
    tapeClass: 'lp-tape -rotate-1',
    actionLabel: 'C++ & core syntax',
    actionHref: '#capabilities',
    spokeCoords: { x1: 315, y1: 92, x2: 410, y2: 225 },
  },
  'tools-core': {
    side: 'left',
    tiltClass: 'lg:rotate-[0.9deg]',
    floatClass: 'arsenal-float-b',
    tapeClass: 'border border-black/10 bg-[#93C5FD]/75 rotate-1',
    actionLabel: 'DSA & problem solving',
    actionHref: '#capabilities',
    spokeCoords: { x1: 315, y1: 280, x2: 390, y2: 280 },
  },
  frontend: {
    side: 'left',
    tiltClass: 'lg:-rotate-[0.9deg]',
    floatClass: 'arsenal-float-a',
    tapeClass: 'lp-tape-mint -rotate-1',
    actionLabel: 'See React builds',
    actionHref: '#projects',
    spokeCoords: { x1: 315, y1: 468, x2: 410, y2: 335 },
  },
  backend: {
    side: 'right',
    tiltClass: 'lg:rotate-[1.2deg]',
    floatClass: 'arsenal-float-b',
    tapeClass: 'lp-tape-pink rotate-1',
    actionLabel: 'Explore APIs & auth',
    actionHref: '#projects',
    spokeCoords: { x1: 685, y1: 92, x2: 590, y2: 225 },
  },
  databases: {
    side: 'right',
    tiltClass: 'lg:-rotate-[0.8deg]',
    floatClass: 'arsenal-float-a',
    tapeClass: 'border border-black/10 bg-[#BFDBFE]/80 -rotate-1',
    actionLabel: 'Inspect Data Layer',
    actionHref: '#projects',
    darkPillCta: true,
    spokeCoords: { x1: 685, y1: 280, x2: 610, y2: 280 },
  },
  'ai-ml': {
    side: 'right',
    tiltClass: 'lg:rotate-[1deg]',
    floatClass: 'arsenal-float-b',
    tapeClass: 'lp-tape-mint rotate-1',
    actionLabel: 'See Applied Projects',
    actionHref: '#projects',
    darkPillCta: true,
    spokeCoords: { x1: 685, y1: 468, x2: 590, y2: 335 },
  },
};

function renderMiniAnimatedDevice(groupId: string) {
  switch (groupId) {
    case 'languages':
      return (
        <div className="flex h-14 w-16 shrink-0 flex-col items-center justify-center rounded-lg border-2 border-[#0A0D16] bg-[#FAF6F0] p-1.5 shadow-[2px_2px_0_#0A0D16] dark:border-[#E5E7EB]/70 dark:bg-[#0D111A]">
          <div className="flex w-full items-center justify-between border-b border-black/15 pb-1 dark:border-white/15">
            <span className="font-mono text-[8px] font-extrabold text-[#BF2F12] dark:text-[#FF7352]">
              C++
            </span>
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FF4D29]" />
          </div>
          <div className="mt-1.5 w-full space-y-1">
            <div className="arsenal-sweep h-1.5 w-full rounded-full bg-[#FF4D29]" />
            <div className="h-1 w-3/4 rounded-full bg-black/15 dark:bg-white/20" />
          </div>
        </div>
      );

    case 'tools-core':
      return (
        <div className="flex h-14 w-16 shrink-0 flex-col items-center justify-between rounded-lg border-2 border-[#0A0D16] bg-[#FAF6F0] p-1.5 shadow-[2px_2px_0_#0A0D16] dark:border-[#E5E7EB]/70 dark:bg-[#0D111A]">
          <div className="flex w-full items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
            <span className="font-mono text-[7px] font-bold text-[var(--text-muted)]">DSA</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="arsenal-node-pulse h-2.5 w-2.5 rounded-full border border-[#0A0D16] bg-[#3B82F6]" />
            <span className="h-0.5 w-2 bg-[#0A0D16]/40 dark:bg-white/40" />
            <span
              className="arsenal-node-pulse h-2.5 w-2.5 rounded-full border border-[#0A0D16] bg-[#22C55E]"
              style={{ animationDelay: '0.45s' }}
            />
          </div>
          <div className="h-1 w-full rounded-full bg-black/10 dark:bg-white/15" />
        </div>
      );

    case 'frontend':
      return (
        <div className="flex h-14 w-16 shrink-0 flex-col justify-between rounded-lg border-2 border-[#0A0D16] bg-[#FAF6F0] p-1.5 shadow-[2px_2px_0_#0A0D16] dark:border-[#E5E7EB]/70 dark:bg-[#0D111A]">
          <div className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF5F56]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#FFBD2E]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#27C93F]" />
          </div>
          <div className="grid grid-cols-2 gap-1">
            <div className="h-4 rounded-xs bg-[#22C55E]/35" />
            <div className="arsenal-sweep h-4 rounded-xs bg-[#3B82F6]" />
          </div>
        </div>
      );

    case 'backend':
      return (
        <div className="relative flex h-14 w-16 shrink-0 flex-col justify-between overflow-hidden rounded-lg border-2 border-[#0A0D16] bg-[#0D111A] p-1.5 shadow-[2px_2px_0_#0A0D16] dark:border-[#E5E7EB]/70">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[7px] font-bold text-[#60A5FA]">API</span>
            <span className="font-mono text-[7px] font-bold text-[#34D399]">200</span>
          </div>
          <div className="relative h-2 w-full rounded-full bg-white/10">
            <span className="arsenal-packet-flow absolute left-0 top-0 h-2 w-3 rounded-full bg-[#FF4D29]" />
          </div>
          <div className="h-1 w-4/5 rounded-full bg-white/20" />
        </div>
      );

    case 'databases':
      return (
        <div className="relative flex h-14 w-14 shrink-0 flex-col items-center justify-center gap-1 overflow-hidden rounded-xl border-2 border-[#0A0D16] bg-[#FAF6F0] p-1.5 shadow-[2px_2px_0_#0A0D16] dark:border-[#E5E7EB]/70 dark:bg-[#0D111A]">
          <div className="h-2.5 w-8 rounded-full border border-[#0A0D16] bg-[#EFF6FF] dark:border-white/50 dark:bg-[#172554]" />
          <div className="h-2.5 w-8 rounded-full border border-[#0A0D16] bg-[#DBEAFE] dark:border-white/50 dark:bg-[#1E3A8A]" />
          <div className="arsenal-db-scan pointer-events-none absolute inset-x-1 top-2 h-0.5 rounded-full bg-[#3B82F6]" />
        </div>
      );

    default:
      return (
        <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-between rounded-xl border-2 border-[#0A0D16] bg-[#FAF6F0] p-1.5 shadow-[2px_2px_0_#0A0D16] dark:border-[#E5E7EB]/70 dark:bg-[#0D111A]">
          <span className="h-1.5 w-5 rounded-full bg-black/20 dark:bg-white/25" />
          <div className="flex items-end gap-1">
            <span className="arsenal-node-pulse h-3 w-1.5 rounded-full bg-[#9108FF]" />
            <span
              className="arsenal-node-pulse h-5 w-1.5 rounded-full bg-[#FF4D29]"
              style={{ animationDelay: '0.3s' }}
            />
            <span
              className="arsenal-node-pulse h-4 w-1.5 rounded-full bg-[#22C55E]"
              style={{ animationDelay: '0.6s' }}
            />
          </div>
        </div>
      );
  }
}

export function SkillsBentoGrid() {
  const [filter, setFilter] = useState<SkillFilter>('All');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeSet = new Set(FILTER_MAP[filter]);

  const byId = (id: string) => SKILL_GROUPS.find((g) => g.id === id);
  const leftCards = ['languages', 'tools-core', 'frontend']
    .map(byId)
    .filter((g): g is SkillGroup => Boolean(g));
  const rightCards = ['backend', 'databases', 'ai-ml']
    .map(byId)
    .filter((g): g is SkillGroup => Boolean(g));

  const renderArsenalCard = (group: SkillGroup) => {
    const cfg = CARD_CONFIG[group.id] ?? CARD_CONFIG.languages;
    const isMatched = activeSet.has(group.id);
    const isHovered = hoveredId === group.id;

    return (
      <div key={group.id} data-skill-side={cfg.side}>
        <article
          onMouseEnter={() => setHoveredId(group.id)}
          onMouseLeave={() => setHoveredId(null)}
          className={`group relative rounded-xl border-[1.5px] border-[var(--ink-border)] bg-white p-4 transition-all duration-250 hover:rotate-0 hover:-translate-y-1.5 hover:shadow-[6px_8px_0_var(--ink-border)] dark:bg-[#131826] ${
            cfg.floatClass
          } ${cfg.tiltClass} ${
            isHovered
              ? 'shadow-[6px_8px_0_var(--ink-border)] ring-2 ring-[#FF4D29]/45'
              : 'shadow-[3px_4px_0_var(--ink-border)]'
          } ${isMatched ? 'opacity-100' : 'opacity-35 scale-[0.98]'}`}
        >
          {/* Washi tape centered on top edge */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 rounded-xs ${cfg.tapeClass}`}
          />

          <div className="mt-1 flex items-start gap-3.5">
            {renderMiniAnimatedDevice(group.id)}

            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-extrabold tracking-tight text-[var(--text-primary)]">
                  {group.title}
                </h3>
                <span className="font-mono text-[10px] font-bold text-[var(--text-muted)]">
                  {group.items.length}
                </span>
              </div>

              <div className="mt-2 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-raised)] px-2 py-0.5 text-[11px] font-semibold text-[var(--text-primary)]"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-3">
                {cfg.darkPillCta ? (
                  <a
                    href={cfg.actionHref}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToPortfolioSection(cfg.actionHref);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0A0D16] px-3.5 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#FF4D29] dark:bg-white dark:text-[#0A0D16] dark:hover:bg-[#FF4D29] dark:hover:text-white"
                  >
                    <span>{cfg.actionLabel}</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                ) : (
                  <a
                    href={cfg.actionHref}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToPortfolioSection(cfg.actionHref);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#BF2F12] transition hover:underline dark:text-[#FF7352]"
                  >
                    <span>{cfg.actionLabel}</span>
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </article>
      </div>
    );
  };

  return (
    <section id="skills" className="scroll-mt-16 overflow-hidden px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Centered Header + Double Coral Sketchy Underline (matching media_1796917445268_372b6a2a.jpg) */}
        <div className="text-center">
          <div className="text-[11px] font-extrabold tracking-[0.16em] text-[var(--text-accent)] uppercase">
            Technical Arsenal · Core Stack
          </div>

          <h2 className="font-display mt-2 text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            Everything I{' '}
            <span className="relative inline-block px-1">
              <span className="relative z-10">build with.</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 220 14"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -bottom-1 left-0 h-3 w-full"
              >
                <path
                  d="M2 5 Q110 1, 218 5 M5 11 Q110 8, 215 11"
                  stroke="#FF4D29"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            C++ fundamentals, Data Structures &amp; Algorithms, React interfaces, backend APIs, and indexed databases—all converging into one engineering workflow.
          </p>

          {/* Compact neo-brutalist filter pills */}
          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border-2 border-[var(--ink-border)] bg-[var(--bg-surface)] p-1 shadow-[3px_3px_0_var(--ink-border)]">
            {(['All', 'Core SWE & DSA', 'Full-Stack Web'] as SkillFilter[]).map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    active
                      ? 'bg-[#0A0D16] text-white dark:bg-[#FF4D29]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Radial Hub-and-Spoke Diagram: 3 Left Taped Cards + Center "One toolkit" Hub + 3 Right Taped Cards */}
        <div data-scroll="skills-grid" className="relative mt-12">
          {/* Radial SVG Dashed Connector Spokes behind cards (Desktop lg+) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 560"
            preserveAspectRatio="none"
            data-scroll="skills-spoke"
            className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full lg:block"
          >
            {Object.entries(CARD_CONFIG).map(([groupId, cfg]) => {
              const highlighted = hoveredId === groupId;
              const matched = activeSet.has(groupId);
              return (
                <line
                  key={groupId}
                  x1={cfg.spokeCoords.x1}
                  y1={cfg.spokeCoords.y1}
                  x2={cfg.spokeCoords.x2}
                  y2={cfg.spokeCoords.y2}
                  stroke={highlighted ? '#FF4D29' : 'currentColor'}
                  strokeWidth={highlighted ? 3 : 2}
                  strokeDasharray="4 6"
                  strokeLinecap="round"
                  className={`transition-all duration-200 ${
                    highlighted
                      ? 'opacity-100'
                      : matched
                        ? 'text-[#0A0D16]/45 dark:text-[#E5E7EB]/40'
                        : 'text-[#0A0D16]/15 dark:text-[#E5E7EB]/15'
                  }`}
                />
              );
            })}
          </svg>

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
            {/* LEFT STACK (3 Taped Animated Cards) */}
            <div className="order-2 flex flex-col gap-6 lg:order-1 lg:col-span-4">
              {leftCards.map(renderArsenalCard)}
            </div>

            {/* CENTER YELLOW DASHED CIRCLE HUB ("One toolkit", matching "One library") */}
            <div
              data-scroll="skills-hub"
              className="order-1 flex justify-center lg:order-2 lg:col-span-4"
            >
              <div className="relative flex aspect-square w-64 flex-col items-center justify-center rounded-full border-2 border-dashed border-[#0A0D16] bg-[#FEF5C8] p-6 text-center shadow-[0_14px_34px_rgba(10,13,22,0.07)] dark:border-[#E5E7EB]/60 dark:bg-[#231e10] sm:w-72">
                {/* Floating Top-Right 4-Point Yellow Sparkle */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 36 36"
                  className="hero-star-pulse pointer-events-none absolute -right-1 top-5 h-7 w-7"
                >
                  <path
                    d="M18 2 L21 14 L33 17 L21 20 L18 32 L15 20 L3 17 L15 14 Z"
                    fill="#FACC15"
                    stroke="#0A0D16"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                </svg>

                {/* White Top Cursor Disc */}
                <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#0A0D16] bg-white shadow-2xs">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                    <path
                      d="M5 4 L19 11 L12 13.5 L9.5 20 Z"
                      fill="#FF4D29"
                      stroke="#0A0D16"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <h3 className="font-display mt-3 text-xl font-extrabold tracking-tight text-[#0A0D16] dark:text-white">
                  One toolkit
                </h3>
                <p className="mt-1 max-w-[190px] text-xs leading-relaxed text-[#4B5563] dark:text-[#D1D5DB]">
                  Every layer—C++ algorithms, REST APIs, and React UI—ships together.
                </p>

                {/* Bottom 4 Mini Pulsing Screens inside Hub (matching screenshot bottom icons) */}
                <div className="mt-4 flex items-center justify-center gap-1.5">
                  {(['C++', 'UI', 'API', 'DB'] as const).map((badge, i) => (
                    <div
                      key={badge}
                      className="flex h-7 w-8 flex-col items-center justify-center rounded-md border border-[#0A0D16] bg-white font-mono text-[8px] font-extrabold text-[#0A0D16] shadow-2xs"
                    >
                      <span
                        className="arsenal-node-pulse mb-0.5 h-1.5 w-1.5 rounded-full bg-[#FF4D29]"
                        style={{ animationDelay: `${i * 0.25}s` }}
                      />
                      <span>{badge}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT STACK (3 Taped Animated Cards) */}
            <div className="order-3 flex flex-col gap-6 lg:col-span-4">
              {rightCards.map(renderArsenalCard)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
