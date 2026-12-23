import { useEffect } from 'react';

/*
 * One scroll listener for the page's scroll-driven effects. It writes CSS variables
 * and styles directly, so React does not re-render while scrolling.
 *
 *  .tilt-section          --tilt: 1 → 0 as the section's top edge rises from the bottom
 *                         of the screen to ~30 % from the top (the slanted edge flattens).
 *  [data-scroll-words]    words light up one by one (grey → white) while the block moves
 *                         from 85 % to 35 % of the screen height.
 *  [data-scroll-progress] --progress: 0 → 1 while the element passes through the screen.
 *  [data-scatter]         --e: 0 → 1 (eased) while the pinned track scrolls; the project cards
 *                         fly from a pile in the middle out to their scattered spots.
 *  [data-solution]       pinned track: the Ledra film splits into the four problem cards
 *                         (calls el.__solution(p), p: 0 → 1 while the stage is pinned).
 *  [data-nav]            the fixed menu samples the section behind it and takes on its colour
 *                         (--nav-rgb) plus a light/dark text theme; .is-scrolled after 24 px.
 */
const clamp01 = v => Math.min(1, Math.max(0, v));
const easeInOut = x => (x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

// Which section is behind the menu? Returns its background colour as [r, g, b].
function colourBehind(nav) {
  const y = Math.min(nav.offsetHeight / 2, 40);
  const stack = document.elementsFromPoint(window.innerWidth / 2, y);
  for (const el of stack) {
    if (nav.contains(el)) continue;
    let node = el;
    while (node && node !== document.body) {
      const bg = getComputedStyle(node).backgroundColor;
      const m = bg.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/);
      if (m && (m[4] === undefined || +m[4] > .5)) return [+m[1], +m[2], +m[3]];
      node = node.parentElement;
    }
  }
  return [17, 18, 42];
}

export function useScrollFx() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const still = reduced.matches;

      document.querySelectorAll('[data-scatter]').forEach(el => {
        const rect = el.getBoundingClientRect();
        const travel = el.offsetHeight - vh;
        const p = still || travel <= 0 ? 1 : clamp01(-rect.top / travel);
        el.style.setProperty('--e', easeInOut(clamp01((p - .04) / .62)).toFixed(4));
      });

      // Ledra film → four problem cards: the track pins its first child (sticky) and
      // p goes 0 → 1 over the extra scroll; the component draws the morph (__solution).
      document.querySelectorAll('[data-solution]').forEach(el => {
        const sticky = el.firstElementChild;
        const top = parseFloat(getComputedStyle(sticky).top) || 0;
        const travel = el.offsetHeight - sticky.offsetHeight;
        const p = still || travel <= 0 ? 1 : clamp01((top - el.getBoundingClientRect().top) / travel);
        if (el.__p !== p || el.__w !== window.innerWidth) { el.__p = p; el.__w = window.innerWidth; el.__solution?.(p); }
      });

      const nav = document.querySelector('[data-nav]');
      if (nav) {
        const [r, g, b] = colourBehind(nav);
        const light = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 > .55;
        nav.style.setProperty('--nav-rgb', `${r}, ${g}, ${b}`);
        nav.classList.toggle('nav-on-dark', !light);
        nav.classList.toggle('is-scrolled', window.scrollY > 24);
      }

      document.querySelectorAll('.tilt-section').forEach(el => {
        const top = el.getBoundingClientRect().top;
        el.style.setProperty('--tilt', still ? '0' : clamp01((top - vh * .3) / (vh * .7)).toFixed(4));
      });

      document.querySelectorAll('[data-scroll-words]').forEach(el => {
        const words = el.__words || (el.__words = el.querySelectorAll('.scroll-word'));
        const rect = el.getBoundingClientRect();
        const p = still ? 1 : clamp01((vh * .85 - rect.top) / (vh * .5 + rect.height * .6));
        const lit = p * (words.length + 2);
        words.forEach((word, i) => {
          const v = clamp01(lit - i);
          if (word.__v !== v) { word.__v = v; word.style.setProperty('--lit', v.toFixed(3)); }
        });
      });

      document.querySelectorAll('[data-scroll-progress]').forEach(el => {
        const rect = el.getBoundingClientRect();
        const p = still ? 1 : clamp01((vh - rect.top) / (vh + rect.height));
        el.style.setProperty('--progress', p.toFixed(4));
      });
    };

    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    reduced.addEventListener?.('change', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      reduced.removeEventListener?.('change', schedule);
    };
  }, []);
}
