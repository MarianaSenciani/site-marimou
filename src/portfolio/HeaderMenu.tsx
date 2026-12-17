import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { ArrowUpRight, ChevronDown, Download, Menu, Moon, Sun, X, Pause, Play } from 'lucide-react';
import { useMotionPaused } from '@/components/ui/motion-context';
import { useExperience, type Language } from './experience-context';
import { scrollToContact } from './useChapterScroll';
import posthog from '../lib/posthog.js';

function LanguageFlag({ language }: { language: Language }) {
  return <svg width="23" height="16" viewBox="0 0 30 20" aria-hidden="true" className="language-flag">
    {language === 'pt' ? <><path fill="#229447" d="M0 0h30v20H0z"/><path fill="#ffdf45" d="m15 2 12 8-12 8L3 10z"/><circle cx="15" cy="10" r="5" fill="#234493"/><path d="M10.3 8.5q5-.8 9.1 3" fill="none" stroke="white" strokeWidth="1"/></> : language === 'es' ? <><path fill="#b92435" d="M0 0h30v20H0z"/><path fill="#ffce43" d="M0 5h30v10H0z"/><path fill="#b92435" d="M8 8h3v5H8z"/></> : <><path fill="#24396a" d="M0 0h30v20H0z"/><path d="m0 0 30 20M30 0 0 20" stroke="white" strokeWidth="4"/><path d="m0 0 30 20M30 0 0 20" stroke="#cc3343" strokeWidth="1.5"/><path d="M15 0v20M0 10h30" stroke="white" strokeWidth="7"/><path d="M15 0v20M0 10h30" stroke="#cc3343" strokeWidth="4"/></>}
  </svg>;
}

