import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useMotionPaused } from '@/components/ui/motion-context';
import { useExperience } from './experience-context';
import { brandPath, type LwsaContent } from './lwsa-content';
import './brand-system.css';

const weights = { Thin: 100, UltraLight: 200, Light: 300, Regular: 400, SemiBold: 600, Bold: 700, UltraBold: 800, Black: 900 };
const art = brandPath + 'bb/';

export function BrandSystem({ copy }: { copy: LwsaContent['system'] }) {
  const { t } = useExperience();
  const paused = useMotionPaused(), reduced = useReducedMotion();
  const still = paused || !!reduced;
  const [cycle, replay] = useState(0);
  const [codes, setCodes] = useState<string[]>([]);
  const grid = useRef<HTMLDivElement>(null);
  const colors = [
    ['navy', t('Azul escuro', 'Navy', 'Azul oscuro')], ['graphite', t('Grafite', 'Graphite', 'Grafito')],
    ['grey', t('Cinza', 'Gray', 'Gris')], ['light', t('Cinza claro', 'Light gray', 'Gris claro')],
    ['white', t('Branco', 'White', 'Blanco')], ['mint', t('Verde', 'Green', 'Verde')],
    ['lilac', t('Lilás', 'Lilac', 'Lila')], ['pink', t('Rosa', 'Pink', 'Rosa')],
  ];
  useEffect(() => {
    const el = grid.current!;
    const styles = getComputedStyle(el);
    setCodes(Array.from(el.querySelectorAll<HTMLElement>('[data-color]'), node =>
      styles.getPropertyValue('--lwsa-' + node.dataset.color).trim().toUpperCase()));
    if (still) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(({ target, intersectionRatio }) => {
        if (intersectionRatio >= .35) target.classList.add('started');
        target.classList.toggle('playing', intersectionRatio > 0);
      });
    }, { threshold: [0, .35] });
    el.querySelectorAll('.lw-animate').forEach(block => observer.observe(block));
    return () => observer.disconnect();
  }, [cycle, still]);

  const palette = (start: number, end: number) => <ul className="lw-swatches">
    {colors.slice(start, end).map(([token, label], i) => <li key={token} data-color={token} style={{
      background: 'var(--lwsa-' + token + ')', '--delay': (start ? 550 : 0) + i * 90 + 'ms',
    } as CSSProperties}><b>{label}</b><span>{codes[start + i]}</span></li>)}
  </ul>;

  return <div className="lw-system">
    {!still && <button className="mm-filter" type="button" onClick={() => replay(c => c + 1)}>
      {t('Repetir animação', 'Replay animation', 'Repetir animación')}
    </button>}
    <div ref={grid} className="lw-board" key={String(still) + cycle}>
      <figure className="lw-ribbon lw-animate">
        <figcaption>{copy.ribbon}</figcaption><img src={art + 'w-fita.png'} alt="" />
      </figure>
      <div className="lw-colors lw-animate">
        <strong>{t('Paleta principal', 'Primary palette', 'Paleta principal')}</strong>
        {palette(0, 5)}
        <strong>{t('Complementares, para destaques', 'Accent colors', 'Complementarios, para destacar')}</strong>
        {palette(5, 8)}
      </div>
      <figure className="lw-type lw-animate">
        <figcaption>{copy.type}</figcaption>
        <div>
          <div role="img" aria-label="RF Dewi">
            <div>{Array.from('RF Dewi').map((letter, i) =>
              <span key={i} style={{ '--delay': i * 70 + 'ms' } as CSSProperties}>{letter}</span>)}</div>
            <small>{t('fonte', 'typeface', 'fuente')}</small>
          </div>
          <ul>{Object.entries(weights).map(([name, weight], i) =>
            <li key={name} style={{ fontWeight: weight, '--delay': i * 90 + 'ms' } as CSSProperties}>{name}</li>)}</ul>
        </div>
      </figure>
      <figure className="lw-safe">
        <figcaption>{copy.logo}</figcaption><img src={brandPath + 'seg.svg'} alt="LWSA" />
        <span>{copy.spacing}</span>
      </figure>
      <figure className="lw-symbols">
        <figcaption>{copy.icons}</figcaption>
        <div>{Array.from({length: 12}, (_, i) => <img key={i} loading="lazy" alt="" src={art + 'icone-' + String(i + 1).padStart(2,'0') + '.png'} />)}</div>
      </figure>
      <figure className="lw-pattern"><figcaption>{copy.pattern}</figcaption></figure>
    </div>
  </div>;
}
