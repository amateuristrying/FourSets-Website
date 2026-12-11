import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Scroll choreography for the site, driven by GSAP ScrollTrigger.
 *
 * The CSS reveal primitives in global.css stay as the fallback: they run when
 * motion is reduced or before this module mounts. Once GSAP takes over it adds
 * `gsap-on` to <html>, which neutralises those primitives inside <main> so the
 * two systems never animate the same property.
 */

const EASE = 'expo.out';

/** Where an element's entrance starts: its top crossing 86% of the viewport. */
const enter = (trigger: Element, start = 'top 86%') => ({ trigger, start, once: true });

function reduced() {
  return typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Splits a block of copy into masked lines that rise in, re-splitting on resize and font load. */
function riseLines(el: HTMLElement, delay = 0) {
  SplitText.create(el, {
    type: 'lines',
    mask: 'lines',
    autoSplit: true,
    linesClass: 'split-line',
    onSplit: (self) =>
      gsap.from(self.lines, {
        yPercent: 105,
        duration: 1.1,
        ease: 'power4.out',
        stagger: 0.07,
        delay,
        scrollTrigger: enter(el, 'top 90%'),
      }),
  });
}

/** Counts a figure such as 388 or +72% up from zero, keeping its prefix and suffix. */
function countUp(el: HTMLElement) {
  // The real figure is remembered on the element, so a re-mount never counts to its own "0".
  const original = (el.dataset.count ??= el.textContent?.trim() ?? '');
  const match = /^(\D*)(\d+)(.*)$/.exec(original);
  if (!match) return;
  const [, prefix, digits, suffix] = match;
  const value = { n: 0 };
  gsap.to(value, {
    n: Number(digits),
    duration: 1.8,
    ease: 'power3.out',
    scrollTrigger: enter(el, 'top 92%'),
    onUpdate: () => {
      el.textContent = `${prefix}${Math.round(value.n)}${suffix}`;
    },
  });
  // Put the figure back when the context reverts (unmount, or reduced motion turning on).
  restores.push(() => {
    el.textContent = original;
  });
}

let restores: (() => void)[] = [];

function section(root: HTMLElement) {
  const q = <T extends Element = HTMLElement>(selector: string) => Array.from(root.querySelectorAll<T & HTMLElement>(selector));
  const done = new Set<Element>();
  const claim = <T extends Element>(els: T[]) => {
    els.forEach((el) => done.add(el));
    return els;
  };

  // Eyebrow, then the headline lines rising out of their masks with a slight tilt.
  claim(q('.eyebrow')).forEach((el) =>
    gsap.from(el, { x: -32, opacity: 0, duration: 1.1, ease: EASE, scrollTrigger: enter(el) }),
  );
  q('h2, h1').forEach((heading) => {
    const lines = claim(q('.mask-line > .line').filter((l) => heading.contains(l)));
    if (!lines.length) return;
    gsap.from(lines, {
      yPercent: 115,
      rotate: 4,
      transformOrigin: '0% 100%',
      duration: 1.35,
      ease: EASE,
      stagger: 0.11,
      scrollTrigger: enter(heading, 'top 88%'),
    });
    // A slow drift while the section passes gives the big type some depth.
    gsap.fromTo(
      heading,
      { y: 36 },
      { y: -36, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: 0.6 } },
    );
  });

  // Hairline rules draw across from the left.
  claim(q('.rule')).forEach((el) =>
    gsap.from(el, { scaleX: 0, transformOrigin: '0% 50%', duration: 1.5, ease: EASE, scrollTrigger: enter(el, 'top 94%') }),
  );

  // Cards in a grid come up together, one after another.
  const grids = new Set(q('.mission__cell').map((cell) => cell.parentElement!));
  grids.forEach((grid) => {
    const cells = claim(Array.from(grid.children) as HTMLElement[]);
    cells.forEach((cell) => cell.querySelectorAll('*').forEach((child) => done.add(child)));
    gsap.from(cells, { y: 56, opacity: 0, duration: 1.2, ease: EASE, stagger: 0.12, scrollTrigger: enter(grid, 'top 84%') });
  });

  // Progress: bars grow from the floor, muscle balance fills, figures count up.
  const bars = claim(q('.pg__bar'));
  if (bars.length) {
    gsap.from(bars, {
      scaleY: 0,
      transformOrigin: '50% 100%',
      duration: 1.1,
      ease: EASE,
      stagger: 0.028,
      scrollTrigger: enter(bars[0].parentElement!, 'top 82%'),
    });
  }
  const fills = claim(q('.pg__fill'));
  if (fills.length) {
    gsap.from(fills, {
      scaleX: 0,
      transformOrigin: '0% 50%',
      duration: 1.4,
      ease: EASE,
      stagger: 0.06,
      scrollTrigger: enter(fills[0].closest('ul')!, 'top 84%'),
    });
  }
  claim(q('.pg__muscle-name, .pg__muscle-sets'));
  claim(q('.pg__value, .tf__delta-value')).forEach(countUp);

  // Your data: each group slides in, then its chips pop in order.
  claim(q('.data__row')).forEach((row) => {
    const term = row.querySelector('.data__term');
    const chips = row.querySelectorAll('.data__item');
    row.querySelectorAll('*').forEach((child) => done.add(child));
    const tl = gsap.timeline({ scrollTrigger: enter(row, 'top 90%') });
    if (term) tl.from(term, { x: -28, opacity: 0, duration: 0.9, ease: EASE });
    tl.from(chips, { y: 14, opacity: 0, scale: 0.92, duration: 0.7, ease: 'back.out(1.6)', stagger: 0.035 }, '<0.12');
  });

  // Store rows and table rows step in one at a time.
  const rows = claim(q('.dl__row, .tf__table tbody tr'));
  if (rows.length) {
    gsap.from(rows, { y: 40, opacity: 0, duration: 1.1, ease: EASE, stagger: 0.1, scrollTrigger: enter(rows[0], 'top 90%') });
  }

  // Long copy rises line by line; large statements in rows do the same.
  claim(q('p.body, dd.display--m')).forEach((el) => {
    if (!el.closest('.mission__cell, .data__row')) riseLines(el);
  });

  // Whatever is left that the CSS marked as a fade: a soft lift.
  q('.fade, .line, .tf__exercise, .mono').forEach((el) => {
    if (done.has(el) || el.closest('.split-line')) return;
    if (Array.from(done).some((d) => d !== el && d.contains(el))) return;
    done.add(el);
    gsap.from(el, { y: 18, opacity: 0, duration: 1.1, ease: EASE, scrollTrigger: enter(el, 'top 92%') });
  });
}