export function SiteHeader({ path, onToggleMotion, motionDisabled }: { path: string; onToggleMotion: () => void; motionDisabled?: boolean }) {
  const { theme, setTheme, lang, setLang, t } = useExperience();
  const paused = useMotionPaused();
  const [menu, setMenu] = useState(false), [scrolled, setScrolled] = useState(false);
  const [mobile, setMobile] = useState(() => typeof window !== 'undefined' && window.matchMedia(MOBILE_QUERY).matches);
  useEffect(() => { const mq = window.matchMedia(MOBILE_QUERY); const sync = () => { setMobile(mq.matches); if (!mq.matches) setMenu(false); }; sync(); mq.addEventListener('change', sync); return () => mq.removeEventListener('change', sync); }, []);
  const handleContactClick = (e: React.MouseEvent) => {
    setMenu(false);
    if (path === '/') {
      e.preventDefault();
      window.history.pushState({}, '', '/#contato');
      scrollToContact();
    } else {
      sessionStorage.setItem('scroll-contato-easein', 'true');
    }
  };
  const ref = useRef<HTMLElement>(null);
  useEffect(() => { const scroll = () => setScrolled(scrollY > 48); scroll(); window.addEventListener('scroll', scroll, { passive: true }); return () => window.removeEventListener('scroll', scroll); }, []);
  useEffect(() => setMenu(false), [path]);
  useEffect(() => {
    const close = (event: PointerEvent) => { if (!ref.current?.contains(event.target as Node)) { setMenu(false); ref.current?.querySelectorAll('details').forEach(el => el.open = false); } };
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') { setMenu(false); ref.current?.querySelectorAll('details').forEach(el => el.open = false); } };
    document.addEventListener('pointerdown', close); document.addEventListener('keydown', escape);
    return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', escape); };
  }, []);

  const cvFile = lang === 'en' ? 'EN_Mariana-Senciani.pdf' : 'PT_Mariana-Senciani.pdf';
  const cvHref = import.meta.env.DEV ? `/api/cv/pdf?lang=${lang}` : `/${cvFile}`;

  const handleThemeToggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    posthog.capture('theme_changed', { theme: nextTheme });
    const doc = document as Document & {
      startViewTransition?: (callback: () => void) => { ready: Promise<void> };
    };
    const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || reduced || !doc.startViewTransition) {
      setTheme(nextTheme);
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.width > 0 ? rect.left + rect.width / 2 : window.innerWidth - 36;
    const y = rect.height > 0 ? rect.top + rect.height / 2 : 36;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );
    const transition = doc.startViewTransition(() => {
      flushSync(() => setTheme(nextTheme));
    });
    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 950,
            easing: 'cubic-bezier(0.37, 0, 0.2, 1)',
            fill: 'both',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      })
      .catch(() => {});
  };

  const cvLabel = t('Baixar currículo', 'Download CV', 'Descargar CV');
  const cvAria = t('Baixar currículo de Mariana Senciani em PDF', 'Download Mariana Senciani’s résumé (PDF)', 'Descargar currículum de Mariana Senciani en PDF');
  const motionAria = paused ? t('Retomar motions e animações', 'Resume motion & animations', 'Reanudar animaciones') : t('Pausar motions e animações', 'Pause motion & animations', 'Pausar animaciones');
  const themeAria = theme === 'dark' ? t('Ativar tema claro', 'Use light theme', 'Activar tema claro') : t('Ativar tema escuro', 'Use dark theme', 'Activar tema oscuro');
  const langCodes: Language[] = ['pt', 'en', 'es'];
  const nav = (mobile: boolean) => {
    const close = () => setMenu(false);
    const arrow = mobile ? <ArrowUpRight size={16} aria-hidden="true" /> : null;
    return <>
      <a href="/projetos" onClick={close} aria-current={path.startsWith('/projetos') ? 'page' : undefined}><span>{t('Projetos', 'Projects', 'Proyectos')}</span>{arrow}</a>
      <a href="/sobre" onClick={close} aria-current={path === '/sobre' ? 'page' : undefined}><span>{t('Sobre mim', 'About me', 'Sobre mí')}</span>{arrow}</a>
      <a href="/#contato" onClick={handleContactClick}><span>{t('Contato', 'Contact', 'Contacto')}</span>{arrow}</a>
    </>;
  };
  const brand = <a href="/" className="mm-site-header__brand" aria-label="Mari Mou — início"><b>mari</b><span>mou</span><i aria-hidden="true">✳</i></a>;

  return <header ref={ref} className={`mm-site-header ${mobile ? 'is-mobile' : ''} ${scrolled ? 'is-floating' : ''} ${menu ? 'is-menu-open' : ''}`}>
    <div className="mm-site-header__bar">
      {brand}
      <div className="mm-site-header__center">
        <nav className="mm-site-header__nav" aria-label={t('Navegação principal', 'Main navigation', 'Navegación principal')}>{nav(false)}</nav>
        <a className="mm-site-header__cv" href={cvHref} download={cvFile} onClick={() => posthog.capture('cv_downloaded', { location: 'header', language: lang })} aria-label={cvAria}><Download size={15} aria-hidden="true" />{cvLabel}</a>
      </div>
      <div className="mm-site-header__utilities">
        <details className="mm-site-header__lang">
          <summary aria-label={t('Selecionar idioma', 'Select language', 'Elegir idioma')}>{LANG_CHIP[lang]}<ChevronDown size={12} aria-hidden="true" /></summary>
          <div className="mm-site-header__lang-panel">{langCodes.map(code => <button key={code} type="button" lang={code} aria-pressed={lang === code} onClick={event => { posthog.capture('language_changed', { language: code, previous_language: lang, source: 'language_menu' }); setLang(code); event.currentTarget.closest('details')!.open = false; }}><LanguageFlag language={code} /><span>{LANG_NAME[code]}</span></button>)}</div>
        </details>
        <button type="button" className="mm-site-header__icon" onClick={handleThemeToggle} aria-label={themeAria} title={themeAria}>{theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}</button>
        <button type="button" className="mm-site-header__icon" onClick={onToggleMotion} aria-pressed={paused} aria-label={motionAria} title={motionAria}>{paused ? <Play size={15} /> : <Pause size={15} />}</button>
      </div>
      <button type="button" className="mm-site-header__menu-trigger" aria-label={t('Menu de navegação', 'Navigation menu', 'Menú de navegación')} aria-expanded={menu} aria-controls="mm-site-header-menu" onClick={() => setMenu(!menu)}><Menu size={15} aria-hidden="true" /><span>Menu</span></button>
    </div>
    <div id="mm-site-header-menu" className="mm-site-header__menu" {...(!menu ? { inert: '' } : {})}>
      <div className="mm-site-header__menu-head">
        {brand}
        <button type="button" className="mm-site-header__icon is-outlined" aria-label={t('Fechar menu', 'Close menu', 'Cerrar menú')} onClick={() => setMenu(false)}><X size={15} /></button>
      </div>
      <nav className="mm-site-header__menu-nav" aria-label={t('Explorar o site', 'Explore the site', 'Explorar el sitio')}>{nav(true)}</nav>
      <a className="mm-site-header__cv is-block" href={cvHref} download={cvFile} onClick={() => { posthog.capture('cv_downloaded', { location: 'mobile_menu', language: lang }); setMenu(false); }} aria-label={cvAria}><Download size={17} aria-hidden="true" />{cvLabel}</a>
      <div className="mm-site-header__menu-status">
        <p>
          <button type="button" onClick={() => { const next = langCodes[(langCodes.indexOf(lang) + 1) % langCodes.length]; posthog.capture('language_changed', { language: next, previous_language: lang, source: 'mobile_menu' }); setLang(next); }} aria-label={t('Trocar idioma', 'Change language', 'Cambiar idioma')}>{lang.toUpperCase()}</button>
          <span aria-hidden="true"> · </span>
          <button type="button" onClick={handleThemeToggle} aria-label={themeAria}>{t('Tema', 'Theme', 'Tema')}</button>
          <span aria-hidden="true"> · </span>
          <span>{t('Animações', 'Animations', 'Animaciones')}: {paused ? t('Pausadas', 'Paused', 'Pausadas') : t('Ativas', 'Active', 'Activas')}</span>
        </p>
        <button type="button" className="mm-site-header__icon" onClick={onToggleMotion} aria-pressed={paused} aria-label={motionAria} title={motionAria}>{paused ? <Play size={15} /> : <Pause size={15} />}</button>
      </div>
    </div>
  </header>;
}

const MOBILE_QUERY = '(max-width: 959px)';
const LANG_CHIP: Record<Language, string> = { pt: 'BR · PT', en: 'UK · EN', es: 'ES · ES' };
const LANG_NAME: Record<Language, string> = { pt: 'Português', en: 'English', es: 'Español' };
