import { useState } from 'react';
import { Pause, Play } from './ds-icons';
import { useExperience } from './experience-context';
import { type LwsaContent, brandPath } from './lwsa-content';
import { useBrandSequence } from './useBrandSequence';
import './logo-evolution.css';

const durations = [1900, 1900, 1900, 2600];
const marks = ['mark-0.svg', 'w-company.png', 'mark-2.svg', 'trio.svg'];

export function LogoEvolution({ copy }: { copy: LwsaContent['evolution'] }) {
  const { t } = useExperience();
  const [slow, setSlow] = useState(false);
  const { ref, index, still, select, stopped, setStopped } = useBrandSequence(durations, 3, slow ? .5 : 1);
  return <div className="lw-evolution">
    <h3>{copy.title}</h3>
    <p>{copy.description}</p>
    <div ref={ref} className="lw-sequence">
      <div className="lw-mark" role="img" aria-label={copy.labels[index]}>
        {marks.map((file, i) => <img key={file} src={brandPath + file} alt="" data-active={index === i} />)}
        {index === 3 && <div className="lw-names">{copy.labels.slice(0,3).map(label => <span key={label}>{label}</span>)}</div>}
      </div>
      <div className="lw-timer" aria-hidden="true">
        {marks.map((mark, i) => <span key={mark} data-active={i === index} data-done={i < index} />)}
      </div>
      <div className="lw-caption">{copy.captions[index]}</div>
      <div className="lw-actions">
        {copy.labels.map((label, i) => <button key={label} type="button" className="mm-filter" aria-pressed={index === i}
          onClick={() => select(i)}>{label}</button>)}
        {!still && <>
          <button type="button" className="mm-filter" onClick={() => setStopped(!stopped)}>
            {stopped ? <Play size={16} /> : <Pause size={16} />}
            {stopped ? t('Continuar', 'Resume', 'Continuar') : t('Pausar', 'Pause', 'Pausar')}
          </button>
          <button type="button" className="mm-filter" aria-pressed={slow}
            aria-label={t('Câmera lenta', 'Slow motion', 'Cámara lenta')} onClick={() => setSlow(!slow)}>{t('0,5×', '0.5×', '0,5×')}</button>
        </>}
      </div>
    </div>
  </div>;
}
