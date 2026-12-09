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

function ApprovedMobileHeader({
  theme,
  setTheme,
  lang,
  setLang,
  paused,
  setPaused,
  activeRoute,
  setActiveRoute,
  open,
  setOpen,
  scrolled = false,
}) {
  const t = COPY[lang]
  const cvHref = portfolio + '/' + (lang === 'en' ? 'EN_Mariana-Senciani.pdf' : 'PT_Mariana-Senciani.pdf')
  const pick = route => event => {
    event.preventDefault()
    setActiveRoute(route)
  }

  return (
    <div className="mm-mobile-viewport mm-mobile-approved">
      <header className={'mm-mp-bar ' + (scrolled ? 'is-scrolled' : '')}>
        <a href="#/" onClick={pick('/')} className="wordmark mm-mp-wordmark" aria-label="Mari Mou — início">
          mari<span>mou</span><i>✳</i>
        </a>
        <button
          type="button"
          className="compact-menu-trigger mm-mp-trigger"
          aria-label={t.menuAria}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </header>

      <div className={'mm-mp-panel ' + (open ? 'is-open' : '')} inert={!open}>
        <div className="mm-mp-panel-head">
          <a href="#/" onClick={pick('/')} className="wordmark mm-mp-panel-wordmark" aria-label="Mari Mou — início">
            mari<span>mou</span><i>✳</i>
          </a>
          <span className="mm-mp-eyebrow">Menu</span>
        </div>

        <nav className="mm-mp-nav" aria-label={t.navAria}>
          <a href="#/projetos" onClick={pick('/projetos')} aria-current={activeRoute === '/projetos' ? 'page' : undefined}>
            <span>{t.projects}</span>
            <ArrowUpRight size={15} />
          </a>
          <a href="#/sobre" onClick={pick('/sobre')} aria-current={activeRoute === '/sobre' ? 'page' : undefined}>
            <span>{t.about}</span>
            <ArrowUpRight size={15} />
          </a>
          <a href="#/contato" onClick={pick('/contato')} aria-current={activeRoute === '/contato' ? 'page' : undefined}>
            <span>{t.contact}</span>
            <ArrowUpRight size={15} />
          </a>
        </nav>

        <a className="pill primary mm-mp-cv" href={cvHref} target="_blank" rel="noreferrer" aria-label={t.cvAria}>
          {t.cv}
          <Download size={14} />
        </a>

        <div className="mm-mp-utilities">
          <details className="header-dropdown language-selector mm-mp-lang">
            <summary aria-label={t.langAria}>
              <LanguageFlag language={lang} />
              <span>{t.shortLang}</span>
              <ChevronDown size={12} />
            </summary>
            <div className="header-dropdown-panel">
              {LANG_OPTIONS.map(([code, label]) => (
                <button
                  key={code}
                  type="button"
                  lang={code}
                  className="mm-lang-option"
                  aria-pressed={lang === code}
                  onClick={event => {
                    setLang(code)
                    event.currentTarget.closest('details').open = false
                  }}
                >
                  <LanguageFlag language={code} />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </details>

          <button
            type="button"
            className="mm-mp-utility-btn"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label={theme === 'dark' ? t.light : t.dark}
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            <span>{theme === 'dark' ? t.lightShort : t.darkShort}</span>
          </button>
        </div>

        <button
          type="button"
          className="mm-mp-motion-row"
          onClick={() => setPaused(!paused)}
          aria-pressed={paused}
          aria-label={paused ? t.resume : t.pause}
        >
          <span className="mm-mp-motion-title">
            {paused ? <Play size={13} /> : <Pause size={13} />}
            <span>{t.motionLabel}</span>
          </span>
          <span className={'mm-mp-motion-pill ' + (paused ? 'is-paused' : '')}>
            <i aria-hidden="true" />
            {paused ? t.motionOff : t.motionOn}
          </span>
        </button>
      </div>
    </div>
  )
}

export function SiteHeaderShowcase() {
  const catalogTheme = useCatalogTheme()
  const [theme, setTheme] = useState(catalogTheme)
  const [lang, setLang] = useState('pt')
  const [paused, setPaused] = useState(false)
  const [scrolled, setScrolled] = useState(true)
  const [activeRoute, setActiveRoute] = useState('/projetos')
  const [mobileOpen, setMobileOpen] = useState(true)
  const headerRef = useRef(null)

  useEffect(() => setTheme(catalogTheme), [catalogTheme])
  useEffect(() => {
    const close = event => {
      if (!headerRef.current?.contains(event.target)) {
        headerRef.current?.querySelectorAll('details').forEach(el => { el.open = false })
      }
    }
    const escape = event => {
      if (event.key === 'Escape') {
        headerRef.current?.querySelectorAll('details').forEach(el => { el.open = false })
      }
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', escape)
    }
  }, [])

  const t = COPY[lang]
  const cvFile = lang === 'en' ? 'EN_Mariana-Senciani.pdf' : 'PT_Mariana-Senciani.pdf'
  const cvHref = portfolio + '/' + cvFile
  const prevent = route => event => {
    event.preventDefault()
    setActiveRoute(route)
  }

  return (
    <div className="mm-header-showcase" ref={headerRef}>
      <div className="mm-showcase-bar">
        <span className="mm-showcase-hint">Cabeçalho completo do portfólio (<code>HeaderMenu.tsx</code>) — alterna automaticamente para a versão mobile aprovada na largura Mobile.</span>
        <div className="mm-showcase-toggle" role="group" aria-label="Estado de rolagem do cabeçalho">
          <button type="button" aria-pressed={!scrolled} onClick={() => setScrolled(false)}>No topo</button>
          <button type="button" aria-pressed={scrolled} onClick={() => setScrolled(true)}>Rolado (flutuante)</button>
        </div>
      </div>

      <PortfolioPreviewSurface theme={theme} paused={paused} className="mm-siteheader-preview-surface">
        <div className="mm-siteheader-desktop-only">
          <div className="mm-siteheader-stage">
            <header className={'experience-header wrap ' + (scrolled ? 'is-scrolled' : '')}>
              <div className="header-full">
                <a href="#/" onClick={prevent('/')} className="wordmark" aria-label="Mari Mou — início">
                  mari<span>mou</span><i>✳</i>
                </a>
                <nav className="experience-nav" aria-label={t.navAria}>
                  <a href="#/projetos" onClick={prevent('/projetos')} aria-current={activeRoute === '/projetos' ? 'page' : undefined}>{t.projects}</a>
                  <a href="#/sobre" onClick={prevent('/sobre')} aria-current={activeRoute === '/sobre' ? 'page' : undefined}>{t.about}</a>
                  <a href="#/contato" onClick={prevent('/contato')} aria-current={activeRoute === '/contato' ? 'page' : undefined}>{t.contact}</a>
                </nav>
                <div className="experience-header-actions">
                  <a className="pill primary header-talk header-cv" href={cvHref} target="_blank" rel="noreferrer" aria-label={t.cvAria}>
                    {t.cv}
                    <Download size={14} />
                  </a>
                  <details className="header-dropdown language-selector">
                    <summary aria-label={t.langAria}>
                      <LanguageFlag language={lang} />
                      <ChevronDown size={11} />
                    </summary>
                    <div className="header-dropdown-panel">
                      {LANG_OPTIONS.map(([code, label]) => (
                        <button
                          key={code}
                          type="button"
                          lang={code}
                          className="mm-lang-option"
                          aria-pressed={lang === code}
                          onClick={event => {
                            setLang(code)
                            event.currentTarget.closest('details').open = false
                          }}
                        >
                          <LanguageFlag language={code} />
                          <span>{label}</span>
                        </button>
                      ))}
                    </div>
                  </details>
                  <button
                    type="button"
                    className="theme-control"
                    onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                    aria-label={theme === 'dark' ? t.light : t.dark}
                  >
                    {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                  </button>
                  <button
                    type="button"
                    className="theme-control motion-control"
                    onClick={() => setPaused(!paused)}
                    aria-pressed={paused}
                    aria-label={paused ? t.resume : t.pause}
                    title={paused ? t.resume : t.pause}
                  >
                    {paused ? <Play size={18} /> : <Pause size={18} />}
                  </button>
                </div>
              </div>
            </header>
          </div>
        </div>

        <div className="mm-siteheader-mobile-only">
          <ApprovedMobileHeader
            theme={theme}
            setTheme={setTheme}
            lang={lang}
            setLang={setLang}
            paused={paused}
            setPaused={setPaused}
            activeRoute={activeRoute}
            setActiveRoute={setActiveRoute}
            open={mobileOpen}
            setOpen={setMobileOpen}
            scrolled={scrolled}
          />
        </div>
      </PortfolioPreviewSurface>
    </div>
  )
}

export function SiteHeaderMobileShowcase() {
  const catalogTheme = useCatalogTheme()
  const [theme, setTheme] = useState(catalogTheme)
  const [lang, setLang] = useState('pt')
  const [paused, setPaused] = useState(false)
  const [activeRoute, setActiveRoute] = useState('/projetos')
  const [open, setOpen] = useState(true)

  useEffect(() => setTheme(catalogTheme), [catalogTheme])

  return (
    <div className="mm-mobile-header-showcase">
      <div className="mm-showcase-bar">
        <span className="mm-showcase-hint">Cabeçalho mobile oficial do Design System Mari Mou · clique no botão superior para abrir ou fechar o modal.</span>
        <div className="mm-showcase-toggle" role="group" aria-label="Estado do menu mobile">
          <button type="button" aria-pressed={open} onClick={() => setOpen(true)}>Menu aberto</button>
          <button type="button" aria-pressed={!open} onClick={() => setOpen(false)}>Menu fechado</button>
        </div>
      </div>

      <PortfolioPreviewSurface theme={theme} paused={paused} className="mm-mobile-frame-surface mm-mobile-single-surface">
        <ApprovedMobileHeader
          theme={theme}
          setTheme={setTheme}
          lang={lang}
          setLang={setLang}
          paused={paused}
          setPaused={setPaused}
          activeRoute={activeRoute}
          setActiveRoute={setActiveRoute}
          open={open}
          setOpen={setOpen}
        />
      </PortfolioPreviewSurface>
    </div>
  )
}
