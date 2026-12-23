import { useState } from 'react';
import { useExperience } from './experience-context';
import { Mic, Video, Phone, Pause, Play } from './ds-icons';
import { DigitalTouchpoints } from './LwsaMedia';
import { BootLaptop } from './BootLaptop';
import { AndroidStatus } from './AndroidStatus';
import { brandPath, type LwsaContent } from './lwsa-content';
import { useBrandSequence } from './useBrandSequence';
import './brand-showcase.css';

const mat = brandPath + 'mat/';
const pieces = [['fundo-1','fundo-2'], ['linkedin-1','linkedin-2','linkedin-3','linkedin-4'], ['wallpaper']];
const photos = import.meta.env.DEV ? ['/src/portfolio/lwsa-preview/voce-1.jpg', '/src/portfolio/lwsa-preview/voce-2.jpg',
  '/src/portfolio/lwsa-preview/pessoa-1.jpg', '/src/portfolio/lwsa-preview/pessoa-2.jpg', '/src/portfolio/lwsa-preview/pessoa-3.jpg'] : [];
const slides = [[1,3,4,5], [2,6], [7,0,0,0]];
const durations = [[4000,4000,4000,4000], [4000,4000], [4000,7000,9000,9000]];

export function BrandShowcase({ copy }: { copy: LwsaContent['showcase'] }) {
  const { t } = useExperience();
  const [tab, setTab] = useState(0), [variant, setVariant] = useState(0), [original, setOriginal] = useState(false);
  const tabs = [t('Reunião on-line','Online meeting','Reunión en línea'), t('Capa do LinkedIn','LinkedIn cover','Portada de LinkedIn'),
    'Wallpaper', t('Nas ruas','Outdoors','En las calles'), t('Cadernos e pôsteres','Notebooks and posters','Cuadernos y carteles'),
    t('Telas e redes','Screens and social media','Pantallas y redes')];
  const captions = [t('O fundo aplicado em uma chamada.','The background on a video call.','El fondo en una videollamada.'),
    t('A capa na página da empresa.','The cover on the company page.','La portada en la página de la empresa.'),
    t('O notebook liga. Arraste os ícones.','The laptop starts up. Drag the icons.','El portátil se enciende. Arrastra los iconos.'),
    t('Do brandbook: mídia exterior.','From the brand guidelines: outdoor advertising.','Del manual de marca: publicidad exterior.'),
    t('Do brandbook: peças impressas.','From the brand guidelines: print materials.','Del manual de marca: piezas impresas.'),
    t('Site, stories e Instagram.','Website, stories and Instagram.','Sitio web, historias e Instagram.')];
  const variants = [[t('Só o logo','Logo only','Solo el logo'), t('Com assinatura','With tagline','Con firma')],
    [t('Com pessoas','With people','Con personas'), t('Sem pessoas','Without people','Sin personas'), t('Clara','Light','Clara'), t('Escura','Dark','Oscura')]];
  const names = [t('Você','You','Tú'), 'Marketing', t('Comunicação','Communications','Comunicación'), 'Design'];
  const file = mat + pieces[tab]?.[variant] + '.jpg';

  return <div className="lw-showcase">
    <h3>{copy.title}</h3><p>{copy.intro}</p>
    <div className="lw-tabs" role="tablist" aria-label={copy.title} onKeyDown={e => {
      const next = ({ ArrowRight: (tab+1)%6, ArrowLeft: (tab+5)%6, Home: 0, End: 5 } as Record<string,number>)[e.key];
      if (next === undefined) return;
      e.preventDefault();
      const button = e.currentTarget.children[next] as HTMLButtonElement;
      button.focus({ preventScroll: true }); button.click();
    }}>
      {tabs.map((label,i) => <button key={i} type="button" role="tab" id={'lw-tab-'+i} aria-selected={i===tab}
        tabIndex={i===tab ? 0 : -1} aria-controls={'lw-panel-'+i} className="mm-filter"
        onClick={e => {
          if (tab !== i) { setVariant(0); setOriginal(false); setTab(i); }
          e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
        }}>{label}</button>)}
    </div>
    {tabs.map((_,i) => <div key={i} hidden={tab!==i} role="tabpanel" id={'lw-panel-'+i} aria-labelledby={'lw-tab-'+i}>
      {tab === i && <div className="lw-panel">
        <div className="lw-panel-header">
          <div>{captions[tab]} {tab < 2 && !original && <small>· {t('Mockup provisório','Preview mockup','Montaje provisional')}</small>}</div>
          {tab < 3 && <div className="lw-actions">
            {[t('Em uso','In use','En uso'), t('A peça','Artwork','La pieza')].map((label,j) =>
              <button key={j} type="button" className="mm-filter" aria-pressed={original === !!j} onClick={() => setOriginal(!!j)}>{label}</button>)}
          </div>}
        </div>
        {tab >= 3 ? <MaterialSequence group={tab-3} title={tabs[tab]} /> :
          original ? <div className="lw-stage"><img className="lw-piece" src={file} alt={variants[tab]?.[variant] ?? tabs[tab]} /></div> :
          tab === 2 ? <BootLaptop /> :
          tab === 1 ? <div className="lw-stage lw-profile">
            <div><img src={file} alt={variants[1][variant]} />
              <div><img src={brandPath+'bb/logo-lwsa-neg.svg'} alt="LWSA" /><i /><i /><i /></div>
            </div>
          </div> : <div className="lw-stage lw-call">
            <div>{names.map((name,j) => <div key={name}>
              {import.meta.env.DEV ? <img src={photos[j ? j+1 : variant]} alt="" /> :
                j === 0 ? <img src={file} alt="" /> : <b>{name[0]}</b>}
              <span>{name}</span>
            </div>)}</div>
            <footer><span>10:00 | {t('Alinhamento de marca','Brand alignment','Alineación de marca')}</span>
              <i><Mic size={16}/></i><i><Video size={16}/></i><i><Phone size={16}/></i>
            </footer>
          </div>}
        {variants[tab] && <div className="lw-thumbs">
          {variants[tab].map((label,j) => <button type="button" key={j} aria-pressed={variant===j} onClick={() => setVariant(j)}>
            <img src={mat+pieces[tab][j]+'.jpg'} alt="" />{label}
          </button>)}
        </div>}
      </div>}
    </div>)}
  </div>;
}

