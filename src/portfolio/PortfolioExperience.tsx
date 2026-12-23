import { useEffect, useLayoutEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { useChapterScroll, scrollToContact } from './useChapterScroll';
import { ArrowUp } from './ds-icons';
import { MotionPreference } from '@/components/ui/motion-context';
import { ExperienceContext, type Language, type Theme } from './experience-context';
import { HeroExperience } from './HeroExperience';
import { FeaturedProjects, WorkProcess, BeyondDeliverables, Recommendations } from './HomeSections';
import { SiteHeader, SiteFooter, ContactSection } from './SiteChrome';
import { AboutExperience } from './AboutExperience';
import { PublicProjects, PublicCase } from './PublicProjects';
import { MariChat } from './MariChat';
import { AmbientGrid } from './AmbientGrid';

const readPreference = (key: string) => { try { return localStorage.getItem(key); } catch { return null; } };

function BackToTopButton({ lang, onClick }: { lang: Language; onClick: () => void }) {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const change = () => {
      const next = window.scrollY > 550;
      setShowTop(prev => prev === next ? prev : next);
    };
    window.addEventListener('scroll', change, { passive: true });
    change();
    return () => window.removeEventListener('scroll', change);
  }, []);
  if (!showTop) return null;
  return <button className="experience-back-top" aria-label={({ pt: 'Voltar ao topo', en: 'Back to top', es: 'Volver arriba' })[lang]} onClick={onClick}><ArrowUp size={18} /></button>;
}

export default function PortfolioExperience({ path }: { path: string }) {
  const [lang, setLang] = useState<Language>(() => { const stored = readPreference('mari-language'); return stored === 'en' || stored === 'es' ? stored : 'pt'; });
  const [theme, setTheme] = useState<Theme>(() => readPreference('mari-theme') === 'light' ? 'light' : 'dark');
  const [hero, setHero] = useState(1);
  const [paused, setPaused] = useState<boolean>(() => { const stored = readPreference('mari-motion-paused'); if (stored !== null) return stored === 'true'; return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches; });
  const [heroVisible, setHeroVisible] = useState(true);
  const scrollToTop = useChapterScroll(path === '/' || path === '/sobre', paused);
  useEffect(() => { const media = matchMedia('(prefers-reduced-motion: reduce)'); const change = () => { if (readPreference('mari-motion-paused') === null) setPaused(media.matches); }; media.addEventListener('change', change); return () => media.removeEventListener('change', change); }, []);
  useLayoutEffect(() => { try { localStorage.setItem('mari-language', lang); localStorage.setItem('mari-theme', theme); localStorage.setItem('mari-motion-paused', String(paused)); } catch { /* Preferences remain available for this visit. */ } document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang; document.documentElement.style.colorScheme = theme; document.documentElement.classList.toggle('dark', theme === 'dark'); document.documentElement.classList.toggle('motion-paused', paused); document.body.style.backgroundColor = theme === 'dark' ? '#1b1d15' : '#f5f6ee'; }, [lang, theme, paused]);
  useEffect(() => {
    if (path === '/' && (window.location.hash === '#contato' || sessionStorage.getItem('scroll-contato-easein'))) {
      sessionStorage.removeItem('scroll-contato-easein');
      const timer = setTimeout(() => scrollToContact(), 300);
      return () => clearTimeout(timer);
    }
  }, [path]);
  useEffect(() => { const pick = (pt: string, en: string, es: string) => ({ pt, en, es })[lang]; document.title = `${path === '/projetos/sicredi' ? pick('Sicredi Centro-Norte · pesquisa e experiência digital', 'Sicredi Centro-Norte · research and digital experience', 'Sicredi Centro-Norte · investigación y experiencia digital') : path === '/projetos/lwsa' ? pick('LWSA · estratégia de marca', 'LWSA · brand strategy', 'LWSA · estrategia de marca') : path === '/projetos/livo' ? pick('LIVO · fluxo de compra e análise heurística', 'LIVO · purchase flow and heuristic analysis', 'LIVO · flujo de compra y análisis heurístico') : path === '/sobre' ? pick('Sobre Mariana', 'About Mariana', 'Sobre Mariana') : path.startsWith('/projetos') ? pick('Projetos', 'Projects', 'Proyectos') : 'Product Designer & Product Owner'} — Mari Mou`; if (path === '/') setHeroVisible(true); }, [path, lang]);
  return <ExperienceContext.Provider value={{ lang, setLang, theme, setTheme, hero, setHero }}><MotionPreference.Provider value={paused}><MotionConfig reducedMotion={paused ? 'always' : 'user'}><div className={`portfolio-site experience-site ${paused ? 'motion-paused' : ''}`} data-theme={theme}>
    <AmbientGrid /><a href="#main-content" className="skip-link">{({ pt: 'Pular para o conteúdo', en: 'Skip to content', es: 'Saltar al contenido' })[lang]}</a><SiteHeader path={path} onToggleMotion={() => setPaused(!paused)} />
    {path === '/' ? <main id="main-content"><HeroExperience onVisibility={setHeroVisible} /><div id="explorar" className="projects-viewport"><FeaturedProjects /></div><WorkProcess /><BeyondDeliverables /><Recommendations /><ContactSection /></main>
      : path === '/sobre' ? <AboutExperience /> : path === '/projetos' ? <PublicProjects /> : path.startsWith('/projetos/') ? <PublicCase key={path} id={decodeURIComponent(path.split('/')[2])} /> : <main id="main-content" className="public-page-heading wrap"><h1>404</h1><a href="/">{({ pt: 'Voltar ao início', en: 'Back home', es: 'Volver al inicio' })[lang]}</a></main>}
    <SiteFooter /><MariChat visible={path !== '/' || !heroVisible} />
    <BackToTopButton lang={lang} onClick={scrollToTop} />
  </div></MotionConfig></MotionPreference.Provider></ExperienceContext.Provider>;
}
