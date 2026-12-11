import type { RefObject } from 'react';
import {
  gsap,
  ScrollSmoother,
  ScrollTrigger,
  useGSAP,
} from '../lib/gsapHeroText';

/**
 * Orchestrates responsive ScrollSmoother (desktop) + full section-by-section
 * scrubbed ScrollTrigger choreography across Desktop, Tablet, and Mobile.
 */
export function usePortfolioScrollChoreography(
  scopeRef: RefObject<HTMLDivElement | null>,
  ready: boolean
) {
  useGSAP(
    () => {
      if (!ready) return;

      ScrollTrigger.config({ ignoreMobileResize: true });
      const mm = gsap.matchMedia();
      const isDesktop = () => window.innerWidth >= 1024;
      const touchScrub = isDesktop() ? 0.75 : 0.25;

      // 1. Desktop (>= 1024px): ScrollSmoother inertia + wide multi-column SVG paths
      mm.add('(min-width: 1024px)', () => {
        const smoother = ScrollSmoother.create({
          wrapper: '#smooth-wrapper',
          content: '#smooth-content',
          smooth: 1.05,
          effects: true,
          smoothTouch: 0,
        });

        // Connected Workflow horizontal SVG dashed loops + moving pointer cursor (lg+)
        const wfLoop1 = document.querySelector<SVGPathElement>('#workflow-loop-1');
        if (wfLoop1) {
          const len = wfLoop1.getTotalLength();
          gsap.set(wfLoop1, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(wfLoop1, {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: '[data-scroll="workflow-canvas"]',
              start: 'top 82%',
              end: 'bottom 52%',
              scrub: 0.85,
            },
          });

          gsap.to('#workflow-motion-cursor', {
            opacity: 1,
            motionPath: {
              path: '#workflow-loop-1',
              align: '#workflow-loop-1',
              alignOrigin: [0.35, 0.2],
              autoRotate: false,
            },
            ease: 'none',
            scrollTrigger: {
              trigger: '[data-scroll="workflow-canvas"]',
              start: 'top 80%',
              end: 'bottom 50%',
              scrub: 0.9,
            },
          });
        }

        const wfLoop2 = document.querySelector<SVGPathElement>('#workflow-loop-2');
        if (wfLoop2) {
          const len2 = wfLoop2.getTotalLength();
          gsap.set(wfLoop2, { strokeDasharray: len2, strokeDashoffset: len2 });
          gsap.to(wfLoop2, {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: '[data-scroll="workflow-canvas"]',
              start: 'top 74%',
              end: 'bottom 44%',
              scrub: 0.85,
            },
          });
        }

        // Technical Arsenal desktop spokes & mirrored left/right card convergence (lg+)
        gsap.from('[data-scroll="skills-spoke"]', {
          opacity: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-scroll="skills-grid"]',
            start: 'top 85%',
            end: 'top 45%',
            scrub: 0.75,
          },
        });
        gsap.from('[data-skill-side="left"]', {
          x: -38,
          y: 22,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-scroll="skills-grid"]',
            start: 'top 92%',
            end: 'top 40%',
            scrub: 0.75,
          },
        });
        gsap.from('[data-skill-side="right"]', {
          x: 38,
          y: 22,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-scroll="skills-grid"]',
            start: 'top 92%',
            end: 'top 40%',
            scrub: 0.75,
          },
        });

        // Curved S-Wave Arch + Hubs (lg+)
        const archPath = document.querySelector<SVGPathElement>('[data-scroll="arch-path"]');
        if (archPath) {
          gsap.fromTo(
            archPath,
            { clipPath: 'inset(0 100% 0 0)' },
            {
              clipPath: 'inset(0 0% 0 0)',
              ease: 'none',
              scrollTrigger: {
                trigger: '[data-scroll="arch-section"]',
                start: 'top 82%',
                end: 'top 38%',
                scrub: 0.85,
              },
            }
          );
        }

        gsap.from('[data-scroll="arch-hub"]', {
          scale: 0.65,
          rotation: -100,
          stagger: 0.1,
          duration: 0.5,
          ease: 'back.out(1.6)',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '[data-scroll="arch-section"]',
            start: 'top 94%',
            once: true,
          },
        });

        // Bridge 2 Desktop: Full rail runner alongside #projects
        const windmillBridge = document.querySelector<HTMLElement>('[data-bridge="windmill"]');
        const windmillRunner = document.querySelector<HTMLElement>('[data-bridge-el="windmill-runner"]');
        if (windmillBridge && windmillRunner) {
          gsap.to(windmillRunner, {
            y: () => Math.max(0, windmillBridge.clientHeight - 96),
            ease: 'none',
            scrollTrigger: {
              trigger: '#projects',
              start: 'top 65%',
              end: 'bottom 55%',
              scrub: 0.75,
              invalidateOnRefresh: true,
            },
          });
          gsap.fromTo(
            '[data-bridge-el="windmill-svg"]',
            { rotation: 0 },
            {
              rotation: 720,
              ease: 'none',
              scrollTrigger: {
                trigger: '#projects',
                start: 'top 65%',
                end: 'bottom 55%',
                scrub: 0.75,
              },
            }
          );
        }

        return () => {
          smoother.kill();
        };
      });

      // 2. Tablet & Mobile (< 1024px): Responsive vertical card choreography (zero overflow)
      mm.add('(max-width: 1023px)', () => {
        gsap.utils.toArray<HTMLElement>('[data-skill-side]').forEach((card, i) => {
          gsap.fromTo(
            card,
            {
              y: 34,
              scale: 0.93,
              rotation: i % 2 === 0 ? -2 : 2,
              opacity: 0.25,
            },
            {
              y: 0,
              scale: 1,
              rotation: 0,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 94%',
                end: 'top 58%',
                scrub: 0.25,
              },
            }
          );
        });

        // Mobile & Tablet #projects compact Windmill scrub rotation
        gsap.fromTo(
          '[data-bridge-el="windmill-mobile-svg"]',
          { rotation: 0 },
          {
            rotation: 540,
            ease: 'none',
            scrollTrigger: {
              trigger: '#projects',
              start: 'top 85%',
              end: 'bottom 20%',
              scrub: 0.25,
            },
          }
        );

        // Compact mobile section fade polish
        gsap.utils.toArray<HTMLElement>('[data-scroll="mobile-fade"]').forEach((section) => {
          gsap.fromTo(
            section,
            { y: 24, opacity: 0.15 },
            {
              y: 0,
              opacity: 1,
              duration: 0.5,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: section,
                start: 'top 92%',
                once: true,
              },
            }
          );
        });
      });

      // 3. Shared Universal Choreography across Desktop + Tablet + Mobile
      gsap.fromTo(
        '[data-scroll="progress-bar"]',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '#smooth-content',
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        '[data-scroll="dock-progress"]',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '#smooth-content',
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
          },
        }
      );

      // Hero framed gradient showcase expansion on scroll
      gsap.fromTo(
        '[data-scroll="hero-showcase"]',
        { scale: 0.93, y: 24 },
        {
          scale: 1,
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-scroll="hero-showcase"]',
            start: 'top 95%',
            end: 'top 42%',
            scrub: touchScrub,
          },
        }
      );

      // About Section: sticky notes animate per note on mobile or grid on desktop
      if (isDesktop()) {
        gsap.from('[data-scroll="sticky-note"]', {
          y: (i: number) => [42, 24, 52][i % 3],
          rotation: (i: number) => [-5, 4, -4][i % 3],
          ease: 'power2.out',
          stagger: 0.08,
          scrollTrigger: {
            trigger: '[data-scroll="sticky-grid"]',
            start: 'top 90%',
            end: 'top 44%',
            scrub: 0.8,
          },
        });
      } else {
        gsap.utils.toArray<HTMLElement>('[data-scroll="sticky-note"]').forEach((note, i) => {
          gsap.fromTo(
            note,
            { y: 32, scale: 0.94, rotation: i % 2 === 0 ? -3.5 : 3.5 },
            {
              y: 0,
              scale: 1,
              rotation: 0,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: note,
                start: 'top 94%',
                end: 'top 58%',
                scrub: 0.25,
              },
            }
          );
        });
      }

      // About Ruled Notebook + Polaroid slight tilt response
      gsap.fromTo(
        '[data-scroll="notebook-card"]',
        { scale: 0.94, y: 34 },
        {
          scale: 1,
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-scroll="notebook-card"]',
            start: 'top 94%',
            end: 'top 46%',
            scrub: touchScrub,
          },
        }
      );
      gsap.fromTo(
        '[data-scroll="notebook-polaroid"]',
        { rotation: 6, y: 16 },
        {
          rotation: 2,
          y: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-scroll="notebook-card"]',
            start: 'top 88%',
            end: 'bottom 35%',
            scrub: touchScrub,
          },
        }
      );

      // Connected Workflow cards + metric rings
      if (isDesktop()) {
        gsap.from('[data-scroll="workflow-card"]', {
          y: 44,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '[data-scroll="workflow-canvas"]',
            start: 'top 88%',
            end: 'top 42%',
            scrub: 0.8,
          },
        });
      } else {
        gsap.utils.toArray<HTMLElement>('[data-scroll="workflow-card"]').forEach((card) => {
          gsap.fromTo(
            card,
            { y: 32, scale: 0.94, opacity: 0.25 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 94%',
                end: 'top 58%',
                scrub: 0.25,
              },
            }
          );
        });
      }

      gsap.from('[data-scroll="workflow-ring"]', {
        scale: 0.78,
        rotation: -28,
        stagger: 0.1,
        duration: 0.45,
        ease: 'back.out(1.6)',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '[data-scroll="workflow-rings"]',
          start: 'top 94%',
          once: true,
        },
      });

      // Flare Showcase: 360deg scrubbed spinning coral sparkle + frame settle
      gsap.to('[data-scroll="flare-sparkle"]', {
        rotation: 360,
        ease: 'none',
        scrollTrigger: {
          trigger: '[data-scroll="flare-section"]',
          start: 'top 94%',
          end: 'bottom 15%',
          scrub: touchScrub,
        },
      });

      gsap.fromTo(
        '[data-scroll="flare-frame"]',
        { scale: 0.94, y: 28 },
        {
          scale: 1,
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-scroll="flare-section"]',
            start: 'top 90%',
            end: 'top 40%',
            scrub: touchScrub,
          },
        }
      );

      // Animated project preview cards
      if (isDesktop()) {
        gsap.from('[data-scroll="project-strip-card"]', {
          y: 30,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-scroll="project-strip"]',
            start: 'top 94%',
            end: 'top 52%',
            scrub: 0.7,
          },
        });
      } else {
        gsap.utils.toArray<HTMLElement>('[data-scroll="project-strip-card"]').forEach((card) => {
          gsap.fromTo(
            card,
            { y: 28, scale: 0.94, opacity: 0.25 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 94%',
                end: 'top 58%',
                scrub: 0.25,
              },
            }
          );
        });
      }

      // Technical Arsenal "One toolkit" yellow dashed hub
      gsap.from('[data-scroll="skills-hub"]', {
        scale: 0.8,
        rotation: -12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '[data-scroll="skills-hub"]',
          start: 'top 94%',
          end: 'top 48%',
          scrub: touchScrub,
        },
      });

      // Capabilities Showcase: mint highlighter brush reveal
      gsap.fromTo(
        '[data-scroll="cap-highlight"]',
        { scaleX: 0 },
        {
          scaleX: 1,
          transformOrigin: 'left center',
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '#capabilities',
            start: 'top 88%',
            end: 'top 48%',
            scrub: touchScrub,
          },
        }
      );

      // Experience cards + Arch cards + Cert rows
      if (isDesktop()) {
        gsap.from('[data-scroll="exp-card"]', {
          y: 40,
          stagger: 0.1,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-scroll="exp-grid"]',
            start: 'top 90%',
            end: 'top 44%',
            scrub: 0.8,
          },
        });

        gsap.from('[data-scroll="arch-card"]', {
          y: 40,
          stagger: 0.09,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-scroll="arch-cards-grid"]',
            start: 'top 90%',
            end: 'top 46%',
            scrub: 0.8,
          },
        });
      } else {
        gsap.utils.toArray<HTMLElement>('[data-scroll="exp-card"]').forEach((card) => {
          gsap.fromTo(
            card,
            { y: 30, scale: 0.94, opacity: 0.25 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 94%',
                end: 'top 58%',
                scrub: 0.25,
              },
            }
          );
        });

        gsap.utils.toArray<HTMLElement>('[data-scroll="arch-card"]').forEach((card) => {
          gsap.fromTo(
            card,
            { y: 30, scale: 0.94, opacity: 0.25 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 94%',
                end: 'top 58%',
                scrub: 0.25,
              },
            }
          );
        });
      }

      gsap.from('[data-scroll="cert-row"]', {
        y: 16,
        opacity: 0.15,
        stagger: 0.06,
        duration: 0.4,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-scroll="cert-list"]',
          start: 'top 94%',
          once: true,
        },
      });

      // FAQ Ruled Notebook & Final Yellow CTA Banner Sparkle Scrub
      gsap.fromTo(
        '[data-scroll="faq-card"]',
        { y: 32, scale: 0.96 },
        {
          y: 0,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-scroll="faq-card"]',
            start: 'top 94%',
            end: 'top 50%',
            scrub: touchScrub,
          },
        }
      );

      gsap.to('[data-scroll="cta-sparkle"]', {
        rotation: 360,
        ease: 'none',
        scrollTrigger: {
          trigger: '[data-scroll="cta-banner"]',
          start: 'top 95%',
          end: 'bottom 20%',
          scrub: touchScrub,
        },
      });

      // Animate numeric metrics (~97%, ~40%, ~30%, 89%+) smoothly when entering viewport
      document.querySelectorAll<HTMLElement>('[data-scroll="stat-value"]').forEach((el) => {
        const target = Number(el.dataset.target ?? '0');
        const prefix = el.dataset.prefix ?? '';
        const suffix = el.dataset.suffix ?? '';
        const counter = { val: 0 };

        gsap.to(counter, {
          val: target,
          duration: 1.2,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = `${prefix}${Math.round(counter.val)}${suffix}`;
          },
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true,
          },
        });
      });

      // ============================================================
      // 4. Inter-Section Scroll Bridges (Desktop + Mobile)
      // ============================================================

      // Bridge 1: Snaking 3D Gradient Worm + Traveling Orb (Hero -> About)
      const wormCore = document.querySelector<SVGPathElement>('#bridge-worm-path');
      const wormCasing = document.querySelector<SVGPathElement>('[data-bridge-el="worm-casing"]');
      const wormHighlight = document.querySelector<SVGPathElement>('[data-bridge-el="worm-highlight"]');
      if (wormCore) {
        const len = wormCore.getTotalLength();
        [wormCore, wormCasing, wormHighlight].forEach((p) => {
          if (!p) return;
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(p, {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: '[data-bridge="worm"]',
              start: 'top 94%',
              end: 'bottom 24%',
              scrub: touchScrub,
            },
          });
        });

        gsap.to('#bridge-worm-orb', {
          motionPath: {
            path: '#bridge-worm-path',
            align: '#bridge-worm-path',
            alignOrigin: [0.5, 0.5],
          },
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-bridge="worm"]',
            start: 'top 94%',
            end: 'bottom 24%',
            scrub: touchScrub,
          },
        });
      }

      // Bridge 3: Sweeping Paper-Plane MotionPath Flight (Projects -> Skills)
      const planePath = document.querySelector<SVGPathElement>('#bridge-plane-path');
      if (planePath) {
        const planeLen = planePath.getTotalLength();
        gsap.set(planePath, { strokeDasharray: planeLen, strokeDashoffset: planeLen });
        gsap.to(planePath, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-bridge="plane"]',
            start: 'top 92%',
            end: 'bottom 22%',
            scrub: touchScrub,
          },
        });
        gsap.to('#bridge-plane-craft', {
          motionPath: {
            path: '#bridge-plane-path',
            align: '#bridge-plane-path',
            alignOrigin: [0.5, 0.5],
            autoRotate: true,
          },
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-bridge="plane"]',
            start: 'top 92%',
            end: 'bottom 22%',
            scrub: touchScrub,
          },
        });
      }

      // Bridge 4: Concentric Rotating Wheel + Differential Parallax Blobs (Skills -> Capabilities)
      gsap.fromTo(
        '[data-bridge-el="blobs-wheel"]',
        { rotation: 0 },
        {
          rotation: -360,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-bridge="blobs"]',
            start: 'top 95%',
            end: 'bottom 15%',
            scrub: touchScrub,
          },
        }
      );
      gsap.fromTo(
        '[data-bridge-el="blob-slow"]',
        { y: 38 },
        {
          y: -22,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-bridge="blobs"]',
            start: 'top 95%',
            end: 'bottom 15%',
            scrub: touchScrub,
          },
        }
      );
      gsap.fromTo(
        '[data-bridge-el="blob-fast"]',
        { y: 68, scaleY: 0.9 },
        {
          y: -46,
          scaleY: 1.12,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-bridge="blobs"]',
            start: 'top 95%',
            end: 'bottom 15%',
            scrub: touchScrub,
          },
        }
      );
      gsap.fromTo(
        '[data-bridge-el="blob-med"]',
        { y: 48, rotation: -45 },
        {
          y: -30,
          rotation: 65,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-bridge="blobs"]',
            start: 'top 95%',
            end: 'bottom 15%',
            scrub: touchScrub,
          },
        }
      );

      // Bridge 5: Expanding Pill Portal + Twin Rising Bars (Capabilities -> Experience)
      gsap.fromTo(
        '[data-bridge-el="portal-pill"]',
        { scaleX: 0.78 },
        {
          scaleX: 1.14,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-bridge="portal"]',
            start: 'top 94%',
            end: 'bottom 22%',
            scrub: touchScrub,
          },
        }
      );
      gsap.fromTo(
        '[data-bridge-el="portal-marble"]',
        { x: 0, rotation: 0 },
        {
          x: window.innerWidth >= 640 ? 116 : 62,
          rotation: 360,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-bridge="portal"]',
            start: 'top 94%',
            end: 'bottom 22%',
            scrub: touchScrub,
          },
        }
      );
      gsap.fromTo(
        '[data-bridge-el="portal-bar-left"]',
        { y: 26 },
        {
          y: -24,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-bridge="portal"]',
            start: 'top 94%',
            end: 'bottom 22%',
            scrub: touchScrub,
          },
        }
      );
      gsap.fromTo(
        '[data-bridge-el="portal-bar-right"]',
        { y: -26 },
        {
          y: 24,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-bridge="portal"]',
            start: 'top 94%',
            end: 'bottom 22%',
            scrub: touchScrub,
          },
        }
      );

      // Bridge 6: Rolling Sphere Docking into Quick Answers (Experience -> FAQ)
      gsap.fromTo(
        '[data-bridge-el="rolling-orb"]',
        { x: 0, rotation: -180 },
        {
          x: window.innerWidth >= 640 ? 185 : 120,
          rotation: 360,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-bridge="orb"]',
            start: 'top 94%',
            end: 'bottom 24%',
            scrub: touchScrub,
          },
        }
      );

      // Keep ScrollTrigger boundaries fresh on font load, window load, and layout shifts
      const rafId = window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
      const timerId = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 150);

      let active = true;
      document.fonts?.ready.then(() => {
        if (active) ScrollTrigger.refresh();
      });

      const onWinLoad = () => ScrollTrigger.refresh();
      window.addEventListener('load', onWinLoad);

      const contentEl = document.getElementById('smooth-content');
      let resizeTimer = 0;
      const ro =
        typeof ResizeObserver !== 'undefined' && contentEl
          ? new ResizeObserver(() => {
              window.clearTimeout(resizeTimer);
              resizeTimer = window.setTimeout(() => {
                if (active) ScrollTrigger.refresh();
              }, 120);
            })
          : null;
      if (ro && contentEl) ro.observe(contentEl);

      return () => {
        active = false;
        window.cancelAnimationFrame(rafId);
        window.clearTimeout(timerId);
        window.clearTimeout(resizeTimer);
        window.removeEventListener('load', onWinLoad);
        ro?.disconnect();
      };
    },
    { dependencies: [ready], scope: scopeRef }
  );
}
