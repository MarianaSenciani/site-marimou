import { useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ProgressiveCarousel } from '@/components/ui/progressive-carousel';
import { useMotionPaused } from '@/components/ui/motion-context';
import { CaseHero, CaseHighlights, CaseOverview, CaseReading, CasePrinciple, CaseReflection, CaseNext, type CaseChapter } from './CaseLayout';
import { CaseCard, Chapter, DecisionCard, List, Progress, Roadmap } from './CaseBlocks';
import { useExperience } from './experience-context';
import { ArrowUpRight, Pause, Play } from './ds-icons';
import { LwsaHeroPhoto } from './LwsaHeroPhoto';
import { LwsaEcosystem } from './LwsaEcosystem';
import { LwsaLaptopViewer } from './LwsaMedia';
import { LogoEvolution } from './LogoEvolution';
import { BrandSystem } from './BrandSystem';
import { BrandShowcase } from './BrandShowcase';
import { lwsaContent } from './lwsa-content';
import { useCaseMotion } from './useCaseMotion';
import './lwsa-case.css';

export function LwsaCase() {
  const { lang, t } = useExperience();
  const data = lwsaContent(t);
  const { hero, chapters, management, criteria, quote, press } = data;
  const paused = useMotionPaused(), reduced = useReducedMotion();
  const still = paused || !!reduced;
  const [stopArticle, setStopArticle] = useState(false);
  const root = useRef<HTMLElement>(null);
  useCaseMotion(root, still, lang);
  const links: CaseChapter[] = chapters.map(({ label, id }, i) => [`0${i + 1} - ${label}`, id]);
  const chapter = (i: number) => ({ chapter: links[i], data: chapters[i] });

  // The sicredi-case class supplies the portfolio's approved chapter and card styles.
  return <main ref={root} id="main-content" className="project-case sicredi-case lwsa-case" lang={lang === 'pt' ? 'pt-BR' : lang}>
    <Progress />
    <CaseHero name={hero.name} title={hero.title} subtitle={hero.subtitle}
      highlights={<CaseHighlights items={hero.highlights} />} visual={<LwsaHeroPhoto />} />
    <CaseOverview facts={data.facts} challenge={hero.challenge} contribution={hero.contribution} approach={hero.approach} />
    <CaseReading chapters={links}>
      <Chapter {...chapter(0)}><Roadmap phases={data.phases} /></Chapter>
      <Chapter {...chapter(1)}>
        <div className={management.length === 3 ? 'sc-grid sc-three' : 'sc-grid'}>
          {management.map(([heading, text]) => <CaseCard key={heading}><h3>{heading}</h3><p>{text}</p></CaseCard>)}
        </div>
      </Chapter>
      <Chapter {...chapter(2)}><LwsaEcosystem /></Chapter>
      <Chapter {...chapter(3)}>
        <div className="sc-grid sc-three">
          {criteria.map(([heading, text]) => <CaseCard key={heading}><h3>{heading}</h3><p>{text}</p></CaseCard>)}
        </div>
        <DecisionCard option={data.choice} badge={data.badge} />
      </Chapter>
      <CasePrinciple id="lwsa-quote" segments={quote.map((text, i) => ({ text, highlight: i === 1 || i === 3 }))} />
      <Chapter {...chapter(4)}><LogoEvolution copy={data.evolution} /></Chapter>
      <Chapter {...chapter(5)}><BrandSystem copy={data.system} /></Chapter>
      <Chapter {...chapter(6)}>
        <ProgressiveCarousel fullScreen items={data.photos} label={chapters[6].title} />
        <BrandShowcase copy={data.showcase} />
      </Chapter>
      <Chapter {...chapter(7)}>
        <LwsaLaptopViewer paused={still || stopArticle} t={t} />
        {!still && <button type="button" className="mm-filter lw-article-control" onClick={() => setStopArticle(!stopArticle)}>
          {stopArticle ? <Play size={16} /> : <Pause size={16} />}
          {stopArticle ? t('Continuar rolagem', 'Resume scrolling', 'Continuar desplazamiento') : t('Pausar rolagem', 'Pause scrolling', 'Pausar desplazamiento')}
        </button>}
        <div className="sc-grid sc-three lw-press">
          {press.map(({outlet, date, title, url}) => <CaseCard key={outlet}>
            <small>{outlet}{date && ' · ' + date}</small>
            <h3>{title}</h3>
            <a href={url} target="_blank" rel="noreferrer" aria-label={t('Ler matéria', 'Read article', 'Leer artículo') + ' · ' + outlet}>
              {t('Ler matéria', 'Read article', 'Leer artículo')} <ArrowUpRight size={16} />
            </a>
          </CaseCard>)}
        </div>
      </Chapter>
      <CaseReflection title={t('O que eu levo deste projeto', 'What I take away from this project', 'Lo que me llevo de este proyecto')}>
        <h3>{data.lead}</h3><List items={data.takeaways} />
      </CaseReflection>
      <CaseNext href="/projetos/livo" label={t('Próximo case · LIVO', 'Next case · LIVO', 'Siguiente caso · LIVO')} />
    </CaseReading>
  </main>;
}
