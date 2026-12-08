import React, { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'
import { AndroidStatus } from '../../src/portfolio/AndroidStatus'
import { PortfolioPreviewSurface } from './PublicExamples'
import { portfolio } from './portfolio-data'
import sicrediEditorial from '../../public/assets/project-covers/sicredi-editorial.png?url'
import sicrediDesktop from '../../public/assets/cases/sicredi/pj-desktop.png?url'
import sicrediMobilePoster from '../../public/assets/cases/sicredi/agro-mobile.png?url'
import sicrediMobileVideo from '../../public/assets/cases/sicredi/agro-mobile.mp4?url'

function SicrediFinalCard({ forceHover }) {
  const cardRef = useRef(null)
  const videoRef = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const video = videoRef.current
    const card = cardRef.current
    if (!video || !card) return
    let timer
    const stop = () => {
      clearTimeout(timer)
      video.pause()
    }
    const play = (delay = 0) => {
      stop()
      if (reduced || document.hidden) return
      timer = setTimeout(() => {
        video.play().catch(() => {})
      }, delay)
    }
    if (forceHover) play(250)
    else stop()

    const onEnter = () => play(forceHover ? 0 : 700)
    const onLeave = () => {
      if (!forceHover) stop()
    }
    const onVisibility = () => {
      if (document.hidden) stop()
    }

    card.addEventListener('pointerenter', onEnter)
    card.addEventListener('pointerleave', onLeave)
    card.addEventListener('focusin', onEnter)
    card.addEventListener('focusout', onLeave)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      stop()
      card.removeEventListener('pointerenter', onEnter)
      card.removeEventListener('pointerleave', onLeave)
      card.removeEventListener('focusin', onEnter)
      card.removeEventListener('focusout', onLeave)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [forceHover, reduced])

  return (
    <a
      ref={cardRef}
      className={'curated-case curated-case-editorial case-sage mm-ds-case-card ' + (forceHover ? 'is-hover-preview' : '')}
      href={portfolio + '/projetos/sicredi'}
      target="_blank"
      rel="noreferrer"
      aria-label="Conhecer o projeto Sicredi"
    >
      <div className="curated-case-art">
        <img src={sicrediEditorial} alt="" decoding="async" />
        <div className={'project-hover hover-sicredi project-hover-sequential ' + (reduced ? 'is-still' : '')} aria-hidden="true">
          <div className="hover-tablet project-hover-item" style={{ '--sequence-index': 0 }}>
            <img src={sicrediDesktop} alt="" />
          </div>
          <div className="hover-phone project-hover-item" style={{ '--sequence-index': 1 }}>
            <AndroidStatus />
            <video
              ref={videoRef}
              src={sicrediMobileVideo}
              poster={sicrediMobilePoster}
              muted
              loop
              playsInline
              preload="metadata"
              tabIndex={-1}
            />
          </div>
        </div>
      </div>
      <div className="curated-case-copy">
        <div className="case-editorial-meta">
          <p className="case-focus">Pesquisa &amp; experiência web</p>
          <span aria-hidden="true">01</span>
        </div>
        <h3>
          <span className="case-title-line">Informação financeira</span>
          <span className="case-title-line">que começa pela escuta.</span>
        </h3>
        <div className="case-outcome">
          <strong>+260 mil</strong>
          <span>sessões nas três URLs · jun–dez/2025</span>
        </div>
        <span className="case-card-cta">
          Conhecer o projeto
          <ArrowUpRight size={16} />
        </span>
      </div>
    </a>
  )
}

