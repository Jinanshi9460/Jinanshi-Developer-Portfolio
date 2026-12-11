import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(
  useGSAP,
  SplitText,
  ScrambleTextPlugin,
  ScrollTrigger,
  ScrollSmoother,
  MotionPathPlugin,
  ScrollToPlugin
);

/**
 * Smoothly scrolls to a section hash using active ScrollSmoother when available,
 * falling back to ScrollToPlugin so fixed headers stay clear on both desktop and mobile.
 */
export function scrollToPortfolioSection(href: string) {
  if (!href.startsWith('#')) return;
  const smoother = ScrollSmoother.get();

  if (href === '#hero') {
    if (smoother) {
      smoother.scrollTo(0, true);
    } else {
      gsap.to(window, { duration: 0.85, scrollTo: 0, ease: 'power3.out' });
    }
    return;
  }

  const target = document.querySelector<HTMLElement>(href);
  if (!target) return;

  const isDesktopDock = window.innerWidth >= 768;
  const offset = isDesktopDock ? 28 : 76;

  if (smoother) {
    smoother.scrollTo(target, true, `top top+=${offset}`);
    return;
  }

  gsap.to(window, {
    duration: 0.85,
    scrollTo: { y: target, offsetY: offset },
    ease: 'power3.out',
  });
}

export {
  gsap,
  MotionPathPlugin,
  ScrambleTextPlugin,
  ScrollSmoother,
  ScrollToPlugin,
  ScrollTrigger,
  SplitText,
  useGSAP,
};