function MaterialSequence({ group, title }: { group: number; title: string }) {
  const { t } = useExperience();
  const { ref, index, still, select, stopped, setStopped, setInteracting } = useBrandSequence(durations[group]);
  const [story, setStory] = useState(0);
  const digital = group === 2, scrollable = digital && index > 1;
  const labels = digital ? [t('Notebook','Laptop','Portátil'),'Stories',t('Site','Website','Sitio web'),'Instagram'] :
    slides[group].map((_,i) => String(i+1).padStart(2,'0'));
  const image = slides[group][index];
  return <div className="lw-material" ref={ref}>
    <div className="lw-stage" key={index} data-scene={!image}
      onPointerEnter={e => e.pointerType === 'mouse' && scrollable && setInteracting(true)}
      onPointerLeave={e => !e.currentTarget.contains(document.activeElement) && setInteracting(false)}
      onFocus={() => scrollable && setInteracting(true)}
      onBlur={() => setInteracting(false)}
      onTouchStart={() => scrollable && setInteracting(true)}
      onTouchEnd={() => setInteracting(false)} onTouchCancel={() => setInteracting(false)}>
      {image ? <img className="lw-piece" src={brandPath+'bb/uso-0'+image+'.jpg'} alt={title+' · '+labels[index]} /> :
        index === 1 ? <div className="lwsa-digital-phone lw-story" data-story={still ? story : undefined}>
          <AndroidStatus />
          <div>
            <img src={mat+'story-a.jpg'} alt="Story 1" /><img src={mat+'story-b.jpg'} alt="Story 2" />
            <div className="lw-timer"><span /><span /></div>
          </div>
        </div> : <DigitalTouchpoints device={index === 2 ? 'tablet' : 'phone'} />}
    </div>
    <div className="lw-timer" aria-hidden="true">
      {labels.map((label, i) => <span key={label} data-active={index === i} data-done={i < index} />)}
    </div>
    <div className="lw-actions">
      {labels.map((label,i) => <button key={i} className="mm-filter" type="button" aria-pressed={index===i}
        onClick={() => { setInteracting(false); select(i); }}>{label}</button>)}
      {!still && <button type="button" className="mm-filter" onClick={() => setStopped(!stopped)}>
        {stopped ? <Play size={16} /> : <Pause size={16} />}
        {stopped ? t('Continuar','Resume','Continuar') : t('Pausar','Pause','Pausar')}
      </button>}
      {still && digital && index === 1 && <button className="mm-filter" type="button" onClick={() => setStory(1-story)}>Story {2-story}</button>}
    </div>
  </div>;
}
