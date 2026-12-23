import { useCallback, useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { useMotionPaused } from '@/components/ui/motion-context';

export function useBrandSequence(durations: readonly number[], poster = 0, speed = 1) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { amount: .4 });
  const reduced = useReducedMotion(), paused = useMotionPaused();
  const still = paused || !!reduced;
  const [index, setIndex] = useState(poster);
  const [stopped, setStopped] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const elapsed = useRef(0), started = useRef(false);
  const select = useCallback((next: number) => {
    started.current = true;
    elapsed.current = 0;
    ref.current?.style.setProperty('--played', '0');
    setIndex(next);
  }, []);
  useEffect(() => {
    const el = ref.current;
    if (!visible || !el || stopped || still || interacting) return;
    if (!started.current) {
      select(0);
      if (index !== 0) return;
    }
    let frame = 0, last = performance.now();
    const tick = (now: number) => {
      if (!document.hidden) elapsed.current += Math.min(100, now - last) * speed;
      last = now;
      const progress = elapsed.current / durations[index];
      if (progress >= 1) return select((index + 1) % durations.length);
      el.style.setProperty('--played', String(progress));
      const scroll = el.querySelector<HTMLElement>('.lwsa-digital-scroll');
      if (scroll) scroll.scrollTop = Math.min(1, progress * 1.1) * (scroll.scrollHeight - scroll.clientHeight);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [visible, stopped, still, interacting, index, speed, durations, select]);
  return { ref, index, still, select, stopped, setStopped, setInteracting };
}
