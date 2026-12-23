import { useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { useMotionPaused } from '@/components/ui/motion-context';
import { useExperience } from './experience-context';
import { BatteryFull, Download, ProcessChart, ProcessWireframe, Search, UserRound, Wifi } from './ds-icons';
import { brandPath } from './lwsa-content';
import './boot-laptop.css';

const logo = brandPath + 'bb/logo-lwsa-neg.svg';
const arrows: Record<string, number[]> = { ArrowLeft: [-1,0], ArrowRight: [1,0], ArrowUp: [0,-1], ArrowDown: [0,1] };
const clamp = (n: number) => Math.max(0, Math.min(1, n));

export function BootLaptop() {
  const { t } = useExperience();
  const paused = useMotionPaused(), reduced = useReducedMotion();
  const still = paused || reduced;
  const root = useRef<HTMLDivElement>(null);
  const visible = useInView(root, { amount: .35 });
  const [cycle, setCycle] = useState(0);
  const [ready, setReady] = useState(false);
  const [positions, setPositions] = useState<Record<number, number[]>>({});
  const drag = useRef({ x: 0, y: 0 });
  const icons = [
    [t('Lixeira', 'Recycle bin', 'Papelera'), Download],
    [t('Marca', 'Brand', 'Marca'), null],
    [t('Apresentações', 'Presentations', 'Presentaciones'), ProcessChart],
    ['Brandbook', ProcessWireframe],
    [t('Fotos do time', 'Team photos', 'Fotos del equipo'), UserRound],
  ] as const;

  return <div ref={root} className="lw-boot">
    <div className="lw-stage">
      <div className="lwsa-laptop-perspective" key={cycle}>
        <div className="lwsa-laptop-lid" data-boot={!still && !ready} data-running={visible}>
          {!still && !ready && <div className="lw-booting" onAnimationEnd={event => {
            if (event.target === event.currentTarget) setReady(true);
          }}><img src={logo} alt="LWSA" /><i /></div>}
          <div className="lw-desktop" aria-hidden={!still && !ready}>
            <div className="lw-workspace">
              {icons.map(([label, Icon], i) => {
                const [x, y] = positions[i] ?? [.01, i / 4];
                const move = (left: number, top: number) =>
                  setPositions(prev => ({ ...prev, [i]: [clamp(left), clamp(top)] }));
                return <button key={i} type="button" aria-label={label} disabled={!still && !ready}
                  style={{ left: x * 100 + '%', top: y * 100 + '%', transform: `translate(${-x * 100}%, ${-y * 100}%)` }}
                  onKeyDown={e => {
                    const step = arrows[e.key];
                    if (!step) return;
                    e.preventDefault();
                    move(x + step[0] * .025, y + step[1] * .05);
                  }}
                  onPointerDown={e => {
                    const el = e.currentTarget, rect = el.getBoundingClientRect();
                    el.setPointerCapture(e.pointerId);
                    drag.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
                  }}
                  onPointerMove={e => {
                    const el = e.currentTarget;
                    if (!el.hasPointerCapture(e.pointerId)) return;
                    const area = el.parentElement!.getBoundingClientRect();
                    move((e.clientX - area.left - drag.current.x) / (area.width - el.offsetWidth),
                      (e.clientY - area.top - drag.current.y) / (area.height - el.offsetHeight));
                  }}>
                  {Icon ? <Icon size="100%" /> : <img src={logo} alt="" />}
                  <span>{label}</span>
                </button>;
              })}
            </div>
            <div className="lw-taskbar" aria-hidden="true">
              <img src={logo} alt="" /><Search size={16} /><ProcessChart size={16} /><UserRound size={16} />
              <Wifi size={16} /><BatteryFull size={16} />10:00
            </div>
          </div>
        </div>
        <div className="lwsa-laptop-base"><span className="lwsa-laptop-notch" /></div>
      </div>
    </div>
    {!still && <button type="button" className="mm-filter" onClick={() => {
      setPositions({}); setReady(false); setCycle(cycle + 1);
    }}>{t('Ligar de novo', 'Restart', 'Volver a encender')}</button>}
  </div>;
}
