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
import covers from '../../src/portfolio/project-covers.css?raw'
import hover from '../../src/portfolio/project-hover.css?raw'
import android from '../../src/portfolio/android-device.css?raw'
import gustavo from './assets/gustavo.jpg'
import victor from './assets/victor.jpg'
import luiz from '../../public/assets/testimonials/luiz.jpg?url'
import photo1 from '../../public/assets/about/1.jpeg?url'
import photo2 from '../../public/assets/about/2.jpeg?url'
import photo3 from '../../public/assets/about/3.jpeg?url'
import photo4 from '../../public/assets/about/4.jpeg?url'
import photo5 from '../../public/assets/about/5.jpeg?url'

const style = '@scope (.mm-public-preview) {' + [base, experience, refinements, polish, about, covers, hover, android].join('\n') + '}'
const avatars = [gustavo, luiz, victor]
const photos = [photo1, photo2, photo3, photo4, photo5]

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

export function PublicExample({ kind }) {
  return (
    <PortfolioPreviewSurface>
      {kind === 'recommendations'
        ? <Recommendations avatars={avatars} />
        : kind === 'process'
          ? <WorkProcess />
          : <PhotoStory images={photos} single={kind === 'polaroid'} />}
    </PortfolioPreviewSurface>
  )
}