function EmptyStageCard({ forceHover }) {
  const reduced = useReducedMotion()
  return (
    <article
      className={'curated-case curated-case-editorial mm-ds-case-card mm-case-empty-stage ' + (forceHover ? 'is-hover-preview' : '')}
      tabIndex={0}
      aria-label="Card de projeto em estado wireframe (empty stage)"
    >
      <div className="curated-case-art">
        <div className="mm-case-empty-cover mm-placeholder" aria-hidden="true">
          <span>Capa · foto full-bleed</span>
        </div>
        <div className={'project-hover hover-sicredi project-hover-sequential ' + (reduced ? 'is-still' : '')} aria-hidden="true">
          <div className="hover-tablet project-hover-item mm-empty-device" style={{ '--sequence-index': 0 }}>
            <div className="mm-empty-browser-bar"><i /><i /><i /><span>desktop</span></div>
            <div className="mm-placeholder mm-empty-screen" />
          </div>
          <div className="hover-phone project-hover-item mm-empty-device" style={{ '--sequence-index': 1 }}>
            <AndroidStatus />
            <div className="mm-placeholder mm-empty-screen" />
          </div>
        </div>
      </div>
      <div className="curated-case-copy">
        <div className="case-editorial-meta">
          <p className="case-focus">Categoria · Disciplina</p>
          <span aria-hidden="true">00</span>
        </div>
        <h3>
          <span className="case-title-line">Frase editorial do projeto</span>
          <span className="case-title-line">em até duas linhas.</span>
        </h3>
        <div className="case-outcome">
          <strong>+000%</strong>
          <span>resumo breve do resultado · período</span>
        </div>
        <span className="case-card-cta">
          Conhecer o projeto
          <ArrowUpRight size={16} />
        </span>
      </div>
    </article>
  )
}

export function CaseCardShowcase() {
  const [hoverPreview, setHoverPreview] = useState(true)

  return (
    <div className="mm-case-showcase">
      <div className="mm-showcase-bar">
        <span className="mm-showcase-hint">Compare a versão final aplicada (Sicredi) com a instância em empty stage (wireframe).</span>
        <div className="mm-showcase-toggle" role="group" aria-label="Estado da animação do card">
          <button type="button" aria-pressed={hoverPreview} onClick={() => setHoverPreview(true)}>
            Hover ativo (mídia visível)
          </button>
          <button type="button" aria-pressed={!hoverPreview} onClick={() => setHoverPreview(false)}>
            Repouso (interativo)
          </button>
        </div>
      </div>

      <PortfolioPreviewSurface className="mm-case-preview-surface">
        <div className="mm-case-compare-grid">
          <figure className="mm-case-slot">
            <figcaption>
              <strong>Instância final · Sicredi</strong>
              <span>Com imagem, mockups, vídeo mobile e animação sequencial</span>
            </figcaption>
            <SicrediFinalCard forceHover={hoverPreview} />
          </figure>
          <figure className="mm-case-slot">
            <figcaption>
              <strong>Empty stage · Wireframe</strong>
              <span>Estrutura sem conteúdo final para consulta de layout e IAs</span>
            </figcaption>
            <EmptyStageCard forceHover={hoverPreview} />
          </figure>
        </div>
      </PortfolioPreviewSurface>

      <div className="mm-case-guidelines">
        <h4>Diretrizes do Card de Projeto</h4>
        <ol>
          <li><strong>Capa full-bleed (fundo)</strong> · fotografia do case com overscan (<code>-16px</code>) para manter o desfoque limpo nas bordas no hover (<code>blur(5px) brightness(0.52)</code>). No <em>empty stage</em>, usar placeholder diagonal.</li>
          <li><strong>Camada de mídia animada no hover</strong> · dispositivos inclinados (desktop/tablet <code>-8deg</code> e mobile Android <code>+7deg</code> com <code>AndroidStatus</code> e vídeo em loop no hover) entram em sequência (<code>0s</code> e <code>0.28s</code>).</li>
          <li><strong>Meta superior</strong> · categoria/disciplina em caixa alta (<code>#AEB39D</code>) à esquerda e índice numérico (<code>01</code>, <code>02</code>, <code>03</code>) em verde-lima (<code>#BDDB42</code>) à direita.</li>
          <li><strong>Frase editorial</strong> · título em <code>Alexandria 500</code> organizado em até duas linhas balanceadas com o ponto de vista do case.</li>
          <li><strong>Highlight e resumo</strong> · métrica principal em destaque (<code>Alexandria 500</code>) seguida de legenda curta com contexto e período.</li>
          <li><strong>CTA de rodapé</strong> · separador sutil + ação <em>Conhecer o projeto</em> em verde-lima com seta <code>↗</code> que se desloca no hover, sobre bloco escuro <code>#23271C</code> preservado em ambos os temas.</li>
        </ol>
      </div>
    </div>
  )
}