/** The hero recedes as you leave it: the wordmark sinks back and dims, the meta row fades. */
function hero(root: HTMLElement) {
  const mark = root.querySelector('.hero__mark');
  const meta = root.querySelector('.hero__meta');
  const scrub = { trigger: root, start: 'top top', end: 'bottom top', scrub: 0.5 };
  if (mark) {
    gsap.to(mark, { yPercent: 55, scale: 0.86, ease: 'none', scrollTrigger: scrub });
    // Opacity goes on the SVG: the heading itself carries a CSS opacity transition.
    const svg = mark.querySelector('svg');
    if (svg) gsap.to(svg, { opacity: 0.15, ease: 'none', scrollTrigger: scrub });
  }
  if (meta) gsap.to(meta, { opacity: 0, y: -24, ease: 'none', scrollTrigger: { ...scrub, end: '40% top' } });
}

function footer(root: HTMLElement) {
  const glyphs = root.querySelectorAll('.footer__giant path');
  if (glyphs.length) {
    gsap.from(glyphs, {
      yPercent: 110,
      duration: 1.4,
      ease: EASE,
      stagger: 0.07,
      scrollTrigger: enter(root.querySelector('.footer__giant')!, 'top 96%'),
    });
  }
  root.querySelectorAll('.rule').forEach((el) =>
    gsap.from(el, { scaleX: 0, transformOrigin: '0% 50%', duration: 1.5, ease: EASE, scrollTrigger: enter(el, 'top 96%') }),
  );
  const blocks = root.querySelectorAll('.footer__block');
  if (blocks.length) {
    gsap.from(blocks, { y: 32, opacity: 0, duration: 1.1, ease: EASE, stagger: 0.1, scrollTrigger: enter(blocks[0], 'top 94%') });
  }
  const bar = root.querySelectorAll('.footer__bar > *');
  if (bar.length) {
    gsap.from(bar, { y: 16, opacity: 0, duration: 1, ease: EASE, stagger: 0.08, scrollTrigger: enter(bar[0], 'top 99%') });
  }
}

/**
 * Starts the choreography. `home` animates every section of the landing page;
 * `footer` animates the footer only, for the standalone pages.
 */
export function useScrollMotion(scope: 'home' | 'footer') {
  useLayoutEffect(() => {
    if (reduced()) return;
    const html = document.documentElement;
    if (scope === 'home') html.classList.add('gsap-on');

    const ctx = gsap.context(() => {
      if (scope === 'home') {
        const top = document.querySelector<HTMLElement>('main > section.hero');
        if (top) hero(top);
        document.querySelectorAll<HTMLElement>('main > section:not(.hero)').forEach(section);
      }
      const foot = document.querySelector<HTMLElement>('footer.footer');
      if (foot) footer(foot);
    });

    // Fonts change line breaks and section heights; measure again once they land.
    let live = true;
    document.fonts?.ready.then(() => live && ScrollTrigger.refresh());

    return () => {
      live = false;
      ctx.revert();
      restores.forEach((restore) => restore());
      restores = [];
      html.classList.remove('gsap-on');
    };
  }, [scope]);
}
