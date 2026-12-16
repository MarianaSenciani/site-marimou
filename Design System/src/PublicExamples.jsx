import React, { useEffect, useState } from 'react'
import { MotionConfig, useReducedMotion } from 'framer-motion'
import { MotionPreference } from '../../src/components/ui/motion-context'
import { Recommendations } from '../../src/portfolio/Testimonials'
import { WorkProcess } from '../../src/portfolio/HomeSections'
import { PhotoStory } from '../../src/portfolio/AboutExperience'
import base from '../../src/portfolio/portfolio.css?raw'
import experience from '../../src/portfolio/experience.css?raw'
import refinements from '../../src/portfolio/experience-refinements.css?raw'
import polish from '../../src/portfolio/experience-polish.css?raw'
import about from '../../src/portfolio/about-hero-variants.css?raw'
import caseLayout from '../../src/portfolio/case-layout.css?raw'
import covers from '../../src/portfolio/project-covers.css?raw'
import hover from '../../src/portfolio/project-hover.css?raw'
import android from '../../src/portfolio/android-device.css?raw'
import siteHeader from '../../src/portfolio/site-header.css?raw'
import gustavo from './assets/gustavo.jpg'
import victor from './assets/victor.jpg'
import luiz from '../../public/assets/testimonials/luiz.jpg?url'
import photo1 from '../../public/assets/about/1.jpeg?url'
import photo2 from '../../public/assets/about/2.jpeg?url'
import photo3 from '../../public/assets/about/3.jpeg?url'
import photo4 from '../../public/assets/about/4.jpeg?url'
import photo5 from '../../public/assets/about/5.jpeg?url'

const style = '@scope (.mm-public-preview) {' + [base, experience, refinements, polish, about, caseLayout, covers, hover, android, siteHeader].join('\n') + '}'
const avatars = [gustavo, luiz, victor]
const photos = [photo1, photo2, photo3, photo4, photo5]

const SICREDI_FACTS = [
  ['Meu papel', 'Product Designer'],
  ['Período', '2025 · março a maio (lançado em junho)'],
  ['Plataforma', 'Web / Mobile'],
  ['Escopo', 'Research, síntese, jornada, UI e otimização'],
]

export function PublicExampleStyles() {
  return <style>{style}</style>
}

export function useCatalogTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')
  useEffect(() => {
    const sync = () => setTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')
    const observer = new MutationObserver(sync)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => observer.disconnect()
  }, [])
  return theme
}

export function PortfolioPreviewSurface({ children, theme: forcedTheme, paused = false, className = '' }) {
  const catalogTheme = useCatalogTheme()
  const reduced = useReducedMotion()
  const activeTheme = forcedTheme || catalogTheme
  const isPaused = paused || !!reduced
  return (
    <div className={'mm-public-preview ' + className}>
      <MotionPreference.Provider value={isPaused}>
        <MotionConfig reducedMotion={isPaused ? 'always' : 'user'}>
          <div className={'portfolio-site experience-site ' + (isPaused ? 'motion-paused' : '')} data-theme={activeTheme}>
            {children}
          </div>
        </MotionConfig>
      </MotionPreference.Provider>
    </div>
  )
}

function PolaroidVariantsShowcase() {
  return (
    <div className="mm-polaroid-variants">
      <div className="mm-polaroid-variant-item">
        <div className="mm-polaroid-variant-head">
          <strong>Polaroid detalhado · Hero Sobre Mim</strong>
          <span>Formato mais alto com título, período e resumo</span>
        </div>
        <div className="mm-polaroid-stage">
          <figure className="about-v1-polaroid is-main mm-ds-polaroid-detailed">
            <img src={photo5} alt="Product Designer — Mariana Senciani" draggable={false} />
            <figcaption>
              <strong>Product Designer</strong>
              <span className="polaroid-years">2020 — 2026</span>
              <span className="polaroid-line">Da direção de arte ao produto digital</span>
            </figcaption>
          </figure>
        </div>
      </div>

      <div className="mm-polaroid-variant-item">
        <div className="mm-polaroid-variant-head">
          <strong>Polaroid compacto · Trajetória</strong>
          <span>Formato mais curto com número e legenda de uma linha</span>
        </div>
        <div className="mm-polaroid-stage">
          <figure className="story-polaroid mm-ds-polaroid-compact">
            <img src={photo1} alt="O começo — Mariana Senciani" draggable={false} />
            <figcaption>
              <span className="story-polaroid-num">01</span> · O começo
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  )
}

export function PublicExample({ kind }) {
  if (kind === 'specbar') {
    return (
      <PortfolioPreviewSurface className="mm-specbar-preview-surface">
        <dl className="case-opening-facts">
          {SICREDI_FACTS.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </PortfolioPreviewSurface>
    )
  }

  if (kind === 'polaroid') {
    return (
      <PortfolioPreviewSurface className="mm-polaroid-preview-surface">
        <PolaroidVariantsShowcase />
      </PortfolioPreviewSurface>
    )
  }

  if (kind === 'recommendations') {
    return (
      <PortfolioPreviewSurface className="mm-recommendations-preview-surface">
        <Recommendations avatars={avatars} />
      </PortfolioPreviewSurface>
    )
  }

  if (kind === 'photos') {
    return (
      <PortfolioPreviewSurface className="mm-photos-preview-surface">
        <PhotoStory images={photos} />
      </PortfolioPreviewSurface>
    )
  }

  return (
    <PortfolioPreviewSurface className="mm-process-preview-surface">
      <WorkProcess />
    </PortfolioPreviewSurface>
  )
}
