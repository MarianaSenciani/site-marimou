import { type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll } from 'framer-motion';
import { Card } from '../../Design System/src/components/ui/card';
import { Reveal } from '@/components/ui/reveal';
import { WordPullUp } from '@/components/ui/word-pull-up';
import { useMotionPaused } from '@/components/ui/motion-context';
import { ArrowRight } from './ds-icons';
import type { CaseChapter } from './CaseLayout';

export function Progress() {
  const { scrollYProgress } = useScroll();
  return <motion.div aria-hidden="true" className="sc-progress" style={{ scaleX: scrollYProgress }} />;
}

export function CaseCard({ children, selected = false, className = '' }: { children: ReactNode; selected?: boolean; className?: string }) {
  return <Card as="article" className={`mm-card ${className}`.trim()} data-selected={selected}>{children}</Card>;
}

export function List({ items, sign }: { items: string[]; sign?: '+' | '−' }) {
  return <ul className="sc-list">{items.map(item => <li key={item}>
    <span aria-hidden="true" data-negative={sign === '−'}>{sign ?? '•'}</span>{item}
  </li>)}</ul>;
}

export function Chapter({ chapter, data, children, aside }: {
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

export function Roadmap({ phases }: { phases: { when: string; title: string; description: string; steps: string[] }[] }) {
  const paused = useMotionPaused();
  const reduced = useReducedMotion();
  const still = paused || !!reduced;

  return (
    <div className="sc-grid sc-three sc-timeline">
      {phases.map((phase, i) => (
        <motion.div
          className="sc-phase"
          key={phase.title}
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

export function DecisionCard({ option, badge }: {
  option: { title: string; selected: boolean; steps: string[]; caption: string; pros: string[]; cons: string[] };
  badge: string;
}) {
  return <CaseCard selected={option.selected}>
    <div className="sc-option">
      <h3>{option.title}</h3>
      {option.selected && <span className="mm-tag solid">{badge}</span>}
    </div>
    <ol className="sc-flow">{option.steps.map((step, i) => <li key={step}>
      {i > 0 && <ArrowRight size={16} aria-hidden="true" />}<span>{step}</span>
    </li>)}</ol>
    <p className="sc-legend">{option.caption}</p>
    <List items={option.pros} sign="+" />
    {option.cons.length > 0 && <List items={option.cons} sign="−" />}
  </CaseCard>;
}
