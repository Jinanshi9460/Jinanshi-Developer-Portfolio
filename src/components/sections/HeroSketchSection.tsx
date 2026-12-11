import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Download, Terminal } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../../data/portfolioData';
import { gsap, SplitText, useGSAP } from '../../lib/gsapHeroText';

interface HeroSketchSectionProps {
  onOpenContact: () => void;
}

const MORPH_WORDS = ['products', 'algorithms', 'systems', 'software'];

const FALLING_MARGIN_TOKENS = [
  { label: 'React', pos: 'left-[3.5%]', delay: 0, duration: 5.4, tint: 'border-[#3B82F6] text-[#2563EB] bg-[#EFF6FF] dark:bg-[#172554]/60 dark:text-[#60A5FA]' },
  { label: '</>', pos: 'left-[9.5%]', delay: 1.7, duration: 6.2, tint: 'border-[#FF4D29] text-[#BF2F12] bg-[#FFF1EC] dark:bg-[#431407]/60 dark:text-[#FF7352]' },
  { label: 'DSA', pos: 'left-[5.5%]', delay: 3.1, duration: 5.8, tint: 'border-[#16A34A] text-[#15803D] bg-[#ECFDF5] dark:bg-[#064E3B]/60 dark:text-[#34D399]' },
  { label: 'FastAPI', pos: 'right-[4%]', delay: 0.8, duration: 5.9, tint: 'border-[#9108FF] text-[#7C3AED] bg-[#F5F3FF] dark:bg-[#2E1065]/60 dark:text-[#C084FC]' },
  { label: 'ship()', pos: 'right-[10.5%]', delay: 2.3, duration: 5.3, tint: 'border-[#CA8A04] text-[#A16207] bg-[#FEF9C3] dark:bg-[#422006]/60 dark:text-[#FACC15]' },
  { label: 'C++', pos: 'right-[6%]', delay: 3.8, duration: 6.4, tint: 'border-[#0891B2] text-[#0E7490] bg-[#ECFEFF] dark:bg-[#083344]/60 dark:text-[#22D3EE]' },
];

const SHOWCASE_PILLS = [
  {
    id: 'cpp',
    label: 'C++ & DSA',
    url: 'dsa.Jinanshi.dev/solutions',
    quote: '"Clean algorithmic problem solving with strong complexity discipline."',
    command: 'g++ -O2 solution.cpp && ./a.out',
    metrics: [
      'Core: Trees, Graphs, DP, Sliding Window',
      'Approach: Time/space optimal implementations',
      'Competitions: Smart India & Adobe Hackathons',
    ],
  },
  {
    id: 'lobby',
    label: 'LOBBy MERN',
    url: 'lobby.campus/marketplace',
    quote: '"4 user roles, Razorpay checkout, and live Socket.io order chat."',
    command: 'Jinanshi --inspect lobby --stack mern',
    metrics: [
      'Auth: Google OAuth + College Domain JWT',
      'Realtime: Socket.io OTP delivery channel',
      'Payments: Razorpay + Cash-on-Delivery flow',
    ],
  },
  {
    id: 'wastevision',
    label: 'WasteVision IoT',
    url: 'wastevision.iot/bins',
    quote: '"Auto-schedule truck dispatch when ESP32 bin levels hit 70%."',
    command: 'Jinanshi --inspect wastevision --telemetry',
    metrics: [
      'Fleet: 50+ simulated smart bins via ultrasonic',
      'Impact: ~40% reduction in unnecessary trips',
      'Stack: Node.js, Express, SQLite, Chart.js',
    ],
  },
  {
    id: 'fastapi',
    label: 'FastAPI',
    url: 'api.Jinanshi.dev/docs',
    quote: '"Async typed REST APIs with JWT guards and OAuth 2.0 flows."',
    command: 'uvicorn main:app --workers 4',
    metrics: [
      'Schemas: Strict Pydantic v2 validation',
      'Auth: Role-based JWT & OAuth tokens',
      'Docs: Auto-generated OpenAPI endpoints',
    ],
  },
  {
    id: 'socketio',
    label: 'Socket.io',
    url: 'ws.Jinanshi.dev/chat',
    quote: '"Bi-directional live order tracking & support status sync."',
    command: 'io.to(orderRoom).emit("otp:verified")',
    metrics: [
      'Rooms: Isolated student-vendor-delivery channels',
      'Handshake: Authenticated token middleware',
      'State: Instant UI sync without polling',
    ],
  },
  {
    id: 'resolveai',
    label: 'ResolveAI App',
    url: 'resolveai.app/tickets',
    quote: '"Full-stack support routing with SQLite FTS5 indexing and Gemini."',
    command: 'Jinanshi --inspect resolveai --stack fastapi',
    metrics: [
      'Search: SQLite FTS5 cutting latency ~35%',
      'Routing: ~97% automated category triage',
      'Backend: FastAPI + Role-based OAuth queue',
    ],
  },
];

