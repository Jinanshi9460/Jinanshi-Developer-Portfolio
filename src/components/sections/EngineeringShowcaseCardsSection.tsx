import { useRef, useState } from 'react';
import {
  Activity,
  Binary,
  Braces,
  CheckCircle2,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Server,
  ShieldCheck,
  Terminal,
  Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { gsap, useGSAP } from '../../lib/gsapHeroText';

type FocusPresetId = 'cpp-dsa' | 'fullstack' | 'backend-apis' | 'impact';

interface ShowcaseCardSpec {
  id: string;
  tiltClass: string;
  badgeClass: string;
  accentHex: string;
  icon: LucideIcon;
  title: string;
  description: string;
  demoWindowLabel: string;
  demoTag: string;
  demoHeading: string;
  demoHighlight: string;
  demoMetric: string;
  demoSubItems: [string, string, string];
}

interface FocusPreset {
  id: FocusPresetId;
  label: string;
  cards: [ShowcaseCardSpec, ShowcaseCardSpec, ShowcaseCardSpec];
}

const FOCUS_PRESETS: FocusPreset[] = [
  {
    id: 'cpp-dsa',
    label: 'C++ & DSA',
    cards: [
      {
        id: 'algo-trace',
        tiltClass: 'lg:-rotate-2',
        badgeClass: 'bg-[#FFF1EC] text-[#FF4D29] dark:bg-[#431407]/70 dark:text-[#FF7352]',
        accentHex: '#FF4D29',
        icon: Binary,
        title: 'Algorithmic Problem Solving',
        description:
          'Break down trees, graphs, dynamic programming, and sliding-window problems in C++ with clean time and space bounds.',
        demoWindowLabel: 'dsa-solver.cpp',
        demoTag: 'O(n log n)',
        demoHeading: 'Graph + DP Trace',
        demoHighlight: '100% cases passed',
        demoMetric: '0.02s runtime',
        demoSubItems: ['Trees & Graphs', 'Dynamic Prog', 'Two Pointers'],
      },
      {
        id: 'stl-design',
        tiltClass: 'lg:rotate-[1.2deg]',
        badgeClass: 'bg-[#EFF6FF] text-[#2563EB] dark:bg-[#172554]/70 dark:text-[#60A5FA]',
        accentHex: '#3B82F6',
        icon: Braces,
        title: 'C++ STL & Clean Memory',
        description:
          'Write readable, modular C++ using unordered maps, priority queues, binary search, and recursion without wasted allocations.',
        demoWindowLabel: 'stl-patterns.hpp',
        demoTag: 'STL CORE',
        demoHeading: 'Structured Modular Code',
        demoHighlight: 'Optimal data structure picked',
        demoMetric: 'Zero leaks',
        demoSubItems: ['Hash Maps', 'Heaps & Tries', 'OOP Design'],
      },
      {
        id: 'complexity-perf',
        tiltClass: 'lg:-rotate-[1.4deg]',
        badgeClass: 'bg-[#ECFDF5] text-[#16A34A] dark:bg-[#064E3B]/70 dark:text-[#34D399]',
        accentHex: '#10B981',
        icon: Cpu,
        title: 'Systems Performance Mindset',
        description:
          'Bring algorithmic discipline from competitive coding directly into backend indexing, caching, and low-latency endpoints.',
        demoWindowLabel: 'bench-suite.log',
        demoTag: 'BENCHMARK',
        demoHeading: 'Complexity Verified',
        demoHighlight: 'SQLite FTS5 cut latency ~35%',
        demoMetric: 'Fast builds',
        demoSubItems: ['Indexed Queries', 'Bounded Loops', 'Clean Edge Cases'],
      },
    ],
  },
  {
    id: 'fullstack',
    label: 'Full-Stack',
    cards: [
      {
        id: 'multi-role-ui',
        tiltClass: 'lg:-rotate-2',
        badgeClass: 'bg-[#FFF1EC] text-[#FF4D29] dark:bg-[#431407]/70 dark:text-[#FF7352]',
        accentHex: '#FF4D29',
        icon: Layers,
        title: 'Multi-Role React Interfaces',
        description:
          'Build responsive dashboards and role-scoped flows like LOBBy across student, vendor, delivery, and admin views.',
        demoWindowLabel: 'lobby-ui.tsx',
        demoTag: '4 ROLES',
        demoHeading: 'Interactive Role Router',
        demoHighlight: 'Protected route & cart synced',
        demoMetric: '60fps UI',
        demoSubItems: ['Student View', 'Vendor Panel', 'Admin Export'],
      },
      {
        id: 'auth-payments',
        tiltClass: 'lg:rotate-[1.2deg]',
        badgeClass: 'bg-[#EFF6FF] text-[#2563EB] dark:bg-[#172554]/70 dark:text-[#60A5FA]',
        accentHex: '#3B82F6',
        icon: ShieldCheck,
        title: 'OAuth 2.0, JWT & Checkout',
        description:
          'Wire domain-restricted Google OAuth, encrypted session tokens, Razorpay online payments, and OTP verification seamlessly.',
        demoWindowLabel: 'auth-flow.ts',
        demoTag: 'JWT + OAUTH',
        demoHeading: 'Verified Session Guard',
        demoHighlight: 'Razorpay & COD flow validated',
        demoMetric: 'Role-checked',
        demoSubItems: ['Google OAuth', 'JWT Guard', 'OTP Delivery'],
      },
      {
        id: 'realtime-socket',
        tiltClass: 'lg:-rotate-[1.4deg]',
        badgeClass: 'bg-[#ECFDF5] text-[#16A34A] dark:bg-[#064E3B]/70 dark:text-[#34D399]',
        accentHex: '#10B981',
        icon: Zap,
        title: 'Real-Time Socket.io State',
        description:
          'Synchronize live chat channels, order states, and instant notifications across browser sessions without manual polling.',
        demoWindowLabel: 'socket-room.js',
        demoTag: 'LIVE WS',
        demoHeading: 'Bi-Directional Channel',
        demoHighlight: 'Order chat + OTP event emitted',
        demoMetric: '<15ms sync',
        demoSubItems: ['Room Auth', 'Instant Chat', 'Status Push'],
      },
    ],
  },
  {
    id: 'backend-apis',
    label: 'Backend & APIs',
    cards: [
      {
        id: 'rest-fastapi',
        tiltClass: 'lg:-rotate-2',
        badgeClass: 'bg-[#FFF1EC] text-[#FF4D29] dark:bg-[#431407]/70 dark:text-[#FF7352]',
        accentHex: '#FF4D29',
        icon: Server,
        title: 'Node.js, Express & FastAPI',
        description:
          'Design clean REST contracts, typed Pydantic schemas, middleware error handling, and predictable JSON responses.',
        demoWindowLabel: 'routes-api.py',
        demoTag: 'REST API',
        demoHeading: 'Typed Endpoint Router',
        demoHighlight: '200 OK · Schema validated',
        demoMetric: 'Clean JSON',
        demoSubItems: ['Express Auth', 'FastAPI Async', 'Middleware'],
      },
      {
        id: 'data-modeling',
        tiltClass: 'lg:rotate-[1.2deg]',
        badgeClass: 'bg-[#EFF6FF] text-[#2563EB] dark:bg-[#172554]/70 dark:text-[#60A5FA]',
        accentHex: '#3B82F6',
        icon: Database,
        title: 'MongoDB, MySQL & SQLite',
        description:
          'Model relational and document schemas with SQLAlchemy ORM, MongoDB aggregations, and full-text SQLite FTS5 indexing.',
        demoWindowLabel: 'schema-index.sql',
        demoTag: 'FTS5 INDEX',
        demoHeading: 'Indexed Query Planner',
        demoHighlight: 'Lookup latency cut ~35%',
        demoMetric: 'Indexed DB',
        demoSubItems: ['SQLAlchemy', 'MongoDB Docs', 'FTS5 Search'],
      },
      {
        id: 'iot-telemetry',
        tiltClass: 'lg:-rotate-[1.4deg]',
        badgeClass: 'bg-[#ECFDF5] text-[#16A34A] dark:bg-[#064E3B]/70 dark:text-[#34D399]',
        accentHex: '#10B981',
        icon: Activity,
        title: 'Threshold Automation & Telemetry',
        description:
          'Process 50+ smart bin sensor streams in WasteVision to trigger automated dispatch rules at 70% fill levels.',
        demoWindowLabel: 'dispatch-worker.js',
        demoTag: '50+ NODES',
        demoHeading: 'Automated Rule Engine',
        demoHighlight: 'Cut unnecessary trips by ~40%',
        demoMetric: 'Auto-routed',
        demoSubItems: ['ESP32 Feed', '70% Trigger', 'Chart.js Live'],
      },
    ],
  },
  {
    id: 'impact',
    label: 'Engineering Impact',
    cards: [
      {
        id: 'ship-velocity',
        tiltClass: 'lg:-rotate-2',
        badgeClass: 'bg-[#FFF1EC] text-[#FF4D29] dark:bg-[#431407]/70 dark:text-[#FF7352]',
        accentHex: '#FF4D29',
        icon: Terminal,
        title: 'Production Intern Delivery',
        description:
          'Shipped 3+ full-stack apps at Codec Technologies and reduced average deployment time by ~30% through cleaner builds.',
        demoWindowLabel: 'codec-release.sh',
        demoTag: '-30% DEPLOY',
        demoHeading: 'Release Pipeline Ready',
        demoHighlight: '3+ full-stack web apps live',
        demoMetric: 'Verified CI',
        demoSubItems: ['React Builds', 'Express APIs', 'Fast Rollout'],
      },
      {
        id: 'git-collab',
        tiltClass: 'lg:rotate-[1.2deg]',
        badgeClass: 'bg-[#EFF6FF] text-[#2563EB] dark:bg-[#172554]/70 dark:text-[#60A5FA]',
        accentHex: '#3B82F6',
        icon: GitBranch,
        title: 'Hackathons & Team Execution',
        description:
          'Collaborated under tight deadlines in Smart India Hackathon, Adobe India Hackathon, and ISRO Start Programme 2026.',
        demoWindowLabel: 'team-sprint.git',
        demoTag: 'HACKATHONS',
        demoHeading: 'Rapid Prototype Delivery',
        demoHighlight: 'SIH · Adobe · ISRO Start',
        demoMetric: 'End-to-end',
        demoSubItems: ['Krishi Seva', 'Fast Spec', 'Clean Demos'],
      },
      {
        id: 'applied-systems',
        tiltClass: 'lg:-rotate-[1.4deg]',
        badgeClass: 'bg-[#ECFDF5] text-[#16A34A] dark:bg-[#064E3B]/70 dark:text-[#34D399]',
        accentHex: '#10B981',
        icon: CheckCircle2,
        title: 'Practical Applied ML Systems',
        description:
          'Delivered 89%+ e-waste classification at Edunet AICTE and integrated reliable Gemini classification into FastAPI workflows.',
        demoWindowLabel: 'eval-metrics.json',
        demoTag: '89%–97%',
        demoHeading: 'Evaluated & Shipped',
        demoHighlight: 'AICTE sustainability guidelines',
        demoMetric: 'Production ready',
        demoSubItems: ['Feature Pipe', 'FastAPI API', 'Eval Suite'],
      },
    ],
  },
];

function renderInsetDemo(idx: number, card: ShowcaseCardSpec) {
  if (idx === 0) {
    // Card 1 Inset (Coral): Interactive Inspector / Algorithm Trace with moving cursor & pulsing coral capture box
    return (
      <div className="relative flex h-full flex-col justify-between p-3.5">
        <div className="flex items-center justify-between border-b border-black/10 pb-2 dark:border-white/10">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#FF5F56]" />
            <span className="h-2 w-2 rounded-full bg-[#FFBD2E]" />
            <span className="h-2 w-2 rounded-full bg-[#27C93F]" />
            <span className="ml-1 font-mono text-[10px] font-semibold text-[#6B7280] dark:text-[#9CA3B5]">
              {card.demoWindowLabel}
            </span>
          </div>
          <span className="rounded-full bg-[#FFF1EC] px-2 py-0.5 font-mono text-[9px] font-extrabold text-[#BF2F12] dark:bg-[#431407] dark:text-[#FF7352]">
            {card.demoTag}
          </span>
        </div>

        <div className="mt-2.5 grid grid-cols-12 gap-2.5">
          <div className="col-span-5 space-y-1.5">
            {card.demoSubItems.map((item, i) => (
              <div
                key={item}
                className={`rounded-md border px-2 py-1 font-mono text-[9px] font-bold ${
                  i === 0
                    ? 'border-[#FF4D29]/45 bg-[#FFF1EC] text-[#BF2F12] dark:bg-[#431407]/60 dark:text-[#FF7352]'
                    : 'border-black/8 bg-white text-[#4B5563] dark:border-white/10 dark:bg-[#131826] dark:text-[#9CA3B5]'
                }`}
              >
                {item}
              </div>
            ))}
          </div>

          <div className="cap-focus-coral col-span-7 flex flex-col justify-between rounded-lg border-2 bg-white p-2.5 dark:bg-[#131826]">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] font-extrabold text-[#0A0D16] dark:text-white">
                {card.demoHeading}
              </span>
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF4D29]" />
            </div>
            <div className="my-1.5 space-y-1">
              <div className="h-1.5 w-full rounded-full bg-black/10 dark:bg-white/10" />
              <div className="h-1.5 w-3/4 rounded-full bg-[#FF4D29]/55" />
            </div>
            <div className="inline-flex w-fit items-center rounded bg-[#FF4D29] px-2 py-0.5 font-mono text-[8px] font-extrabold text-white">
              {card.demoHighlight}
            </div>
          </div>
        </div>

        {/* Coral animated cursor gliding across inspector */}
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="cap-cursor-ui pointer-events-none absolute left-0 top-0 z-20 h-5 w-5 drop-shadow-xs"
        >
          <path
            d="M4 3 L18 11 L11.5 13 L8.5 19.5 Z"
            fill="#FF4D29"
            stroke="#0A0D16"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }

  if (idx === 1) {
    // Card 2 Inset (Blue): Sliding/Zooming Interactive Architecture Preview matching Card 2 in another.mp4
    return (
      <div className="relative flex h-full flex-col justify-between p-3.5">
        <div className="flex items-center justify-between border-b border-black/10 pb-2 dark:border-white/10">
          <span className="font-mono text-[10px] font-semibold text-[#6B7280] dark:text-[#9CA3B5]">
            {card.demoWindowLabel}
          </span>
          <span className="rounded-full bg-[#EFF6FF] px-2 py-0.5 font-mono text-[9px] font-extrabold text-[#2563EB] dark:bg-[#172554] dark:text-[#60A5FA]">
            {card.demoTag}
          </span>
        </div>

        <div className="relative mt-2.5 flex-1 overflow-hidden rounded-lg border border-black/8 bg-[#0D111A] p-3 text-white dark:border-white/10">
          <div className="cap-pipeline-pan space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-display text-xs font-extrabold text-white">
                {card.demoHeading}
              </span>
              <span className="rounded bg-[#3B82F6]/25 px-1.5 py-0.5 font-mono text-[8px] font-bold text-[#93C5FD]">
                {card.demoMetric}
              </span>
            </div>

            <div className="cap-focus-blue rounded-md border bg-white/5 px-2.5 py-1.5">
              <div className="font-mono text-[9px] font-bold text-[#93C5FD]">
                {card.demoHighlight}
              </div>
              <div className="mt-1.5 flex gap-1.5">
                {card.demoSubItems.map((chip) => (
                  <span
                    key={chip}
                    className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[8px] text-[#E5E7EB]"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Floating pointer cursor clicking module */}
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="cap-cursor-blue pointer-events-none absolute left-0 top-0 z-20 h-5 w-5 drop-shadow-xs"
          >
            <path
              d="M4 3 L18 11 L11.5 13 L8.5 19.5 Z"
              fill="#3B82F6"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    );
  }

  // Card 3 Inset (Emerald): Live Streaming Feed + Emerald Verification Highlight matching Card 3 in another.mp4
  return (
    <div className="relative flex h-full flex-col justify-between p-3.5">
      <div className="flex items-center justify-between border-b border-black/10 pb-2 dark:border-white/10">
        <span className="font-mono text-[10px] font-semibold text-[#6B7280] dark:text-[#9CA3B5]">
          {card.demoWindowLabel}
        </span>
        <span className="rounded-full bg-[#ECFDF5] px-2 py-0.5 font-mono text-[9px] font-extrabold text-[#15803D] dark:bg-[#064E3B] dark:text-[#34D399]">
          {card.demoTag}
        </span>
      </div>

      <div className="mt-2.5 space-y-2">
        <div className="cap-stream-slide flex items-center justify-between rounded-lg border border-black/8 bg-white px-2.5 py-1.5 shadow-2xs dark:border-white/10 dark:bg-[#131826]">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#10B981]" />
            <span className="font-mono text-[9px] font-bold text-[var(--text-primary)]">
              {card.demoHeading}
            </span>
          </div>
          <span className="font-mono text-[8px] font-bold text-[#10B981]">
            {card.demoMetric}
          </span>
        </div>

        <div className="rounded-lg border-2 border-[#10B981] bg-[#ECFDF5]/85 px-2.5 py-2 dark:bg-[#064E3B]/45">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] font-extrabold text-[#065F46] dark:text-[#6EE7B7]">
              ✓ {card.demoHighlight}
            </span>
          </div>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {card.demoSubItems.map((item) => (
              <span
                key={item}
                className="rounded bg-white/85 px-1.5 py-0.5 font-mono text-[8px] font-bold text-[#047857] dark:bg-[#0D111A] dark:text-[#34D399]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="cap-cursor-emerald pointer-events-none absolute left-0 top-0 z-20 h-5 w-5 drop-shadow-xs"
      >
        <path
          d="M4 3 L18 11 L11.5 13 L8.5 19.5 Z"
          fill="#10B981"
          stroke="#0A0D16"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function EngineeringShowcaseCardsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const hasEnteredRef = useRef(false);

  const [activeFocus, setActiveFocus] = useState<FocusPresetId>('cpp-dsa');

  const activePreset =
    FOCUS_PRESETS.find((preset) => preset.id === activeFocus) ?? FOCUS_PRESETS[0];

  useGSAP(
    () => {
      const el = gridRef.current;
      if (!el) return;

      const cards = gsap.utils.toArray<HTMLElement>(el.querySelectorAll('.cap-tilt-card'));
      cards.forEach((card, idx) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 28, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.48,
            delay: window.innerWidth >= 1024 ? idx * 0.08 : 0,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: card,
              start: 'top 92%',
              once: true,
              onEnter: () => {
                hasEnteredRef.current = true;
              },
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  useGSAP(
    () => {
      if (!hasEnteredRef.current || !gridRef.current) return;

      const cards = gridRef.current.querySelectorAll<HTMLElement>('.cap-tilt-card');
      gsap.fromTo(
        cards,
        { opacity: 0.45, y: 18, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.48,
          stagger: 0.08,
          ease: 'back.out(1.4)',
          clearProps: 'transform,opacity',
        }
      );
    },
    { dependencies: [activeFocus], scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="capabilities"
      className="scroll-mt-16 px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-5xl">
        {/* Centered Header + Mint Painterly Highlighter Stroke (matching another.mp4) */}
        <div className="text-center">
          <div className="text-[11px] font-extrabold tracking-[0.16em] text-[var(--text-accent)] uppercase">
            Software Engineering
          </div>

          <h2 className="font-display mx-auto mt-2 max-w-3xl text-3xl font-extrabold leading-[1.08] tracking-tight text-[var(--text-primary)] sm:text-5xl">
            C++ fundamentals, clean code,{' '}
            <span className="relative inline-block px-1.5">
              <span className="relative z-10">and scalable</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 260 40"
                preserveAspectRatio="none"
                data-scroll="cap-highlight"
                className="pointer-events-none absolute -inset-x-1 bottom-0.5 z-0 h-[0.68em] w-[calc(100%+8px)]"
              >
                <path
                  d="M4 26 Q130 14, 256 22"
                  stroke="rgba(110, 231, 183, 0.82)"
                  strokeWidth="22"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </span>{' '}
            systems.
          </h2>
        </div>

        {/* Three Tilted Neo-Brutalist White Animated Showcase Cards */}
        <div ref={gridRef} className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-7">
          {activePreset.cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <article
                key={`${activeFocus}-${card.id}`}
                className={`cap-tilt-card group relative flex flex-col justify-between rounded-[22px] border-[1.5px] border-[var(--ink-border)] bg-white p-5 shadow-[0_14px_34px_rgba(10,13,22,0.08)] transition-all duration-300 hover:-translate-y-2 hover:rotate-0 hover:shadow-[6px_12px_0_var(--ink-border)] dark:bg-[#131826] ${card.tiltClass}`}
              >
                {/* Top Continuous Animated Preview Frame */}
                <div className="h-44 overflow-hidden rounded-xl border border-black/10 bg-[#FAF7F2] dark:border-white/10 dark:bg-[#0B0F19]">
                  {renderInsetDemo(idx, card)}
                </div>

                {/* Pastel Circular Icon + Title + Engineering Summary */}
                <div className="mt-5">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full ${card.badgeClass}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display mt-3.5 text-xl font-extrabold text-[var(--text-primary)]">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {card.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Interactive Bottom Workflow Switcher Bar (matching "More workflows:" bar in another.mp4) */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          <span className="mr-1 text-xs font-semibold text-[var(--text-secondary)]">
            Explore focus:
          </span>
          {FOCUS_PRESETS.map((preset) => {
            const isActive = preset.id === activeFocus;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => setActiveFocus(preset.id)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                  isActive
                    ? 'border-[var(--ink-border)] bg-[#0A0D16] text-white shadow-[2px_2px_0_var(--ink-border)] dark:bg-[#FF4D29]'
                    : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--ink-border)] hover:text-[var(--text-primary)]'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
