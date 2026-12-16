import React, { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronDown, Download, Menu, Moon, Pause, Play, Sun, X } from 'lucide-react'
import { PortfolioPreviewSurface, useCatalogTheme } from './PublicExamples'
import { portfolio } from './portfolio-data'

function LanguageFlag({ language }) {
  return (
    <svg width="23" height="16" viewBox="0 0 30 20" aria-hidden="true" className="language-flag">
      {language === 'pt' ? (
        <>
          <path fill="#229447" d="M0 0h30v20H0z" />
          <path fill="#ffdf45" d="m15 2 12 8-12 8L3 10z" />
          <circle cx="15" cy="10" r="5" fill="#234493" />
          <path d="M10.3 8.5q5-.8 9.1 3" fill="none" stroke="white" strokeWidth="1" />
        </>
      ) : language === 'es' ? (
        <>
          <path fill="#b92435" d="M0 0h30v20H0z" />
          <path fill="#ffce43" d="M0 5h30v10H0z" />
          <path fill="#b92435" d="M8 8h3v5H8z" />
        </>
      ) : (
        <>
          <path fill="#24396a" d="M0 0h30v20H0z" />
          <path d="m0 0 30 20M30 0 0 20" stroke="white" strokeWidth="4" />
          <path d="m0 0 30 20M30 0 0 20" stroke="#cc3343" strokeWidth="1.5" />
          <path d="M15 0v20M0 10h30" stroke="white" strokeWidth="7" />
          <path d="M15 0v20M0 10h30" stroke="#cc3343" strokeWidth="4" />
        </>
      )}
    </svg>
  )
}

const COPY = {
  pt: {
    theme: 'Tema',
    closeAria: 'Fechar menu',
    cycleLang: 'Trocar idioma',
    exploreAria: 'Explorar o site',
    projects: 'Projetos',
    about: 'Sobre mim',
    contact: 'Contato',
    cv: 'Baixar currículo',
    cvAria: 'Baixar currículo de Mariana Senciani em PDF',
    langAria: 'Selecionar idioma',
    light: 'Ativar tema claro',
    dark: 'Ativar tema escuro',
    lightShort: 'Tema claro',
    darkShort: 'Tema escuro',
    pause: 'Pausar motions e animações',
    resume: 'Retomar animações',
    motionLabel: 'Animações',
    motionOn: 'Ativas',
    motionOff: 'Pausadas',
    navAria: 'Navegação principal',
    menuAria: 'Menu de navegação',
    shortLang: 'PT',
  },
  en: {
    theme: 'Theme',
    closeAria: 'Close menu',
    cycleLang: 'Change language',
    exploreAria: 'Explore the site',
    projects: 'Projects',
    about: 'About me',
    contact: 'Contact',
    cv: 'Download CV',
    cvAria: "Download Mariana Senciani's résumé (PDF)",
    langAria: 'Select language',
    light: 'Use light theme',
    dark: 'Use dark theme',
    lightShort: 'Light theme',
    darkShort: 'Dark theme',
    pause: 'Pause motion & animations',
    resume: 'Resume animations',
    motionLabel: 'Animations',
    motionOn: 'Active',
    motionOff: 'Paused',
    navAria: 'Main navigation',
    menuAria: 'Navigation menu',
    shortLang: 'EN',
  },
  es: {
    theme: 'Tema',
    closeAria: 'Cerrar menú',
    cycleLang: 'Cambiar idioma',
    exploreAria: 'Explorar el sitio',
    projects: 'Proyectos',
    about: 'Sobre mí',
    contact: 'Contacto',
    cv: 'Descargar CV',
    cvAria: 'Descargar currículum de Mariana Senciani en PDF',
    langAria: 'Elegir idioma',
    light: 'Activar tema claro',
    dark: 'Activar tema oscuro',
    lightShort: 'Tema claro',
    darkShort: 'Tema oscuro',
    pause: 'Pausar animaciones',
    resume: 'Reanudar animaciones',
    motionLabel: 'Animaciones',
    motionOn: 'Activas',
    motionOff: 'Pausadas',
    navAria: 'Navegación principal',
    menuAria: 'Menú de navegación',
    shortLang: 'ES',
  },
}

const LANG_OPTIONS = [
  ['pt', 'Português'],
  ['en', 'English'],
  ['es', 'Español'],
]
const LANG_CODES = LANG_OPTIONS.map(([code]) => code)
// Chip do seletor de idioma, como no Figma ("BR · PT")
const LANG_CHIP = { pt: 'BR · PT', en: 'UK · EN', es: 'ES · ES' }

