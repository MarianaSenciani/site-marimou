import { useEffect, useRef, useState, type ReactNode } from 'react';
import { animate, motion, useInView, useReducedMotion, useScroll } from 'framer-motion';
import { Card } from '../../Design System/src/components/ui/card';
import { Reveal } from '@/components/ui/reveal';
import { WordPullUp } from '@/components/ui/word-pull-up';
import { useMotionPaused } from '@/components/ui/motion-context';
import { ArrowRight, ArrowUpRight } from './ds-icons';
import { CaseHero, CaseNext, CaseOverview, CasePrinciple, CaseReading, type CaseChapter } from './CaseLayout';
import { useExperience } from './experience-context';
import { Architecture, CampaignsSection, HeroVisual, MobileSection } from './SicrediMedia';
import { sicrediContent, type SicrediContent } from './sicredi-content';
import '../../Design System/src/case-components.css';
import './sicredi-case.css';

const media = '/assets/cases/sicredi/';

function Progress() {
  const { scrollYProgress } = useScroll();
  return <motion.div aria-hidden="true" className="sc-progress" style={{ scaleX: scrollYProgress }} />;
}

function Metric({ metric, count = false, period = false }: {
  metric: SicrediContent['metrics'][number]; count?: boolean; period?: boolean;
}) {
  const { value, label } = metric;
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref, { once: true });
  const paused = useMotionPaused(), reduced = useReducedMotion();
  const [display, setDisplay] = useState(value);
  useEffect(() => {
    setDisplay(value);
    if (!count || !visible || paused || reduced || !ref.current) return;
    const duration = parseFloat(getComputedStyle(ref.current).getPropertyValue('--mm-motion-counter')) / 1000;
    const target = Number(value.replace(/\D/g, ''));
    const format = new Intl.NumberFormat(value.includes(',') ? 'en' : 'pt-BR');
    const animation = animate(0, target, {
      duration, ease: 'easeOut',
      onUpdate: n => setDisplay(value.replace(/[\d.,]+/, format.format(Math.round(n)))),
      onComplete: () => setDisplay(value),
    });
    return () => animation.stop();
  }, [value, visible, paused, reduced, count]);
  return <div className="sc-stat">
    <strong ref={ref} aria-label={value}><span aria-hidden="true">{display}</span></strong>
    <p>{label}</p>
    {period && <span>{metric.period}</span>}
  </div>;
}

function CaseCard({ children, selected = false, className = '' }: { children: ReactNode; selected?: boolean; className?: string }) {
  return <Card as="article" className={`mm-card ${className}`.trim()} data-selected={selected}>{children}</Card>;
}

function List({ items, sign }: { items: string[]; sign?: '+' | '−' }) {
  return <ul className="sc-list">{items.map(item => <li key={item}>
    <span aria-hidden="true" data-negative={sign === '−'}>{sign ?? '•'}</span>{item}
  </li>)}</ul>;
}

function Chapter({ chapter, data, children, aside }: {
  chapter: CaseChapter; data: { title: string; intro: string }; children: ReactNode; aside?: ReactNode;
}) {
  const paused = useMotionPaused();
  const [label, id] = chapter;
  const content = <>
    <Reveal><span className="sc-chapter-label">{label}</span></Reveal>
    <WordPullUp id={id + '-title'} as="h2" className="sc-title" words={data.title} paused={paused} delayMultiple={0.035} />
    <Reveal><p className="sc-intro">{data.intro}</p></Reveal>
  </>;
  return <section id={id} aria-labelledby={id + '-title'} className="sc-chapter wrap">
    {aside ? <div className="sc-split"><div>{content}{children}</div>{aside}</div> : <>{content}{children}</>}
  </section>;
}

