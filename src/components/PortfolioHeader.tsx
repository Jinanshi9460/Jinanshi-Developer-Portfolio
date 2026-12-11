import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Download, Menu, Moon, Search, Sun, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EXPERIENCES,
  PORTFOLIO_PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioData';
import {
  gsap,
  scrollToPortfolioSection,
  ScrollTrigger,
  useGSAP,
} from '../lib/gsapHeroText';

interface PortfolioHeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenContact: () => void;
}

const NAV_LINKS = [
  { href: '#about', id: 'about', label: 'About' },
  { href: '#projects', id: 'projects', label: 'Projects' },
  { href: '#skills', id: 'skills', label: 'Skills' },
  { href: '#capabilities', id: 'capabilities', label: 'Focus' },
  { href: '#experience', id: 'experience', label: 'Experience' },
  { href: '#credentials', id: 'credentials', label: 'Credentials' },
  { href: '#faq', id: 'faq', label: 'FAQ' },
];

type NavKey =
  | 'about'
  | 'projects'
  | 'skills'
  | 'capabilities'
  | 'experience'
  | 'credentials'
  | 'faq'
  | 'search'
  | 'theme'
  | 'resume'
  | 'cta';

const NAV_KEYS: NavKey[] = [
  'about',
  'projects',
  'skills',
  'capabilities',
  'experience',
  'credentials',
  'faq',
  'search',
  'theme',
  'resume',
  'cta',
];