/* Mesma marcação de src/portfolio/HeaderMenu.tsx e o mesmo CSS (site-header.css).
   variant: 'desktop' | 'mobile'. floating: Desktop Floating / barra mobile com sombra. */
function MmSiteHeader({ variant = 'desktop', floating = false, menuOpen = false, setMenuOpen = () => {}, theme, setTheme, lang, setLang, paused, setPaused, activeRoute, setActiveRoute }) {
  const t = COPY[lang]
  const mobile = variant === 'mobile'
  const cvFile = lang === 'en' ? 'EN_Mariana-Senciani.pdf' : 'PT_Mariana-Senciani.pdf'
  const cvHref = portfolio + '/' + cvFile
  const pick = route => event => { event.preventDefault(); setActiveRoute(route) }
  const themeAria = theme === 'dark' ? t.light : t.dark
  const motionAria = paused ? t.resume : t.pause
  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark')
  const brand = <a href="#/" onClick={pick('/')} className="mm-site-header__brand" aria-label="Mari Mou — início"><b>mari</b><span>mou</span><i aria-hidden="true">✳</i></a>
  const nav = withArrow => [['/projetos', t.projects], ['/sobre', t.about], ['/contato', t.contact]].map(([route, label]) => (
    <a key={route} href={'#' + route} onClick={pick(route)} aria-current={activeRoute === route ? 'page' : undefined}>
      <span>{label}</span>{withArrow && <ArrowUpRight size={16} aria-hidden="true" />}
    </a>
  ))
  const motionButton = <button type="button" className="mm-site-header__icon" onClick={() => setPaused(!paused)} aria-pressed={paused} aria-label={motionAria} title={motionAria}>{paused ? <Play size={15} /> : <Pause size={15} />}</button>

  return (
    <header className={['mm-site-header', mobile && 'is-mobile', floating && 'is-floating', mobile && menuOpen && 'is-menu-open'].filter(Boolean).join(' ')}>
      <div className="mm-site-header__bar">
        {brand}
        <div className="mm-site-header__center">
          <nav className="mm-site-header__nav" aria-label={t.navAria}>{nav(false)}</nav>
          <a className="mm-site-header__cv" href={cvHref} target="_blank" rel="noreferrer" aria-label={t.cvAria}><Download size={15} aria-hidden="true" />{t.cv}</a>
        </div>
        <div className="mm-site-header__utilities">
          <details className="mm-site-header__lang">
            <summary aria-label={t.langAria}>{LANG_CHIP[lang]}<ChevronDown size={12} aria-hidden="true" /></summary>
            <div className="mm-site-header__lang-panel">
              {LANG_OPTIONS.map(([code, label]) => (
                <button key={code} type="button" lang={code} aria-pressed={lang === code} onClick={event => { setLang(code); event.currentTarget.closest('details').open = false }}>
                  <LanguageFlag language={code} /><span>{label}</span>
                </button>
              ))}
            </div>
          </details>
          <button type="button" className="mm-site-header__icon" onClick={toggleTheme} aria-label={themeAria} title={themeAria}>{theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}</button>
          {motionButton}
        </div>
        <button type="button" className="mm-site-header__menu-trigger" aria-label={t.menuAria} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><Menu size={15} aria-hidden="true" /><span>Menu</span></button>
      </div>
      {mobile && (
        <div className="mm-site-header__menu" inert={!menuOpen ? '' : undefined}>
          <div className="mm-site-header__menu-head">
            {brand}
            <button type="button" className="mm-site-header__icon is-outlined" aria-label={t.closeAria} onClick={() => setMenuOpen(false)}><X size={15} /></button>
          </div>
          <nav className="mm-site-header__menu-nav" aria-label={t.exploreAria}>{nav(true)}</nav>
          <a className="mm-site-header__cv is-block" href={cvHref} target="_blank" rel="noreferrer" aria-label={t.cvAria}><Download size={17} aria-hidden="true" />{t.cv}</a>
          <div className="mm-site-header__menu-status">
            <p>
              <button type="button" onClick={() => setLang(LANG_CODES[(LANG_CODES.indexOf(lang) + 1) % LANG_CODES.length])} aria-label={t.cycleLang}>{t.shortLang}</button>
              <span aria-hidden="true"> · </span>
              <button type="button" onClick={toggleTheme} aria-label={themeAria}>{t.theme}</button>
              <span aria-hidden="true"> · </span>
              <span>{t.motionLabel}: {paused ? t.motionOff : t.motionOn}</span>
            </p>
            {motionButton}
          </div>
        </div>
      )}
    </header>
  )
}

