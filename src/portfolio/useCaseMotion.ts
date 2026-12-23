import { useLayoutEffect, type RefObject } from 'react';

// Observe blocks independently so a tall chapter never hides text still on screen.
export function useCaseMotion(ref: RefObject<HTMLElement>, still: boolean, language: string) {
  useLayoutEffect(() => {
    const hash = location.hash.slice(1);
    if (hash) document.getElementById(hash)?.scrollIntoView({ behavior: 'instant' });
  }, [ref]);

  useLayoutEffect(() => {
    const root = ref.current!;
    if (still) return;
    const nodes = root.querySelectorAll<HTMLElement>(
      '.case-opening > :not(.case-opening-back), .case-overview > *, .sc-chapter > :not(.progressive-carousel,.lw-system,.lw-showcase,.lw-article-control), .lw-showcase > h3, .lw-showcase > p'
    );
    const animations = new Map<Element, Animation>();
    const animate = (el: HTMLElement, enter: boolean, delay = 0) => {
      animations.get(el)?.cancel();
      const from = { opacity: 0, transform: 'translateY(20px)' };
      const to = { opacity: 1, transform: 'translateY(0)' };
      const out = { opacity: 0, transform: 'translateY(-12px)' };
      animations.set(el, el.animate(enter ? [from, to] : [to, out], {
        duration: enter ? 550 : 300, easing: enter ? 'cubic-bezier(.16,1,.3,1)' : 'ease-out',
        delay, fill: enter ? 'backwards' : 'forwards',
      }));
    };
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const el = entry.target as HTMLElement;
        if (entry.boundingClientRect.bottom <= 0 && !entry.isIntersecting && el.dataset.motion === 'visible') {
          el.dataset.motion = 'above';
          animate(el, false);
        } else if (entry.isIntersecting && (entry.intersectionRatio >= .2 || entry.intersectionRect.height >= innerHeight * .2 || el.dataset.motion === 'above') && el.dataset.motion !== 'visible') {
          el.dataset.motion = 'visible';
          const order = Array.from(el.parentElement!.children).indexOf(el);
          const delay = Math.min(order, 3) * parseFloat(getComputedStyle(root).getPropertyValue('--stagger'));
          const words = el.querySelectorAll<HTMLElement>(':scope > .pull-word');
          if (!words.length) animate(el, true, delay);
          else {
            animations.get(el)?.cancel();
            const lines = new Set<number>();
            words.forEach(word => {
              lines.add(word.offsetTop);
              animate(word, true, delay + Math.min(lines.size - 1, 5) * 70);
            });
          }
        }
      });
    }, { threshold: [0,.2] });
    nodes.forEach(node => {
      if (node.getBoundingClientRect().top >= innerHeight) node.dataset.motion = 'pending';
      observer.observe(node);
    });
    let timer = 0;
    const leave = (event: MouseEvent) => {
      const link = (event.target as Element).closest<HTMLAnchorElement>('.case-next a, .case-opening-back');
      if (timer === -1 || !link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      if (timer) return;
      root.querySelectorAll('.case-opening, .case-overview, .case-reading > section, .case-next').forEach(el =>
        el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: 'forwards' }));
      timer = window.setTimeout(() => {
        timer = -1;
        link.click();
      }, 250);
    };
    root.addEventListener('click', leave);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
      root.removeEventListener('click', leave);
      animations.forEach(animation => animation.cancel());
      nodes.forEach(node => delete node.dataset.motion);
    };
  }, [ref, still, language]);
}