export function PortfolioHeader({ theme, onToggleTheme, onOpenContact }: PortfolioHeaderProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const bannerRef = useRef<HTMLDivElement | null>(null);
  const topBackdropRef = useRef<HTMLDivElement | null>(null);
  const logoRef = useRef<HTMLAnchorElement | null>(null);
  const logoSlotTopRef = useRef<HTMLDivElement | null>(null);
  const dockFrameRef = useRef<HTMLDivElement | null>(null);

  const [showBanner, setShowBanner] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('hero');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const st = ScrollTrigger.create({
      start: 36,
      end: 'max',
      onEnter: () => setScrolled(true),
      onLeaveBack: () => setScrolled(false),
    });

    const sectionIds = ['hero', ...NAV_LINKS.map((l) => l.id)];
    const sectionTriggers = sectionIds
      .map((id) => {
        const el = document.getElementById(id);
        if (!el) return null;
        return ScrollTrigger.create({
          trigger: el,
          start: 'top 48%',
          end: 'bottom 48%',
          onEnter: () => setActiveId(id),
          onEnterBack: () => setActiveId(id),
        });
      })
      .filter((t): t is ScrollTrigger => Boolean(t));

    return () => {
      window.removeEventListener('scroll', onScroll);
      st.kill();
      sectionTriggers.forEach((t) => t.kill());
    };
  }, []);

  // 1. Constant GSAP animation on the top-left Jinanshi brand mark
  useGSAP(
    () => {
      const spark = '[data-logo="spark"]';
      const ripple = '[data-logo="ripple"]';
      const dot = '[data-logo="dot"]';
      const swash = '[data-logo="swash"]';
      const wordmarks = containerRef.current?.querySelectorAll<HTMLElement>(
        '[data-logo="wordmark"]'
      );

      // Sketchbook spark rotates and pulses like a hand-drawn accent.
      gsap
        .timeline({ repeat: -1, repeatDelay: 0.4 })
        .to(spark, {
          rotation: 45,
          scale: 0.88,
          duration: 0.55,
          ease: 'sine.inOut',
        })
        .to(spark, {
          rotation: 0,
          scale: 1,
          duration: 0.22,
          ease: 'back.out(1.7)',
        });
      gsap
        .timeline({ repeat: -1, repeatDelay: 0.4 })
        .fromTo(
          ripple,
          { scale: 0.5, opacity: 0.85, transformOrigin: 'center center' },
          { scale: 2.3, opacity: 0, duration: 0.65, ease: 'power2.out' }
        );

      // Brand period SVG dot bounce & hue cycle
      gsap
        .timeline({ repeat: -1 })
        .to(dot, { y: -4, scale: 1.25, fill: '#D50050', duration: 0.35, ease: 'power2.out' })
        .to(dot, { y: 0, scale: 1, fill: '#9108FF', duration: 0.4, ease: 'bounce.out' })
        .to(dot, { fill: '#FF4D29', duration: 0.6 });

      // Subtle continuous SVG underline shimmer under the wordmark.
      gsap.set(swash, { strokeDasharray: 96, strokeDashoffset: 96 });
      gsap
        .timeline({ repeat: -1, repeatDelay: 0.8 })
        .to(swash, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut' })
        .to(swash, { strokeDashoffset: -96, duration: 0.85, ease: 'power2.in', delay: 0.9 });

      if (wordmarks?.length) {
        const prefersReducedMotion = window.matchMedia(
          '(prefers-reduced-motion: reduce)'
        ).matches;
        gsap.set(wordmarks, { transformOrigin: 'center center' });
        const morph = gsap.timeline({ repeat: -1, repeatDelay: 0.5 });
        const showTerm = (term: string, rotation: number) => {
          morph
            .to(wordmarks, {
              duration: prefersReducedMotion ? 0.18 : 0.42,
              scrambleText: {
                text: term,
                chars: 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.+#',
                speed: 0.55,
              },
              scaleX: prefersReducedMotion ? 1 : 0.9,
              scaleY: prefersReducedMotion ? 1 : 0.94,
              rotation: prefersReducedMotion ? 0 : rotation,
              ease: prefersReducedMotion ? 'none' : 'power2.inOut',
            })
            .to({}, { duration: prefersReducedMotion ? 1.4 : 0.95 });
        };

        showTerm('Curious', -2);
        showTerm('Tinkerer', 2);
        showTerm('Solver', -2);
        showTerm('Builder', 2);
        morph
          .to(wordmarks, {
            duration: 0.48,
            scrambleText: {
              text: 'Jinanshi',
              chars: 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.+#',
              speed: 0.55,
            },
            scaleX: 1,
            scaleY: 1,
            rotation: 0,
            ease: 'back.out(1.5)',
          })
          .to({}, { duration: 2.4 });
      }
    },
    { scope: containerRef }
  );

  // 2. Single-DOM 2-Phase Scroll-Scrubbed Navbar Morph (Desktop md+)
  //    - Same exact interactive elements move horizontally (scroll 0 -> 135px) into
  //      a vertical stack at the top-right corner, then glide cleanly straight down
  //      to right-side mid (scroll 135px -> 260px).
  //    - Meanwhile "Jinanshi." moves cleanly to the extreme top-left edge (left: 12px, top: 12px)
  //      so it never overlaps centered portfolio cards.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        const container = containerRef.current;
        const dockFrame = dockFrameRef.current;
        const backdrop = topBackdropRef.current;
        const logo = logoRef.current;
        const logoTopSlot = logoSlotTopRef.current;
        if (!container || !dockFrame || !backdrop || !logo || !logoTopSlot) return;

        const computeGeo = () => {
          // Reset GSAP transforms on dockFrame to CSS baseline (top-1/2 -translate-y-1/2)
          // before measuring dockSlot positions so ScrollTrigger.refresh() never compounds y shifts.
          gsap.set(dockFrame, { y: 0, scale: 1 });
          const dockRect = dockFrame.getBoundingClientRect();
          const cornerDockTop = 14;
          const cornerShiftY = cornerDockTop - dockRect.top;

          const itemCoords = NAV_KEYS.map((key) => {
            const topSlot = container.querySelector<HTMLElement>(`[data-slot-top="${key}"]`);
            const dockSlot = container.querySelector<HTMLElement>(`[data-slot-dock="${key}"]`);
            const realEl = container.querySelector<HTMLElement>(`[data-nav-real="${key}"]`);
            if (!topSlot || !dockSlot || !realEl) return null;

            const t = topSlot.getBoundingClientRect();
            const d = dockSlot.getBoundingClientRect();
            return {
              key,
              realEl,
              topX: t.left,
              topY: t.top,
              cornerX: d.left,
              cornerY: d.top + cornerShiftY,
              midX: d.left,
              midY: d.top,
              widthTop: t.width,
              widthDock: d.width,
            };
          }).filter((item): item is NonNullable<typeof item> => Boolean(item));

          const lTop = logoTopSlot.getBoundingClientRect();
          return {
            dockRect,
            cornerShiftY,
            itemCoords,
            logoStartX: lTop.left,
            logoStartY: lTop.top,
          };
        };

        let geo = computeGeo();

        const applyBasePositions = () => {
          geo = computeGeo();
          gsap.set(logo, { x: geo.logoStartX, y: geo.logoStartY });
          geo.itemCoords.forEach((item) => {
            gsap.set(item.realEl, {
              x: item.topX,
              y: item.topY,
              width: item.widthTop,
            });
          });
          gsap.set(dockFrame, {
            y: geo.cornerShiftY,
            opacity: 0,
            scale: 0.92,
          });
        };

        applyBasePositions();

        const tl = gsap.timeline({
          scrollTrigger: {
            start: 0,
            end: 260,
            scrub: 0.35,
            invalidateOnRefresh: true,
            onRefreshInit: () => {
              applyBasePositions();
            },
          },
        });

        // Promo banner slides smoothly up off-screen at start of scroll
        if (bannerRef.current) {
          tl.to(
            bannerRef.current,
            {
              yPercent: -100,
              opacity: 0,
              duration: 0.16,
              ease: 'none',
            },
            0
          );
        }

        // Top backdrop fades cleanly as items leave horizontal bar
        tl.to(
          backdrop,
          {
            y: () => (bannerRef.current ? -36 : 0),
            opacity: 0,
            duration: 0.42,
            ease: 'power2.out',
          },
          0
        );

        // Brand name "Jinanshi." moves cleanly to extreme top-left edge (x: 12, y: 12)
        // so it clears centered max-w-5xl cards completely
        tl.to(
          logo,
          {
            x: 12,
            y: 12,
            scale: 0.88,
            transformOrigin: 'top left',
            duration: 0.46,
            ease: 'power2.out',
          },
          0
        );

        // Phase 1 (0 -> 0.50): Exact navbar items move from top bar -> vertical stack at TOP-RIGHT CORNER
        geo.itemCoords.forEach((item, idx) => {
          tl.to(
            item.realEl,
            {
              x: () => geo.itemCoords[idx]?.cornerX ?? item.cornerX,
              y: () => geo.itemCoords[idx]?.cornerY ?? item.cornerY,
              width: () => geo.itemCoords[idx]?.widthDock ?? item.widthDock,
              duration: 0.48,
              ease: 'power2.inOut',
            },
            idx * 0.012
          );
        });

        // Vertical dock frame materializes right around the stacked items at the top-right corner
        tl.to(
          dockFrame,
          {
            opacity: 1,
            scale: 1,
            duration: 0.24,
            ease: 'power2.out',
          },
          0.32
        );

        // Phase 2 (0.52 -> 1.00): Dock frame + ALL exact navbar components glide down to RIGHT-SIDE MID
        tl.to(
          dockFrame,
          {
            y: 0,
            duration: 0.48,
            ease: 'power2.out',
          },
          0.52
        );

        geo.itemCoords.forEach((item, idx) => {
          tl.to(
            item.realEl,
            {
              x: () => geo.itemCoords[idx]?.midX ?? item.midX,
              y: () => geo.itemCoords[idx]?.midY ?? item.midY,
              duration: 0.48,
              ease: 'power2.out',
            },
            0.52
          );
        });

        return () => {
          tl.kill();
        };
      });

      // Mobile (< 768px): smoothly collapse promo banner & morph header bar into a compact floating capsule
      mm.add('(max-width: 767px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            start: 0,
            end: 140,
            scrub: 0.35,
            invalidateOnRefresh: true,
          },
        });

        if (bannerRef.current) {
          tl.to(
            bannerRef.current,
            {
              height: 0,
              paddingTop: 0,
              paddingBottom: 0,
              opacity: 0,
              duration: 0.55,
              ease: 'power2.out',
            },
            0
          );
        }

        return () => {
          tl.kill();
        };
      });
    },
    { dependencies: [showBanner], scope: containerRef }
  );

  const handleAnchorNavigate = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    setSearchOpen(false);
    scrollToPortfolioSection(href);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const searchItems = [
    ...PROJECTS.map((p) => ({
      title: p.title,
      subtitle: `${p.category} · ${p.subtitle}`,
      href: '#projects',
    })),
    ...EXPERIENCES.map((e) => ({
      title: e.company,
      subtitle: `${e.role} (${e.period})`,
      href: '#experience',
    })),
    ...SKILL_GROUPS.map((s) => ({
      title: s.title,
      subtitle: s.items.join(', '),
      href: '#skills',
    })),
    ...CERTIFICATIONS.map((c) => ({
      title: c.title,
      subtitle: c.issuer,
      href: '#credentials',
    })),
  ];

  const q = query.trim().toLowerCase();
  const filteredResults = q
    ? searchItems.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q)
      )
    : searchItems.slice(0, 6);

  return (
    <div ref={containerRef}>
      {/* Fixed Top Backdrop + Availability Strip */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-40">
        {showBanner && (
          <div
            ref={bannerRef}
            className="lp-cta-gradient pointer-events-auto relative flex items-center justify-center gap-3 overflow-hidden px-10 py-2 text-center text-xs font-medium text-white sm:text-[13px]"
          >
            <span className="hidden rounded-full bg-black/30 px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase sm:inline-block">
              Available
            </span>
            <span>
              {PORTFOLIO_PROFILE.fullTitle} · Open for SWE &amp; Full-Stack Roles
            </span>
            <a
              href={PORTFOLIO_PROFILE.resumePath}
              download="Jinanshi_Resume_SWE_FullStack.pdf"
              className="inline-flex items-center gap-1 font-bold underline decoration-white/70 underline-offset-4 hover:decoration-white"
            >
              Resume <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setShowBanner(false)}
              aria-label="Dismiss announcement"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-white/80 transition hover:bg-black/20 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {/* Top Header Reference Container (hosts invisible desktop top ghost slots + mobile bar) */}
        <header
          className={`relative transition-all duration-300 ${
            scrolled
              ? 'mx-3 mt-2 overflow-hidden rounded-2xl border-2 border-[var(--ink-border)] bg-[var(--bg-canvas)]/95 shadow-[3px_3px_0_var(--ink-border)] backdrop-blur-lg md:mx-0 md:mt-0 md:overflow-visible md:rounded-none md:border-0 md:bg-transparent md:shadow-none md:backdrop-blur-none'
              : ''
          }`}
        >
          <div
            ref={topBackdropRef}
            className={`pointer-events-none absolute inset-0 ${
              scrolled
                ? 'md:border-b md:border-[var(--border-subtle)] md:bg-[var(--bg-canvas)]/90 md:backdrop-blur-lg'
                : 'border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/90 backdrop-blur-lg'
            }`}
          >
            <div
              aria-hidden="true"
              data-scroll="progress-bar"
              className="absolute inset-x-0 bottom-0 h-[2.5px] origin-left scale-x-0 bg-gradient-to-r from-[#FF4D29] via-[#D50050] to-[#9108FF]"
            />
          </div>

          <div
            className={`relative mx-auto flex max-w-6xl items-center justify-between px-4 transition-[height] duration-300 sm:px-6 lg:px-8 ${
              scrolled ? 'h-14 md:h-16' : 'h-16'
            }`}
          >
            {/* Mobile Animated Brand Name (< 768px) + Desktop Ghost Slot Top */}
            <div className="flex items-center">
              <div
                ref={logoSlotTopRef}
                aria-hidden="true"
                className="pointer-events-none hidden h-10 w-[134px] opacity-0 md:block"
              />
              <a
                href="#hero"
                onClick={(e) => handleAnchorNavigate(e, '#hero')}
                aria-label="Jinanshi home"
                className="pointer-events-auto group inline-flex items-center gap-1.5 md:hidden"
              >
                <svg viewBox="0 0 32 32" className="h-6 w-6 shrink-0 overflow-visible" aria-hidden="true">
                  <circle
                    data-logo="ripple"
                    cx="26"
                    cy="7"
                    r="3.2"
                    fill="none"
                    stroke="#FF4D29"
                    strokeWidth="1.8"
                  />
                  <g data-logo="spark" style={{ transformOrigin: '16px 16px' }}>
                    <path
                      d="M16 2.5 19.5 12.5 29.5 16 19.5 19.5 16 29.5 12.5 19.5 2.5 16 12.5 12.5Z"
                      fill="#FF4D29"
                      stroke="#0A0D16"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                    <circle cx="16" cy="16" r="2" fill="#FAF6F0" />
                  </g>
                  <circle cx="26" cy="7" r="2" fill="#9108FF" />
                </svg>
                <div className="relative flex w-[92px] items-center justify-center">
                  <span
                    data-logo="wordmark"
                    aria-hidden="true"
                    className="font-display text-[20px] font-extrabold leading-none tracking-tight text-[var(--text-primary)]"
                  >
                    Jinanshi
                  </span>
                  <svg viewBox="0 0 12 22" className="ml-0.5 h-5 w-2.5 overflow-visible" aria-hidden="true">
                    <circle data-logo="dot" cx="5" cy="17" r="3" fill="#FF4D29" />
                  </svg>
                  <svg
                    viewBox="0 0 92 8"
                    className="pointer-events-none absolute -bottom-1.5 left-0 h-2 w-full overflow-visible"
                    aria-hidden="true"
                  >
                    <path
                      data-logo="swash"
                      d="M 2 5 Q 46 1, 88 4"
                      fill="none"
                      stroke="#FF4D29"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </a>
            </div>

            {/* Desktop Ghost Slots Top for Links (invisible layout anchors) */}
            <div aria-hidden="true" className="pointer-events-none hidden items-center gap-3 md:flex">
              {NAV_LINKS.map((link) => (
                <span
                  key={link.id}
                  data-slot-top={link.id}
                  className="inline-flex h-7 items-center justify-center rounded-lg px-2.5 text-[12px] font-bold opacity-0"
                >
                  {link.label}
                </span>
              ))}
            </div>

            {/* Desktop Ghost Slots Top for Tools + Mobile Right Controls */}
            <div className="flex items-center gap-2">
              <div aria-hidden="true" className="pointer-events-none hidden items-center gap-1.5 md:flex">
                <span data-slot-top="search" className="inline-flex h-8 w-8 rounded-lg opacity-0" />
                <span data-slot-top="theme" className="inline-flex h-8 w-8 rounded-lg opacity-0" />
                <span data-slot-top="resume" className="inline-flex h-8 w-8 rounded-lg opacity-0" />
                <span
                  data-slot-top="cta"
                  className="inline-flex h-8 w-[88px] rounded-lg px-3 opacity-0"
                />
              </div>

              {/* Interactive Mobile Utility Buttons (< 768px only) */}
              <div className="pointer-events-auto flex items-center gap-1.5 md:hidden">
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  aria-label="Search portfolio"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-secondary)]"
                >
                  <Search className="h-[18px] w-[18px]" />
                </button>
                <button
                  type="button"
                  onClick={onToggleTheme}
                  aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-secondary)]"
                >
                  {theme === 'light' ? (
                    <Moon className="h-[18px] w-[18px]" />
                  ) : (
                    <Sun className="h-[18px] w-[18px]" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setMobileOpen((o) => !o)}
                  aria-label="Toggle menu"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
                >
                  {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile dropdown (< 768px only) */}
          {mobileOpen && (
            <div className="pointer-events-auto border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-4 md:hidden">
              <div className="flex flex-col gap-3">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleAnchorNavigate(e, link.href)}
                    className="text-sm font-semibold text-[var(--text-primary)]"
                  >
                    {link.label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenContact();
                  }}
                  className="lp-cta-gradient mt-1 rounded-xl px-4 py-2.5 text-center text-sm font-bold text-white"
                >
                  Let&apos;s Talk
                </button>
              </div>
            </div>
          )}
        </header>
      </div>

      {/* Desktop Right-Side Dock Frame + Ghost Target Slots (receives exact top items via scroll) */}
      <div
        ref={dockFrameRef}
        aria-hidden="true"
        className="pointer-events-none fixed right-3 top-1/2 z-40 hidden w-[122px] -translate-y-1/2 flex-col items-stretch overflow-hidden rounded-2xl border-2 border-[var(--ink-border)] bg-[var(--bg-surface)]/95 p-2.5 shadow-[4px_4px_0_var(--ink-border)] backdrop-blur-lg md:flex"
      >
        {/* Vertical gradient scroll progress track on left border */}
        <div className="absolute bottom-2 left-1 top-2 w-[3px] overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
          <div
            data-scroll="dock-progress"
            className="h-full w-full origin-top scale-y-0 rounded-full bg-gradient-to-b from-[#FF4D29] via-[#D50050] to-[#9108FF]"
          />
        </div>

        {/* Vertical Dock Ghost Slots */}
        <div className="flex flex-col gap-1 pl-1.5 opacity-0">
          {NAV_LINKS.map((link) => (
            <span
              key={link.id}
              data-slot-dock={link.id}
              className="h-7 w-full rounded-lg px-2 text-[12px]"
            />
          ))}
        </div>

        <div className="my-2 h-px bg-[var(--border-subtle)]" />

        <div className="flex items-center justify-between gap-1 pl-1 opacity-0">
          <span data-slot-dock="search" className="h-7 w-7 rounded-lg" />
          <span data-slot-dock="theme" className="h-7 w-7 rounded-lg" />
          <span data-slot-dock="resume" className="h-7 w-7 rounded-lg" />
        </div>

        <div className="mt-2 pl-1 opacity-0">
          <span data-slot-dock="cta" className="block h-8 w-full rounded-lg" />
        </div>
      </div>

      {/* ================================================================= */}
      {/* SINGLE REAL DESKTOP NAVBAR ELEMENTS (md+)                          */}
      {/* Same DOM nodes smoothly travel: top -> top-right corner -> mid!    */}
      {/* ================================================================= */}
      <div className="pointer-events-none fixed inset-0 z-50 hidden md:block">
        {/* Top-Left Jinanshi Brand Name with Constant GSAP Animation */}
        <a
          ref={logoRef}
          href="#hero"
          onClick={(e) => handleAnchorNavigate(e, '#hero')}
          aria-label="Jinanshi home"
          className={`pointer-events-auto fixed left-0 top-0 inline-flex h-10 items-center gap-2 rounded-full transition-[background-color,border-color,box-shadow,padding] duration-300 ${
            scrolled
              ? 'border-2 border-[var(--ink-border)] bg-[var(--bg-canvas)]/95 px-3 py-1 shadow-[3px_3px_0_var(--ink-border)] backdrop-blur-md'
              : 'px-1 py-1'
          }`}
        >
          {/* Animated portfolio spark with a color-matched ripple */}
          <svg viewBox="0 0 32 32" className="h-6 w-6 shrink-0 overflow-visible" aria-hidden="true">
            <circle
              data-logo="ripple"
              cx="26"
              cy="7"
              r="3.2"
              fill="none"
              stroke="#FF4D29"
              strokeWidth="1.8"
            />
            <g data-logo="spark" style={{ transformOrigin: '16px 16px' }}>
              <path
                d="M16 2.5 19.5 12.5 29.5 16 19.5 19.5 16 29.5 12.5 19.5 2.5 16 12.5 12.5Z"
                fill="#FF4D29"
                stroke="#0A0D16"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <circle cx="16" cy="16" r="2" fill="#FAF6F0" />
            </g>
            <circle cx="26" cy="7" r="2" fill="#9108FF" />
          </svg>

          {/* Animated SVG Wordmark Dot + Shimmer Brush */}
          <div className="relative flex w-[92px] items-center justify-center">
            <span
              data-logo="wordmark"
              aria-hidden="true"
              className="font-display text-[21px] font-extrabold leading-none tracking-tight text-[var(--text-primary)]"
            >
              Jinanshi
            </span>
            <svg viewBox="0 0 12 22" className="ml-0.5 h-5 w-2.5 overflow-visible" aria-hidden="true">
              <circle data-logo="dot" cx="5" cy="17" r="3" fill="#FF4D29" />
            </svg>
            <svg
              viewBox="0 0 92 8"
              className="pointer-events-none absolute -bottom-1.5 left-0 h-2 w-full overflow-visible"
              aria-hidden="true"
            >
              <path
                data-logo="swash"
                d="M 2 5 Q 46 1, 88 4"
                fill="none"
                stroke="#FF4D29"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </a>

        {/* Single Real Interactive Section Links */}
        {NAV_LINKS.map((link) => {
          const isActive = activeId === link.id;
          return (
            <a
              key={link.id}
              data-nav-real={link.id}
              href={link.href}
              onClick={(e) => handleAnchorNavigate(e, link.href)}
              className={`pointer-events-auto fixed left-0 top-0 inline-flex h-7 items-center justify-center rounded-lg px-2 text-[12px] font-bold transition-colors ${
                scrolled
                  ? isActive
                    ? 'bg-[#0A0D16] text-white shadow-2xs dark:bg-[#FF4D29]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-raised)] hover:text-[var(--text-primary)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {link.label}
            </a>
          );
        })}

        {/* Single Real Interactive Utility Buttons */}
        <button
          type="button"
          data-nav-real="search"
          onClick={() => setSearchOpen(true)}
          aria-label="Search portfolio"
          title="Quick jump (Ctrl+K)"
          className="pointer-events-auto fixed left-0 top-0 flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-surface-raised)] hover:text-[var(--text-primary)]"
        >
          <Search className="h-[16px] w-[16px]" />
        </button>

        <button
          type="button"
          data-nav-real="theme"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          title="Toggle theme"
          className="pointer-events-auto fixed left-0 top-0 flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-surface-raised)] hover:text-[var(--text-primary)]"
        >
          {theme === 'light' ? (
            <Moon className="h-[16px] w-[16px]" />
          ) : (
            <Sun className="h-[16px] w-[16px]" />
          )}
        </button>

        <a
          href={PORTFOLIO_PROFILE.resumePath}
          data-nav-real="resume"
          download="Jinanshi_Resume_SWE_FullStack.pdf"
          aria-label="Download Resume PDF"
          title="Download Resume"
          className="pointer-events-auto fixed left-0 top-0 flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-surface-raised)] hover:text-[var(--text-primary)]"
        >
          <Download className="h-[16px] w-[16px]" />
        </a>

        <button
          type="button"
          data-nav-real="cta"
          onClick={onOpenContact}
          className="lp-cta-gradient pointer-events-auto fixed left-0 top-0 inline-flex h-8 items-center justify-center rounded-lg px-2.5 text-[11.5px] font-bold text-white shadow-xs transition active:scale-[0.98]"
        >
          Let&apos;s Talk
        </button>
      </div>

      {/* Quick Jump Search Dialog */}
      {searchOpen && (
        <div
          onClick={() => setSearchOpen(false)}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 px-4 pt-24 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="lp-card w-full max-w-lg overflow-hidden rounded-2xl"
          >
            <div className="flex items-center gap-2.5 border-b border-[var(--border-subtle)] px-4 py-3">
              <Search className="h-4 w-4 text-[var(--text-muted)]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, stack, internships, certifications..."
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="rounded border border-[var(--border-subtle)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]"
              >
                ESC
              </button>
            </div>
            <div className="max-h-72 overflow-y-auto p-2">
              {filteredResults.length === 0 ? (
                <div className="px-3 py-6 text-center text-xs text-[var(--text-muted)]">
                  No matches found. Try &quot;C++&quot;, &quot;LOBBy&quot;, or &quot;React&quot;.
                </div>
              ) : (
                filteredResults.map((item) => (
                  <a
                    key={`${item.title}-${item.subtitle}`}
                    href={item.href}
                    onClick={(e) => handleAnchorNavigate(e, item.href)}
                    className="flex items-center justify-between rounded-xl px-3 py-2.5 transition hover:bg-[var(--bg-surface-raised)]"
                  >
                    <div>
                      <div className="text-sm font-bold text-[var(--text-primary)]">
                        {item.title}
                      </div>
                      <div className="text-xs text-[var(--text-secondary)]">
                        {item.subtitle}
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[var(--text-muted)]" />
                  </a>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
