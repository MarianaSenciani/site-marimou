import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { motion, useInView, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { BrowserFrame, PhoneFrame } from '../../Design System/src/device-frames';
import { Reveal } from '@/components/ui/reveal';
import { WordPullUp } from '@/components/ui/word-pull-up';
import { useMotionPaused } from '@/components/ui/motion-context';
import { useExperience } from './experience-context';
import type { SicrediContent } from './sicredi-content';

const media = '/assets/cases/sicredi/';

// Camera scrollY (%) and green-stroke focus rect (%) in pj-desktop.png (1920x3320) inside a 16:10 (1920x1200) viewport.
const architectureStageFrames = [
  // 01 · Atração: Header + Hero (y = 10..804)
  { scrollY: '0%', top: '0.30%', left: '1.25%', width: '97.50%', height: '23.92%', thumbTop: 2 },
  // 02 · Benefícios: Card + copy centered in 1200px viewport (y = 830..1340, center = 1085 -> top_y = 485)
  { scrollY: '-14.61%', top: '25.00%', left: '5.50%', width: '89.00%', height: '15.36%', thumbTop: 18 },
  // 03 · Interatividade: Acordeões + FAQ centered in 1200px viewport (y = 1420..2535, center = 1978 -> top_y = 1378)
  { scrollY: '-41.50%', top: '42.77%', left: '5.50%', width: '89.00%', height: '33.58%', thumbTop: 42 },
  // 04 · Próximo passo: CTA Abrir conta + WhatsApp centered in 1200px viewport (y = 2600..2855, center = 2728 -> top_y = 2118)
  { scrollY: '-63.80%', top: '78.31%', left: '14.00%', width: '72.00%', height: '7.68%', thumbTop: 62 },
] as const;

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);
  return isMobile;
}

function MissingImage() {
  const { t } = useExperience();
  return <span className="sc-empty">{t('Imagem em atualização', 'Image being updated', 'Imagen en actualización')}</span>;
}

function ScreenImage({ src, alt, eager = false, active = true, position = 'top' }: {
  src: string; alt: string; eager?: boolean; active?: boolean; position?: string;
}) {
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  if (status === 'error') return active ? <MissingImage /> : null;
  return <img src={media + src} alt={alt} loading={eager ? 'eager' : 'lazy'}
    aria-hidden={!active} style={{ objectPosition: position }}
    data-ready={status === 'ready'} onLoad={() => setStatus('ready')} onError={() => setStatus('error')} />;
}

// Recordings play only in view. Scrolling or focusing the frame hands control to the reader.
function Landing({ asset, name, active = true, preview = false, eager = false }: {
  asset: string | null; name: string; active?: boolean; preview?: boolean; eager?: boolean;
}) {
  const { t } = useExperience();
  const paused = useMotionPaused(), reduced = useReducedMotion();
  const screen = useRef<HTMLDivElement>(null);
  const visible = useInView(screen, { amount: 0.1 });
  const [manual, setManual] = useState(false);
  const explore = () => setManual(true);
  const label = 'Sicredi · ' + name;
  const play = !preview && active && visible && !manual && !paused && !reduced;
  return <BrowserFrame label={label}>
    <div className="sc-desktop" ref={screen}>
      {asset ? <>
        <div className="sc-scroll" role={preview ? undefined : 'region'}
          aria-label={preview ? undefined : t('Role para ver a página', 'Scroll to explore the page', 'Desplázate para ver la página') + ' ' + name}
          tabIndex={preview || !active ? -1 : 0} onFocus={explore} onScroll={explore}>
          <ScreenImage src={asset + '-desktop.png'} alt={label} eager={preview || eager} />
        </div>
        {play && <video src={media + asset + '-desktop.mp4'} muted autoPlay playsInline loop preload="auto" aria-hidden="true"
          onError={explore} onPlaying={e => e.currentTarget.dataset.playing = 'true'} />}
      </> : <MissingImage />}
    </div>
  </BrowserFrame>;
}

function HeroVideo({ asset, device, label, playing }: {
  asset: string;
  device: 'desktop' | 'mobile';
  label: string;
  playing: boolean;
}) {
  const { t } = useExperience();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || failed) return;
    if (playing && !document.hidden) {
      void el.play().catch(() => { /* Poster remains visible if autoplay is blocked. */ });
    } else {
      el.pause();
    }
    const onVis = () => {
      if (!videoRef.current) return;
      if (playing && !document.hidden) void videoRef.current.play().catch(() => {});
      else videoRef.current.pause();
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, [playing, failed]);

  if (failed) {
    return <ScreenImage src={`${asset}-${device}.png`} alt={label} eager />;
  }

  return (
    <video
      ref={videoRef}
      src={`${media}${asset}-${device}.mp4`}
      poster={`${media}${asset}-${device}.png`}
      muted
      loop
      playsInline
      autoPlay={playing}
      preload="auto"
      aria-label={t(
        `Gravação da landing page ${label}`,
        `Recording of the ${label} landing page`,
        `Grabación de la landing page ${label}`,
      )}
      onError={() => setFailed(true)}
    />
  );
}