function Roadmap({ phases }: { phases: SicrediContent['roadmap']['phases'] }) {
  const paused = useMotionPaused();
  const reduced = useReducedMotion();
  const still = paused || !!reduced;

  return (
    <div className="sc-grid sc-three sc-timeline">
      {phases.map((phase, i) => (
        <motion.div
          className="sc-phase"
          key={phase.when}
          initial={still ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          animate={still ? { opacity: 1, y: 0 } : undefined}
          viewport={{ once: true, amount: 0.25 }}
          transition={
            still
              ? { duration: 0 }
              : {
                  duration: 0.55,
                  delay: i * 0.28,
                  ease: [0.22, 1, 0.36, 1],
                }
          }
        >
          <div className="sc-date">{phase.when}</div>
          <CaseCard>
            <h3>{phase.title}</h3>
            <p>{phase.description}</p>
            <List items={phase.steps} />
          </CaseCard>
        </motion.div>
      ))}
    </div>
  );
}

function PersonaAvatar({ photo, name, initials }: { photo: string; name: string; initials: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="sc-persona-photo">
      {!failed ? (
        <img src={`${media}${photo}`} alt={name} loading="lazy" onError={() => setFailed(true)} />
      ) : (
        <span aria-hidden="true">{initials}</span>
      )}
    </div>
  );
}

function Research({ research }: { research: SicrediContent['research'] }) {
  const { t } = useExperience();
  const [count, ...participants] = research.participants.split(' ');
  return <>
    <Reveal className="sc-research">
      <div><strong>{count}</strong><p>{participants.join(' ')}</p></div>
      <div><h3>{research.callout}</h3><p>{research.method}</p>
        <p className="sc-note"><b>{t('Como a hipótese foi validada', 'How we tested the hypothesis', 'Cómo validamos la hipótesis')}</b> · {research.validation}</p>
      </div>
    </Reveal>
    <Reveal className="sc-grid sc-three sc-insights">
      {research.insights.map(({ title, body }, i) => <CaseCard key={title}>
        <small>0{i + 1}</small><h3>{title}</h3><p>{body}</p>
      </CaseCard>)}
    </Reveal>

    <div className="sc-personas-block">
      <Reveal className="sc-personas-head">
        <h3>{research.personasHeading.title}</h3>
        <p>{research.personasHeading.subtitle}</p>
      </Reveal>
      <div className="sc-personas-stack">
        {research.personas.map(person => (
          <Reveal key={person.name}>
            <CaseCard className="sc-persona-card">
              <div className="sc-persona-aside">
                <PersonaAvatar photo={person.photo} name={person.name} initials={person.initials} />
                <blockquote className="sc-persona-quote">
                  <span className="sc-persona-quote-mark" aria-hidden="true">“</span>
                  <p>{person.quote}</p>
                </blockquote>
                <dl className="sc-persona-demo">
                  {person.demographics.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="sc-persona-main">
                <header className="sc-persona-header">
                  <h4>{person.name}</h4>
                  <p>{person.profile}</p>
                </header>
                <div className="sc-persona-group">
                  <small>{t('Contexto', 'Background', 'Contexto')}</small>
                  <p>{person.background}</p>
                </div>
                <div className="sc-persona-lists">
                  <div className="sc-persona-group">
                    <small>{t('Objetivos', 'Goals', 'Objetivos')}</small>
                    <List items={person.goals} />
                  </div>
                  <div className="sc-persona-group">
                    <small>{t('Dores', 'Pain Points', 'Dolores')}</small>
                    <List items={person.pains} sign="−" />
                  </div>
                </div>
              </div>
            </CaseCard>
          </Reveal>
        ))}
      </div>
    </div>
  </>;
}

function Strategy({ strategy }: { strategy: SicrediContent['strategy'] }) {
  const { t } = useExperience();
  return <>
    <Reveal className="sc-grid">
      {strategy.options.map(option => <CaseCard key={option.title} selected={option.selected}>
        <div className="sc-option">
          <h3>{option.title}</h3>
          {option.selected && <span className="mm-tag solid">{t('Caminho escolhido', 'Chosen approach', 'Camino elegido')}</span>}
        </div>
        <ol className="sc-flow">{option.steps.map((step, i) => <li key={step}>
          {i > 0 && <ArrowRight size={16} aria-hidden="true" />}<span>{step}</span>
        </li>)}</ol>
        <p className="sc-legend">{option.caption}</p>
        <List items={option.pros} sign="+" />
        <List items={option.cons} sign="−" />
      </CaseCard>)}
    </Reveal>
    <Reveal className="sc-reason"><h3>{strategy.reason}</h3><p>{strategy.closing}</p></Reveal>
  </>;
}

function Adjustments({ items, learnedCard }: {
  items: SicrediContent['adjustments']['items'];
  learnedCard: SicrediContent['adjustments']['learnedCard'];
}) {
  const { t } = useExperience();
  const [primary, secondary] = items;
  return (
    <Reveal className="sc-adjustments-grid">
      <CaseCard className="sc-adjustment-main">
        <small>{primary.label}</small>
        <h3>{primary.title}</h3>
        <List items={primary.signals} sign="−" />
        <List items={primary.changes} sign="+" />
        {primary.lesson && (
          <p className="sc-lesson"><b>{t('Aprendi', 'I learned', 'Aprendí')}</b> · {primary.lesson}</p>
        )}
      </CaseCard>
      <div className="sc-adjustment-side">
        <CaseCard>
          <small>{secondary.label}</small>
          <h3>{secondary.title}</h3>
          <List items={secondary.signals} sign="−" />
          <List items={secondary.changes} sign="+" />
        </CaseCard>
        <CaseCard>
          <small>{learnedCard.label}</small>
          <h3>{learnedCard.title}</h3>
          <p>{learnedCard.body}</p>
        </CaseCard>
      </div>
    </Reveal>
  );
}

function Notes({ items }: { items: [string, string][] }) {
  return <Reveal className={items.length === 3 ? 'sc-grid sc-three' : 'sc-grid'}>
    {items.map(([label, text]) => <CaseCard key={label}><small>{label}</small><p>{text}</p></CaseCard>)}
  </Reveal>;
}

export function SicrediCase() {
  const { t, lang } = useExperience(), paused = useMotionPaused();
  const { hero, facts, chapters, roadmap, research, quoteSegments, strategy, architecture, campaigns,
    mobile, adjustments, impact, metrics, ai, reflection } = sicrediContent(t);
  const links: CaseChapter[] = chapters.map(({ label, id }, i) => [`0${i + 1} - ${label}`, id]);
  const factLabels = [t('Meu papel', 'My role', 'Mi papel'), t('Período', 'Period', 'Período'),
    t('Plataforma', 'Platform', 'Plataforma'), t('Escopo', 'Scope', 'Alcance'), t('Time', 'Team', 'Equipo')];

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    const frame = requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView({ behavior: 'instant' }));
    return () => cancelAnimationFrame(frame);
  }, []);

  return <main id="main-content" lang={lang === 'pt' ? 'pt-BR' : lang} className="sicredi-case project-case">
    <Progress />
    <CaseHero name="Sicredi Centro-Norte · 2025" title={hero.title} subtitle={hero.subtitle}
      highlights={<div className="sc-stats">{metrics.map(metric => <Metric key={metric.value} metric={metric} count />)}</div>}
      visual={<HeroVisual />} />
    <CaseOverview facts={facts.map((fact, i) => [factLabels[i], fact])}
      challenge={hero.challenge} contribution={hero.contribution} approach={hero.approach} />
    <CaseReading chapters={links}>
      <Chapter chapter={links[0]} data={roadmap}><Roadmap phases={roadmap.phases} /></Chapter>
      <Chapter chapter={links[1]} data={research}><Research research={research} /></Chapter>
      <CasePrinciple id="sc-principle-title" segments={quoteSegments} />
      <Chapter chapter={links[2]} data={strategy}><Strategy strategy={strategy} /></Chapter>
      <Architecture id={links[3][1]} label={links[3][0]} data={architecture} />
      <CampaignsSection id={links[4][1]} label={links[4][0]} data={campaigns} />
      <MobileSection
        id={links[5][1]}
        label={links[5][0]}
        data={mobile}
        tabs={campaigns.tabs}
        metric={<Metric metric={{ ...metrics[1], label: mobile.label }} />}
      />
      <Chapter chapter={links[6]} data={adjustments}>
        <Adjustments items={adjustments.items} learnedCard={adjustments.learnedCard} />
      </Chapter>
      <Chapter chapter={links[7]} data={impact}>
        <Reveal className="sc-grid sc-three">
          {metrics.map(metric => <CaseCard key={metric.value}><Metric metric={metric} period /></CaseCard>)}
        </Reveal>
        <Notes items={[
          [factLabels[1], impact.period],
          [t('Base de comparação', 'Comparison baseline', 'Base de comparación'), impact.base],
          [t('Ainda não medido', 'Not yet measured', 'Aún sin medir'), impact.unknown],
        ]} />
      </Chapter>
      <section className="sc-chapter wrap" id="ia">
        <WordPullUp as="h2" className="sc-title" paused={paused} words={ai.title} />
        <Reveal><p className="sc-intro">{ai.intro}</p></Reveal>
        <Notes items={[
          [t('O que ela errou', 'What AI got wrong', 'En qué se equivocó'), ai.mistake],
          [t('O que corrigi à mão', 'What I corrected by hand', 'Lo que corregí a mano'), ai.correction],
        ]} />
      </section>
      <section className="sc-chapter wrap" id="legado">
        <WordPullUp as="h2" className="sc-title" paused={paused} words={reflection.title} />
        <Reveal className="sc-reflection">
          <h3>{reflection.lead}</h3>
          <List items={reflection.items} />
        </Reveal>
      </section>
      <CaseNext href="/projetos/lwsa" label={t('Próximo case · LWSA', 'Next case · LWSA', 'Próximo caso · LWSA')} />
      <div className="sc-ending wrap">
        <a className="pill primary" href="/#contato">{t('Vamos construir algo juntos?', 'Shall we build something together?', '¿Construimos algo juntos?')}<ArrowUpRight size={17} /></a>
      </div>
    </CaseReading>
  </main>;
}