/* Palco desktop: o header é desenhado em 1280 px (layout/content) e reduzido para caber no catálogo. */
const DESKTOP_FRAME = 1280
function ScaledDesktopStage({ children }) {
  const outer = useRef(null)
  const [scale, setScale] = useState(1)
  useEffect(() => {
    const el = outer.current
    if (!el) return
    const sync = () => setScale(Math.min(1, el.clientWidth / DESKTOP_FRAME))
    sync()
    const ro = new ResizeObserver(sync)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return (
    <div className="mm-siteheader-stage" ref={outer} style={{ height: 236 * scale }}>
      <div className="mm-siteheader-frame" style={{ width: DESKTOP_FRAME, transform: `scale(${scale})` }}>{children}</div>
    </div>
  )
}

function useHeaderState() {
  const catalogTheme = useCatalogTheme()
  const [theme, setTheme] = useState(catalogTheme)
  const [lang, setLang] = useState('pt')
  const [paused, setPaused] = useState(false)
  const [activeRoute, setActiveRoute] = useState('/projetos')
  useEffect(() => setTheme(catalogTheme), [catalogTheme])
  return { theme, setTheme, lang, setLang, paused, setPaused, activeRoute, setActiveRoute }
}

function useCloseDetailsOutside(ref) {
  useEffect(() => {
    const closeAll = () => ref.current?.querySelectorAll('details').forEach(el => { el.open = false })
    const close = event => { if (!ref.current?.contains(event.target)) closeAll() }
    const escape = event => { if (event.key === 'Escape') closeAll() }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', escape)
    return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', escape) }
  }, [ref])
}

export function SiteHeaderShowcase() {
  const state = useHeaderState()
  const [floating, setFloating] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const ref = useRef(null)
  useCloseDetailsOutside(ref)

  return (
    <div className="mm-header-showcase" ref={ref}>
      <div className="mm-showcase-bar">
        <span className="mm-showcase-hint">Mesmo componente do portfólio (<code>HeaderMenu.tsx</code> + <code>site-header.css</code>), conforme o Figma SiteHeader. Na largura Mobile, mostra a barra mobile.</span>
        <div className="mm-showcase-toggle" role="group" aria-label="Variante do cabeçalho">
          <button type="button" aria-pressed={!floating} onClick={() => setFloating(false)}>Desktop · Top</button>
          <button type="button" aria-pressed={floating} onClick={() => setFloating(true)}>Desktop · Floating</button>
        </div>
      </div>

      <PortfolioPreviewSurface theme={state.theme} paused={state.paused} className="mm-siteheader-preview-surface">
        <div className="mm-siteheader-desktop-only">
          <ScaledDesktopStage>
            <MmSiteHeader variant="desktop" floating={floating} {...state} />
          </ScaledDesktopStage>
        </div>
        <div className="mm-siteheader-mobile-only">
          <div className="mm-mobile-viewport">
            <MmSiteHeader variant="mobile" floating={floating} menuOpen={mobileOpen} setMenuOpen={setMobileOpen} {...state} />
          </div>
        </div>
      </PortfolioPreviewSurface>
    </div>
  )
}

export function SiteHeaderMobileShowcase() {
  const state = useHeaderState()
  const [open, setOpen] = useState(true)
  const ref = useRef(null)
  useCloseDetailsOutside(ref)

  return (
    <div className="mm-mobile-header-showcase" ref={ref}>
      <div className="mm-showcase-bar">
        <span className="mm-showcase-hint">Cabeçalho mobile do Figma (Mobile Bar e Mobile Menu Open) · use o botão Menu para abrir ou fechar.</span>
        <div className="mm-showcase-toggle" role="group" aria-label="Estado do menu mobile">
          <button type="button" aria-pressed={!open} onClick={() => setOpen(false)}>Mobile · Bar</button>
          <button type="button" aria-pressed={open} onClick={() => setOpen(true)}>Mobile · Menu Open</button>
        </div>
      </div>

      <PortfolioPreviewSurface theme={state.theme} paused={state.paused} className="mm-mobile-frame-surface mm-mobile-single-surface">
        <div className="mm-mobile-viewport">
          <MmSiteHeader variant="mobile" menuOpen={open} setMenuOpen={setOpen} {...state} />
        </div>
      </PortfolioPreviewSurface>
    </div>
  )
}