export function HeroSketchSection({ onOpenContact }: HeroSketchSectionProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const morphBoxRef = useRef<HTMLSpanElement | null>(null);
  const morphTextRef = useRef<HTMLSpanElement | null>(null);

  const [activePillId, setActivePillId] = useState(SHOWCASE_PILLS[0].id);
  const [isShowcasePaused, setIsShowcasePaused] = useState(false);

  useEffect(() => {
    if (isShowcasePaused) return;
    const timer = window.setInterval(() => {
      setActivePillId((current) => {
        const idx = SHOWCASE_PILLS.findIndex((p) => p.id === current);
        const nextIdx = idx === -1 ? 0 : (idx + 1) % SHOWCASE_PILLS.length;
        return SHOWCASE_PILLS[nextIdx].id;
      });
    }, 3600);
    return () => window.clearInterval(timer);
  }, [isShowcasePaused]);

  useGSAP(
    () => {
      // 1. Constant shape-shifting morph word loop ("things -> products -> AI tools -> systems")
      if (morphBoxRef.current && morphTextRef.current) {
          const morphTl = gsap.timeline({ repeat: -1 });
          MORPH_WORDS.forEach((word, idx) => {
            morphTl
              .to({}, { duration: 1.55 })
              .to(morphBoxRef.current, {
                scaleX: 1.24,
                scaleY: 0.72,
                skewX: idx % 2 === 0 ? -12 : 12,
                duration: 0.18,
                ease: 'power2.in',
              })
              .to(morphBoxRef.current, {
                borderRadius: idx % 2 === 0 ? '999px' : '14px',
                rotation: idx % 2 === 0 ? -2.5 : 2,
                scaleX: 0.94,
                scaleY: 1.08,
                duration: 0.28,
                ease: 'power2.out',
              })
              .to(
                morphTextRef.current,
                {
                  duration: 0.42,
                  scrambleText: {
                    text: word,
                    chars: '01<>/#*+',
                    speed: 0.65,
                  },
                },
                '<'
              )
              .to(morphBoxRef.current, {
                scaleX: 1,
                scaleY: 1,
                skewX: 0,
                rotation: 0,
                duration: 0.5,
                ease: 'elastic.out(1, 0.48)',
              });
          });
        }

        // 2. Constant SplitText character gravity fall & bounce-reassemble on "ship."
        const splitFall = new SplitText('.hero-fall-word', { type: 'chars' });
        const fallTl = gsap.timeline({ repeat: -1, repeatDelay: 2.6 });
        fallTl
          .to(
            splitFall.chars,
            {
              y: 44,
              rotation: (i: number) => (i % 2 === 0 ? -20 : 20),
              opacity: 0,
              scale: 0.85,
              stagger: 0.06,
              duration: 0.44,
              ease: 'power2.in',
            },
            1.4
          )
          .set(splitFall.chars, {
            y: -48,
            rotation: (i: number) => (i % 2 === 0 ? 14 : -14),
            scale: 1.06,
          })
          .to(splitFall.chars, {
            y: 0,
            rotation: 0,
            opacity: 1,
            scale: 1,
            stagger: 0.07,
            duration: 0.72,
            ease: 'bounce.out',
          });

        // 3. Subtle continuous gravity falling tech tokens in wide side margins
        const tokens = gsap.utils.toArray<HTMLElement>('.hero-fall-token');
        tokens.forEach((el, idx) => {
          const cfg = FALLING_MARGIN_TOKENS[idx];
          const fallDur = cfg?.duration ?? 5.6;
          const driftX = idx % 2 === 0 ? 14 : -14;
          const tokenTl = gsap.timeline({
            repeat: -1,
            delay: cfg?.delay ?? idx * 0.8,
          });
          tokenTl
            .fromTo(
              el,
              {
                y: -24,
                x: 0,
                opacity: 0,
                rotation: idx % 2 === 0 ? -10 : 10,
                scale: 0.88,
              },
              {
                y: 65,
                x: driftX * 0.35,
                opacity: 0.78,
                rotation: idx % 2 === 0 ? 6 : -6,
                scale: 1,
                duration: fallDur * 0.24,
                ease: 'power1.out',
              }
            )
            .to(el, {
              y: 255,
              x: driftX,
              opacity: 0.72,
              rotation: idx % 2 === 0 ? 18 : -18,
              duration: fallDur * 0.56,
              ease: 'power1.in',
            })
            .to(el, {
              y: 340,
              x: driftX * 1.15,
              opacity: 0,
              rotation: idx % 2 === 0 ? 28 : -28,
              scale: 0.86,
              duration: fallDur * 0.2,
              ease: 'power1.in',
            });
        });

        return () => {
          splitFall.revert();
        };
    },
    { scope: heroRef }
  );

  const activeDemo =
    SHOWCASE_PILLS.find((item) => item.id === activePillId) ?? SHOWCASE_PILLS[0];

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative overflow-hidden px-4 pb-10 pt-28 sm:px-6 sm:pt-32 lg:px-8"
    >
      {/* Continuous GSAP Gravity Falling Tech Words confined strictly to wide outer Hero margins */}
      <div aria-hidden="true" className="pointer-events-none hidden select-none xl:block">
        {FALLING_MARGIN_TOKENS.map((token) => (
          <span
            key={token.label}
            className={`hero-fall-token absolute top-14 z-0 rounded-full border px-3 py-1 font-mono text-[11px] font-bold opacity-0 shadow-2xs ${token.pos} ${token.tint}`}
          >
            {token.label}
          </span>
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        {/* Top pill eyebrow with live pulsing indicator & gentle float */}
        <div className="hero-bob-slow inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-1.5 text-[11px] font-bold tracking-[0.12em] text-[var(--text-primary)] uppercase shadow-xs">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF4D29] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF4D29]" />
          </span>
          <span>Software Engineer · C++, DSA &amp; Full-Stack</span>
        </div>

        {/* Floating left blue oval doodle + twinkling mini diamond sparkle (Desktop) */}
        <div
          aria-hidden="true"
          data-speed="0.92"
          className="hero-float-oval pointer-events-none absolute left-0 top-34 hidden lg:block"
        >
          <svg width="118" height="72" viewBox="0 0 118 72" fill="none">
            <ellipse
              cx="59"
              cy="36"
              rx="50"
              ry="26"
              transform="rotate(-8 59 36)"
              stroke="#4D8AF0"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </svg>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            className="hero-sparkle-twinkle ml-24 -mt-3"
          >
            <path
              d="M12 2 L14.5 9.5 L22 12 L14.5 14.5 L12 22 L9.5 14.5 L2 12 L9.5 9.5 Z"
              fill="#4D8AF0"
            />
          </svg>
        </div>

        {/* Floating right yellow star doodle + secondary glint + hand note (Desktop) */}
        <div
          aria-hidden="true"
          data-speed="1.08"
          className="pointer-events-none absolute right-0 top-26 hidden lg:block"
        >
          <div className="relative flex items-center justify-center">
            <svg width="56" height="56" viewBox="0 0 56 56" fill="none" className="hero-star-pulse">
              <path
                d="M28 4 L33 22 L51 27 L33 32 L28 50 L23 32 L5 27 L23 22 Z"
                fill="#FACC15"
                stroke="#0A0D16"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
            </svg>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              className="hero-sparkle-twinkle -ml-2 -mt-8"
              style={{ animationDelay: '0.9s' }}
            >
              <path
                d="M12 2 L14.5 9.5 L22 12 L14.5 14.5 L12 22 L9.5 14.5 L2 12 L9.5 9.5 Z"
                fill="#FF4D29"
              />
            </svg>
          </div>
          <div className="hero-bob-slow lp-hand mt-1 -rotate-6 text-lg font-bold text-[#BF2F12] dark:text-[#FF7352]">
            ships fast!
          </div>
        </div>

        {/* Giant Gabarito Hero Headline with GSAP Shape-Shifting Word + SplitText Falling Chars */}
        <h1 className="font-display mx-auto mt-6 max-w-4xl text-[2.65rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-[var(--text-primary)] sm:text-[3.6rem] lg:text-[4.6rem]">
          {PORTFOLIO_PROFILE.heroGreeting}{' '}
          <span className="text-[#FF4D29]">{PORTFOLIO_PROFILE.name}.</span>
          <span className="mt-2 block">
            I build{' '}
            <span
              ref={morphBoxRef}
              className="inline-flex min-w-[3.4ch] items-center justify-center rounded-xl border-2 border-[var(--ink-border)] bg-[var(--bg-tint-yellow)] px-3.5 py-0.5 align-baseline text-[var(--text-primary)] shadow-[3px_3px_0_var(--ink-border)] will-change-transform"
            >
              <span ref={morphTextRef}>things</span>
            </span>
          </span>
          <span className="mt-2 block">
            <span className="relative isolate inline-block px-1">
              <svg
                aria-hidden="true"
                viewBox="0 0 420 44"
                preserveAspectRatio="none"
                className="hero-swash-pulse pointer-events-none absolute -bottom-1 left-0 z-0 h-[52%] w-full overflow-visible"
              >
                <path
                  d="M4 28 C110 14, 290 12, 416 24"
                  strokeWidth="24"
                  strokeLinecap="round"
                  fill="none"
                  className="lp-draw stroke-[#FACC15] dark:stroke-[#D50050]/75"
                />
              </svg>
              <span className="relative z-10 text-[#0A0D16] dark:text-white">
                that actually{' '}
                <span className="hero-fall-word inline-block">ship.</span>
              </span>
            </span>
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-[18px]">
          {PORTFOLIO_PROFILE.heroSubtitle}
        </p>

        {/* Continuous rippling blue sine squiggle wave */}
        <div className="mt-4 flex justify-center" aria-hidden="true">
          <div className="w-[78px] overflow-hidden">
            <svg width="108" height="16" viewBox="0 0 108 16" fill="none" className="hero-wave-flow">
              <path
                d="M 0 8 Q 6 2, 12 8 T 24 8 T 36 8 T 48 8 T 60 8 T 72 8 T 84 8 T 96 8 T 108 8"
                stroke="#4D8AF0"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Dual Neo-Brutalist Hero CTAs with live pulse dot & nudging arrow */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onOpenContact}
            className="lp-btn inline-flex items-center gap-2.5 rounded-full bg-[#0A0D16] px-6 py-3 text-sm font-bold text-white"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF4D29] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#FF4D29]" />
            </span>
            <span>Let&apos;s Talk</span>
          </button>

          <a
            href={PORTFOLIO_PROFILE.resumePath}
            download="Jinanshi_Resume_SWE_FullStack.pdf"
            className="lp-btn inline-flex items-center gap-2 rounded-full bg-[var(--bg-surface)] px-6 py-3 text-sm font-bold text-[var(--text-primary)]"
          >
            <Download className="h-4 w-4" />
            <span>Download Resume</span>
            <ArrowRight className="hero-arrow-nudge h-4 w-4" />
          </a>
        </div>

        {/* Framed vibrant red-magenta-violet interactive showcase window */}
        <div
          data-scroll="hero-showcase"
          onMouseEnter={() => setIsShowcasePaused(true)}
          onMouseLeave={() => setIsShowcasePaused(false)}
          className="mx-auto mt-12 max-w-4xl"
        >
          <div className="relative rounded-3xl border-2 border-[var(--ink-border)] bg-gradient-to-br from-[#FF5630] via-[#D50050] to-[#9108FF] p-5 shadow-[6px_6px_0_var(--ink-border)] sm:p-8">
            <div className="text-[11px] font-bold tracking-[0.14em] text-white/90 uppercase">
              2 Internships · C++ &amp; DSA · Full-Stack Systems
            </div>
            <h2 className="font-display mt-1.5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Explore what I ship
            </h2>

            {/* Switchable Stack / Project Pills */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              {SHOWCASE_PILLS.map((pill) => {
                const active = pill.id === activeDemo.id;
                return (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => setActivePillId(pill.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                      active
                        ? 'bg-white text-[#0A0D16] shadow-sm'
                        : 'bg-white/20 text-white hover:bg-white/30'
                    }`}
                  >
                    {pill.label}
                  </button>
                );
              })}
            </div>

            {/* Dual Split Window: Simulated Browser UI (left) + Live Telemetry Console (right) */}
            <div className="mt-6 grid grid-cols-1 overflow-hidden rounded-2xl border-2 border-[#0A0D16] bg-white text-left shadow-[4px_4px_0_#0A0D16] md:grid-cols-12">
              {/* Left Simulated Browser Card */}
              <div className="relative flex flex-col justify-between bg-[#FAF6F0] p-4 sm:p-5 md:col-span-6">
                <div>
                  <div className="flex items-center gap-2 border-b border-[#E6E2DA] pb-2.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
                    <span className="ml-2 rounded-md bg-white px-2.5 py-0.5 font-mono text-[11px] text-[#5B6172] shadow-2xs">
                      {activeDemo.url}
                    </span>
                  </div>

                  {/* Portrait + Speech Bubble Callout */}
                  <div className="mt-4 flex items-start gap-3">
                    <div className="relative shrink-0">
                      <img
                        src="/assets/warm-gradient-corporate-headshot.png"
                        alt="Jinanshi in a corporate navy blazer"
                        className="h-12 w-12 rounded-full border-2 border-[#0A0D16] object-cover object-top"
                      />
                      <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#22C55E]" />
                    </div>
                    <div className="rounded-2xl rounded-tl-xs border border-[#0A0D16] bg-[#0A0D16] px-3.5 py-2 text-xs font-medium text-white shadow-[3px_3px_0_rgba(255,77,41,0.7)]">
                      {activeDemo.quote}
                    </div>
                  </div>
                </div>

                {/* Quick Metric Pills inside preview */}
                <div className="mt-5 grid grid-cols-3 gap-2">
                  {PORTFOLIO_PROFILE.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-[#D0CABE] bg-white px-2.5 py-2 text-center"
                    >
                      <div className="font-display text-lg font-extrabold text-[#0A0D16]">
                        {m.value}
                      </div>
                      <div className="text-[10px] font-semibold text-[#5B6172]">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Dark Terminal / Architecture Inspector */}
              <div className="flex flex-col justify-between bg-[#0D111A] p-4 font-mono text-xs text-[#E5E7EB] sm:p-5 md:col-span-6">
                <div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-2.5 text-[11px] text-[#9CA3B5]">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                      <Terminal className="h-3.5 w-3.5 text-[#FF4D29]" />
                      architecture.log
                    </span>
                    <span className="rounded-full bg-[#22C55E]/20 px-2 py-0.5 text-[10px] font-bold text-[#34D399]">
                      LIVE BUILD
                    </span>
                  </div>

                  <div className="mt-3 flex items-center gap-1 text-[#60A5FA]">
                    <span>$ {activeDemo.command}</span>
                    <span className="hero-caret inline-block h-3.5 w-1.5 bg-[#60A5FA]" />
                  </div>
                  <div className="mt-3 space-y-2">
                    {activeDemo.metrics.map((line) => (
                      <div
                        key={line}
                        className="flex items-start gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-[11px] text-[#D1D5DB]"
                      >
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF4D29]" />
                        <span>{line}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-[#9CA3B5]">
                  <span>B.Tech AI, ML &amp; Deep Learning</span>
                  <a
                    href="#projects"
                    className="font-sans font-bold text-[#FF7352] hover:underline"
                  >
                    See full case study →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