export function HeroVisual() {
  const paused = useMotionPaused();
  const reduced = useReducedMotion();
  const artRef = useRef<HTMLDivElement>(null);
  const inView = useInView(artRef, { amount: 0.1 });
  const [hovered, setHovered] = useState<'desktop' | 'phone' | null>(null);

  const canPlay = inView && !paused && !reduced;
  const desktopPlaying = canPlay && hovered !== 'phone';
  const phonePlaying = canPlay && hovered !== 'desktop';

  return (
    <div
      ref={artRef}
      className={`sc-hero-art ${hovered ? `is-hover-${hovered}` : ''}`.trim()}
      onPointerLeave={() => setHovered(null)}
    >
      <div
        className="sc-hero-desktop"
        onPointerEnter={() => setHovered('desktop')}
        onPointerLeave={() => setHovered(prev => (prev === 'desktop' ? null : prev))}
      >
        <BrowserFrame label="Sicredi · PJ">
          <div className="sc-desktop sc-hero-video-box">
            <HeroVideo asset="pj" device="desktop" label="Sicredi · PJ" playing={desktopPlaying} />
          </div>
        </BrowserFrame>
      </div>
      <div
        className="sc-hero-phone"
        onPointerEnter={() => setHovered('phone')}
        onPointerLeave={() => setHovered(prev => (prev === 'phone' ? null : prev))}
      >
        <PhoneFrame label="Sicredi · Agro" className="sc-phone" showTime={false}>
          <div className="sc-media-screen sc-mobile-screen sc-hero-video-box">
            <HeroVideo asset="agro" device="mobile" label="Sicredi · Agro" playing={phonePlaying} />
          </div>
        </PhoneFrame>
      </div>
    </div>
  );
}

