import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { gsap, SplitText, useGSAP } from '../lib/gsapHeroText';

interface GsapIntroOverlayProps {
  onComplete: () => void;
}

export function GsapIntroOverlay({ onComplete }: GsapIntroOverlayProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const completedRef = useRef(false);

  const finishIntro = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    document.body.style.overflow = '';
    onComplete();
  };

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  useGSAP(
    () => {
      const overlay = overlayRef.current;
      if (!overlay) return;

      const splitLine1 = new SplitText('.intro-line-1', { type: 'chars' });
      const splitLine2 = new SplitText('.intro-line-2', { type: 'chars' });

      // Ensure crisp baseline initial states
      gsap.set('.intro-wedge', {
        opacity: 0,
        rotateX: 180,
        scale: 0.35,
        transformPerspective: 600,
      });
      gsap.set(splitLine1.chars, {
        opacity: 0,
        y: (i: number) => (i % 2 === 0 ? 54 : -54),
        scale: 0.65,
        rotation: (i: number) => (i % 2 === 0 ? -12 : 12),
      });
      gsap.set(splitLine2.chars, {
        opacity: 0,
        y: (i: number) => (i % 2 === 0 ? -64 : 64),
        scale: 0.6,
        rotation: (i: number) => (i % 2 === 0 ? 14 : -14),
      });
      gsap.set('.intro-windmill', { scale: 0, rotation: -180, opacity: 0 });
      gsap.set('.intro-asterisk', { scale: 0, rotation: -90, opacity: 0 });
      gsap.set('.intro-bolt', { y: -96, scale: 0.4, opacity: 0, rotation: -14 });
      gsap.set('.intro-coil-path', { strokeDasharray: 280, strokeDashoffset: 280, opacity: 0 });

      const tl = gsap.timeline({
        onComplete: finishIntro,
      });

      // Beat 1 (0.00 -> 0.55): Inverted wedge flips upright & Line 1 ("Jinanshi.") bursts in
      tl.to('.intro-wedge', {
        opacity: 1,
        rotateX: 0,
        scale: 1,
        duration: 0.45,
        ease: 'back.out(1.8)',
      })
        .to(
          splitLine1.chars,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotation: 0,
            stagger: 0.045,
            duration: 0.55,
            ease: 'back.out(1.7)',
          },
          0.16
        )
        // Beat 2 (0.35 -> 1.35): 4-Petal Gradient Windmill + Coral Asterisk spin into place
        .to(
          '.intro-windmill',
          {
            scale: 1,
            rotation: 20,
            opacity: 1,
            duration: 0.68,
            ease: 'back.out(1.8)',
          },
          0.35
        )
        .to(
          '.intro-asterisk',
          {
            scale: 1,
            rotation: 180,
            opacity: 1,
            duration: 0.62,
            ease: 'elastic.out(1, 0.5)',
          },
          0.48
        )
        // Beat 3 (0.82 -> 2.05): Line 2 ("ships anything") drops + Neon Bolt strikes + Purple Coil draws
        .to(
          splitLine2.chars,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotation: 0,
            stagger: 0.04,
            duration: 0.56,
            ease: 'back.out(1.6)',
          },
          0.82
        )
        .to(
          '.intro-bolt',
          {
            y: 0,
            scale: 1,
            rotation: 0,
            opacity: 1,
            duration: 0.44,
            ease: 'power3.out',
          },
          1.12
        )
        .to(
          '.intro-coil-path',
          {
            opacity: 1,
            strokeDashoffset: 0,
            duration: 0.7,
            ease: 'power2.inOut',
          },
          1.22
        )
        // Secondary kinetic spin accent before curtain lift
        .to(
          '.intro-windmill',
          { rotation: 110, duration: 0.55, ease: 'power1.inOut' },
          1.75
        )
        .to(
          '.intro-asterisk',
          { rotation: 360, scale: 1.12, duration: 0.5, ease: 'power1.inOut' },
          1.75
        )
        // Beat 4 (2.50 -> 3.15): Curtain sweeps smoothly upward revealing the live portfolio Hero
        .to(
          overlay,
          {
            yPercent: -100,
            duration: 0.68,
            ease: 'power3.inOut',
          },
          2.5
        );

      return () => {
        splitLine1.revert();
        splitLine2.revert();
      };
    },
    { scope: overlayRef }
  );

  const handleSkip = () => {
    const overlay = overlayRef.current;
    if (!overlay) {
      finishIntro();
      return;
    }
    gsap.killTweensOf(overlay);
    gsap.to(overlay, {
      yPercent: -100,
      duration: 0.36,
      ease: 'power3.inOut',
      onComplete: finishIntro,
    });
  };

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-label="Portfolio kinetic introduction"
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#0E100F] px-5 py-6 text-[#FFFCE1] sm:px-10"
    >
      {/* Top chrome bar */}
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between">
        <div className="inline-flex items-center gap-2">
          <svg viewBox="0 0 32 32" className="h-5 w-5" aria-hidden="true">
            <path
              d="M16 2.5 19.5 12.5 29.5 16 19.5 19.5 16 29.5 12.5 19.5 2.5 16 12.5 12.5Z"
              fill="#FF4D29"
              stroke="#FFFCE1"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <circle cx="16" cy="16" r="2" fill="#FFFCE1" />
          </svg>
          <span className="font-display text-lg font-extrabold tracking-tight text-[#FFFCE1]">
            Jinanshi<span className="text-[#FF4D29]">.</span>
          </span>
        </div>

        <button
          type="button"
          onClick={handleSkip}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#FFFCE1]/25 bg-white/[0.06] px-4 py-1.5 font-mono text-xs font-bold text-[#FFFCE1] transition hover:border-[#FF4D29] hover:bg-white/[0.12]"
        >
          <span>Skip Intro</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Center Monumental GSAP-Style Typography & Animated Shapes */}
      <div className="mx-auto flex w-full max-w-5xl flex-col justify-center px-2 select-none">
        {/* Line 1: Wedge + "Jinanshi" + Windmill & Coral Asterisk Props */}
        <div className="relative flex flex-nowrap items-center gap-2 sm:gap-4">
          {/* Flipping geometric wedge glyph */}
          <svg
            aria-hidden="true"
            viewBox="0 0 48 48"
            className="intro-wedge h-9 w-9 shrink-0 text-[#FFFCE1] sm:h-16 sm:w-16"
          >
            <polygon points="8,10 40,10 24,42" fill="currentColor" />
            <circle cx="24" cy="20" r="4.5" fill="#0E100F" />
          </svg>

          <div className="relative inline-block">
            {/* 4-Petal Gradient Orange-Magenta Windmill perched above Line 1 */}
            <svg
              aria-hidden="true"
              viewBox="0 0 80 80"
              className="intro-windmill pointer-events-none absolute -top-7 left-[32%] h-10 w-10 sm:-top-12 sm:h-16 sm:w-16"
            >
              <defs>
                <linearGradient id="introWindmillGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FF8709" />
                  <stop offset="100%" stopColor="#F52271" />
                </linearGradient>
              </defs>
              <path
                d="M40 40 C26 10, 54 10, 40 40 C70 26, 70 54, 40 40 C54 70, 26 70, 40 40 C10 54, 10 26, 40 40 Z"
                fill="url(#introWindmillGrad)"
              />
            </svg>

            <span className="intro-line-1 font-display whitespace-nowrap text-[2.8rem] font-extrabold leading-none tracking-[-0.04em] text-[#FFFCE1] sm:text-[6.2rem] lg:text-[7.5rem]">
              Jinanshi
            </span>
          </div>

          {/* Inline Coral 8-Arm Asterisk Star */}
          <svg
            aria-hidden="true"
            viewBox="0 0 64 64"
            className="intro-asterisk ml-1 h-9 w-9 shrink-0 text-[#FF8A7A] sm:ml-2 sm:h-16 sm:w-16"
          >
            <g stroke="currentColor" strokeWidth="7" strokeLinecap="round">
              <line x1="32" y1="8" x2="32" y2="56" />
              <line x1="8" y1="32" x2="56" y2="32" />
              <line x1="15" y1="15" x2="49" y2="49" />
              <line x1="49" y1="15" x2="15" y2="49" />
            </g>
          </svg>
        </div>

        {/* Line 2: "builds sof[⚡]ware" (bolt replaces 't' cleanly, stays single line on mobile) */}
        <div className="relative mt-3 flex flex-nowrap items-center justify-end sm:mt-4 sm:pr-6">
          <div className="relative inline-flex flex-nowrap items-center whitespace-nowrap">
            <span className="intro-line-2 font-display text-[2.1rem] font-extrabold leading-none tracking-[-0.04em] text-[#FFFCE1] sm:text-[5.5rem] lg:text-[7rem]">
              builds sof
            </span>

            {/* Neon Green Lightning Bolt SVG replacing 't' */}
            <svg
              aria-hidden="true"
              viewBox="0 0 48 64"
              className="intro-bolt -mx-0.5 h-10 w-7 shrink-0 sm:-mx-1 sm:h-24 sm:w-16"
            >
              <polygon
                points="28,2 6,36 22,36 16,62 42,26 25,26"
                fill="#00E676"
              />
            </svg>

            <span className="intro-line-2 font-display text-[2.1rem] font-extrabold leading-none tracking-[-0.04em] text-[#FFFCE1] sm:text-[5.5rem] lg:text-[7rem]">
              ware
            </span>

            {/* Lavender-Purple 3D Squiggle Coil weaving beneath "ware" */}
            <svg
              aria-hidden="true"
              viewBox="0 0 110 90"
              className="pointer-events-none absolute -bottom-6 right-[10%] h-10 w-12 overflow-visible sm:-bottom-10 sm:right-[14%] sm:h-20 sm:w-24"
            >
              <path
                d="M 18 14 C 78 6, 86 34, 24 38 C -6 40, 12 64, 72 56 C 102 52, 88 80, 38 78"
                fill="none"
                stroke="#C084FC"
                strokeWidth="12"
                strokeLinecap="round"
                className="intro-coil-path"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Bottom Accent Hairline & Caption */}
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between font-mono text-[11px] text-[#9CA3B5]">
        <span>FULL-STACK · AI / ML · SYSTEMS</span>
        <span>LOADING PORTFOLIO...</span>
      </div>

      {/* Bottom Neon Gradient Edge trailing the curtain exit */}
      <div
        aria-hidden="true"
        className="lp-cta-gradient pointer-events-none absolute inset-x-0 bottom-0 h-1.5"
      />
    </div>
  );
}