export function Architecture({ id, label, data }: {
  id: string;
  label: string;
  data: SicrediContent['architecture'];
}) {
  const { t } = useExperience();
  const paused = useMotionPaused();
  const reduced = useReducedMotion();
  const isMobile = useIsMobile();
  const still = paused || !!reduced || isMobile;

  const sceneRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ['start start', 'end end'],
  });
  const [active, setActive] = useState(0);

  useMotionValueEvent(scrollYProgress, 'change', progress => {
    if (still) return;
    if (progress >= 0.62) setActive(3);
    else if (progress >= 0.40) setActive(2);
    else if (progress >= 0.18) setActive(1);
    else setActive(0);
  });

  const frame = architectureStageFrames[active];

  return (
    <section
      ref={sceneRef}
      id={id}
      aria-labelledby={id + '-title'}
      className={`sc-chapter sc-architecture-scene wrap ${still ? 'is-still' : ''}`}
    >
      <div className="sc-architecture-sticky">
        <div className="sc-architecture-head">
          <Reveal><span className="sc-chapter-label">{label}</span></Reveal>
          <WordPullUp id={id + '-title'} as="h2" className="sc-title" words={data.title} paused={paused} delayMultiple={0.035} />
          <Reveal><p className="sc-intro">{data.intro}</p></Reveal>
        </div>

        <div className="sc-architecture-body">
          {/* Same MacBook opening laptop mockup used in LWSA case */}
          <figure className="sc-laptop-stage">
            <div className="sc-laptop-perspective">
              <motion.div
                className="sc-laptop-lid"
                initial={still ? false : { rotateX: -85, opacity: 0 }}
                whileInView={{ rotateX: 0, opacity: 1 }}
                animate={still ? { rotateX: 0, opacity: 1 } : undefined}
                viewport={{ once: true, amount: 0.3 }}
                transition={
                  still
                    ? { duration: 0 }
                    : {
                        duration: 1.15,
                        ease: [0.16, 1, 0.3, 1],
                        opacity: { duration: 0.35 },
                      }
                }
              >
                <div className="sc-mac-browser">
                  <div className="sc-mac-bar" aria-hidden="true">
                    <span className="sc-mac-dots">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="sc-mac-nav">‹　›</span>
                    <span className="sc-mac-address">
                      {t('sicredi.com.br · landing page PJ', 'sicredi.com.br · PJ landing page', 'sicredi.com.br · landing page PJ')}
                    </span>
                    <span className="sc-mac-actions">↗　＋</span>
                  </div>
                  <div className="sc-laptop-viewport">
                    <motion.div
                      className="sc-anatomy-canvas"
                      initial={false}
                      animate={still ? { y: '0%' } : { y: frame.scrollY }}
                      transition={{ duration: still ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <img
                        className="sc-anatomy-shot"
                        src={`${media}pj-desktop.png`}
                        alt={t(
                          `Landing page PJ do Sicredi na etapa ${data.steps[active].title}`,
                          `Sicredi PJ landing page at the ${data.steps[active].title} stage`,
                          `Landing page PJ de Sicredi en la etapa ${data.steps[active].title}`,
                        )}
                      />
                      {!still && (
                        <motion.div
                          className="sc-anatomy-focus"
                          aria-hidden="true"
                          initial={false}
                          animate={{
                            top: frame.top,
                            left: frame.left,
                            width: frame.width,
                            height: frame.height,
                          }}
                          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                        />
                      )}
                    </motion.div>
                    {!still && (
                      <motion.span
                        className="sc-anatomy-scrollbar"
                        aria-hidden="true"
                        initial={false}
                        animate={{ top: `${frame.thumbTop}%` }}
                        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
                  </div>
                </div>
              </motion.div>
              <div className="sc-laptop-base" aria-hidden="true">
                <span className="sc-laptop-notch" />
              </div>
            </div>
          </figure>

          <div className="sc-architecture-steps">
            <ol>
              {data.steps.map(({ title, body }, i) => {
                const isActive = still || i === active;
                return (
                  <li key={title} className={isActive ? 'is-active' : 'is-inactive'}>
                    <span aria-hidden="true">0{i + 1}</span>
                    <div>
                      <h3>{title}</h3>
                      <p>{body}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CampaignsSection({ id, label, data }: {
  id: string;
  label: string;
  data: SicrediContent['campaigns'];
}) {
  const paused = useMotionPaused();
  const reduced = useReducedMotion();
  const isMobile = useIsMobile();
  const still = paused || !!reduced || isMobile;

  const sceneRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ['start start', 'end end'],
  });

  const [current, setCurrent] = useState(0);
  const lastBucketRef = useRef(0);

  useMotionValueEvent(scrollYProgress, 'change', progress => {
    if (still) return;
    const count = data.tabs.length;
    const bucket = count === 3
      ? (progress >= 0.62 ? 2 : progress >= 0.28 ? 1 : 0)
      : Math.min(count - 1, Math.floor(progress * count));
    if (bucket !== lastBucketRef.current) {
      lastBucketRef.current = bucket;
      setCurrent(bucket);
    }
  });

  const activeTab = data.tabs[current] ?? data.tabs[0];

  function navigate(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const next = {
      ArrowRight: (i + 1) % data.tabs.length,
      ArrowLeft: (i + data.tabs.length - 1) % data.tabs.length,
      Home: 0,
      End: data.tabs.length - 1,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setCurrent(next);
    document.getElementById('sc-tab-' + next)?.focus({ preventScroll: true });
  }

  return (
    <section
      ref={sceneRef}
      id={id}
      aria-labelledby={id + '-title'}
      className={`sc-chapter sc-sticky-scene sc-campaigns-scene wrap ${still ? 'is-still' : ''}`}
    >
      <div className="sc-sticky-viewport">
        <div className="sc-sticky-head">
          <Reveal><span className="sc-chapter-label">{label}</span></Reveal>
          <WordPullUp id={id + '-title'} as="h2" className="sc-title" words={data.title} paused={paused} delayMultiple={0.035} />
          <Reveal><p className="sc-intro">{data.intro}</p></Reveal>
        </div>

        <div className="sc-gallery">
          <div className="sc-gallery-bar">
            <div role="tablist" aria-label={label} className="sc-selectors">
              {data.tabs.map(({ name }, i) => (
                <button
                  key={name}
                  type="button"
                  role="tab"
                  id={'sc-tab-' + i}
                  className="mm-filter"
                  aria-selected={current === i}
                  aria-controls={'sc-panel-' + i}
                  tabIndex={current === i ? 0 : -1}
                  onClick={() => setCurrent(i)}
                  onKeyDown={e => navigate(e, i)}
                >
                  {name}
                </button>
              ))}
            </div>
            <div className="sc-gallery-meta" aria-live="polite">
              <div className="sc-gallery-meta-copy">
                <h3>{activeTab.name} · {activeTab.caption}</h3>
                <p>{activeTab.body}</p>
              </div>
              <span className="sc-gallery-count">0{current + 1} / 0{data.tabs.length}</span>
            </div>
          </div>

          <div className="sc-panels">
            {data.tabs.map(({ name, asset }, i) => (
              <div
                key={name}
                role="tabpanel"
                id={'sc-panel-' + i}
                aria-labelledby={'sc-tab-' + i}
                aria-hidden={current !== i}
              >
                <Landing asset={asset} name={name} active={current === i} eager={i === 0} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function MobileRecording({ asset, name, active }: { asset: string; name: string; active: boolean }) {
  const { t } = useExperience();
  const paused = useMotionPaused();
  const reduced = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const inView = useInView(wrapRef, { amount: 0.1 });
  const [failed, setFailed] = useState(false);

  const shouldPlay = active && inView && !paused && !reduced && !failed;

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (shouldPlay && !document.hidden) {
      void el.play().catch(() => { /* Poster remains visible if autoplay is blocked. */ });
    } else {
      el.pause();
    }
    const onVis = () => {
      if (!videoRef.current) return;
      if (shouldPlay && !document.hidden) void videoRef.current.play().catch(() => {});
      else videoRef.current.pause();
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, [shouldPlay]);

  return (
    <div ref={wrapRef} className="sc-mobile-layer" aria-hidden={!active}>
      {failed ? (
        <ScreenImage src={`${asset}-mobile.png`} alt={`Sicredi · ${name} mobile`} active={active} />
      ) : (
        <video
          ref={videoRef}
          src={`${media}${asset}-mobile.mp4`}
          poster={`${media}${asset}-mobile.png`}
          muted
          loop
          playsInline
          autoPlay={shouldPlay}
          preload="metadata"
          aria-label={t(
            `Gravação mobile da landing page ${name}`,
            `Mobile recording of the ${name} landing page`,
            `Grabación móvil de la landing page ${name}`,
          )}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

export function MobileSection({ id, label, data, tabs, metric }: {
  id: string;
  label: string;
  data: SicrediContent['mobile'];
  tabs: SicrediContent['campaigns']['tabs'];
  metric: ReactNode;
}) {
  const { t } = useExperience();
  const paused = useMotionPaused();
  const reduced = useReducedMotion();
  const isMobile = useIsMobile();
  const still = paused || !!reduced || isMobile;

  const sceneRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ['start start', 'end end'],
  });

  const [current, setCurrent] = useState(0);
  const lastBucketRef = useRef(0);

  useMotionValueEvent(scrollYProgress, 'change', progress => {
    if (still) return;
    const count = tabs.length;
    const bucket = count === 3
      ? (progress >= 0.62 ? 2 : progress >= 0.28 ? 1 : 0)
      : Math.min(count - 1, Math.floor(progress * count));
    if (bucket !== lastBucketRef.current) {
      lastBucketRef.current = bucket;
      setCurrent(bucket);
    }
  });

  const activeTab = tabs[current] ?? tabs[0];

  function navigate(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const next = {
      ArrowRight: (i + 1) % tabs.length,
      ArrowLeft: (i + tabs.length - 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setCurrent(next);
    document.getElementById('sc-mobile-tab-' + next)?.focus({ preventScroll: true });
  }

  return (
    <section
      ref={sceneRef}
      id={id}
      aria-labelledby={id + '-title'}
      className={`sc-chapter sc-sticky-scene sc-mobile-scene wrap ${still ? 'is-still' : ''}`}
    >
      <div className="sc-sticky-viewport">
        <div className="sc-split">
          <div>
            <Reveal><span className="sc-chapter-label">{label}</span></Reveal>
            <WordPullUp id={id + '-title'} as="h2" className="sc-title" words={data.title} paused={paused} delayMultiple={0.035} />
            <Reveal><p className="sc-intro">{data.intro}</p></Reveal>
            {metric}
          </div>

          <div className="sc-viewer">
            <PhoneFrame label={`Sicredi · ${activeTab.name}`} className="sc-phone" showTime={false}>
              <div className="sc-media-screen sc-mobile-screen" id="sc-mobile-screen">
                {tabs.map(({ name, asset }, i) =>
                  asset ? (
                    <MobileRecording key={name} asset={asset} name={name} active={current === i} />
                  ) : (
                    <div key={name} className="sc-mobile-layer" aria-hidden={current !== i}>
                      <MissingImage />
                    </div>
                  ),
                )}
              </div>
            </PhoneFrame>
            <div
              role="tablist"
              aria-label={t('Escolha a landing page mobile', 'Choose a mobile landing page', 'Elige una landing page móvil')}
              className="sc-selectors"
            >
              {tabs.map(({ name }, i) => (
                <button
                  key={name}
                  type="button"
                  role="tab"
                  id={'sc-mobile-tab-' + i}
                  className="mm-filter"
                  aria-selected={current === i}
                  aria-controls="sc-mobile-screen"
                  tabIndex={current === i ? 0 : -1}
                  onClick={() => setCurrent(i)}
                  onKeyDown={e => navigate(e, i)}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
