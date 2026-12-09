import React, { useState } from 'react'
import { ArrowRight, Check, MessageSquare, RotateCcw, Sparkles, Star, X } from 'lucide-react'
import { Button } from './components'
import gustavo from './assets/gustavo.jpg'
import victor from './assets/victor.jpg'
import luiz from '../../public/assets/testimonials/luiz.jpg?url'

export const BADGE_FILTER_OPTIONS = [
  { value: 'all', label: 'Todos os estilos' },
  { value: 'types', label: 'Tipos (Pill, Color, Modern)' },
  { value: 'palette', label: 'Paleta Mari Mou' },
  { value: 'sizes', label: 'Tamanhos (sm, md, lg)' },
  { value: 'dot', label: 'Com dot' },
  { value: 'icons', label: 'Com ícones' },
  { value: 'country', label: 'Com bandeira' },
  { value: 'avatar', label: 'Com foto de perfil' },
  { value: 'removable', label: 'Removíveis (x-close)' },
]

function MiniFlag({ code }) {
  return (
    <svg width="16" height="12" viewBox="0 0 30 20" aria-hidden="true" className="mm-nb-flag">
      {code === 'br' ? (
        <>
          <path fill="#229447" d="M0 0h30v20H0z" />
          <path fill="#ffdf45" d="m15 2 12 8-12 8L3 10z" />
          <circle cx="15" cy="10" r="5" fill="#234493" />
          <path d="M10.3 8.5q5-.8 9.1 3" fill="none" stroke="#fff" strokeWidth="1" />
        </>
      ) : code === 'es' ? (
        <>
          <path fill="#b92435" d="M0 0h30v20H0z" />
          <path fill="#ffce43" d="M0 5h30v10H0z" />
          <path fill="#b92435" d="M8 8h3v5H8z" />
        </>
      ) : (
        <>
          <path fill="#24396a" d="M0 0h30v20H0z" />
          <path d="m0 0 30 20M30 0 0 20" stroke="#fff" strokeWidth="4" />
          <path d="m0 0 30 20M30 0 0 20" stroke="#cc3343" strokeWidth="1.5" />
          <path d="M15 0v20M0 10h30" stroke="#fff" strokeWidth="7" />
          <path d="M15 0v20M0 10h30" stroke="#cc3343" strokeWidth="4" />
        </>
      )}
    </svg>
  )
}

export function NutbookBadge({
  type = 'pill-color',
  tone = 'brand',
  size = 'md',
  icon = 'none',
  iconLeading,
  iconTrailing,
  avatarSrc,
  initials,
  flag,
  onClose,
  closeLabel,
  children,
  ...props
}) {
  const isOnly = icon === 'only'
  return (
    <span
      className="mm-nb-badge"
      data-type={type}
      data-tone={tone}
      data-size={size}
      data-icon={icon}
      {...props}
    >
      {icon === 'dot' && <i className="mm-nb-dot" aria-hidden="true" />}
      {(icon === 'icon-leading' || isOnly) && (
        <span className="mm-nb-icon" aria-hidden="true">{iconLeading}</span>
      )}
      {icon === 'country' && (
        <span className="mm-nb-country" aria-hidden="true">
          <MiniFlag code={flag || 'br'} />
        </span>
      )}
      {icon === 'avatar' && (
        <span className="mm-nb-avatar" aria-hidden="true">
          {avatarSrc ? <img src={avatarSrc} alt="" /> : <span>{initials || 'MM'}</span>}
        </span>
      )}
      {!isOnly && <span className="mm-nb-label">{children}</span>}
      {icon === 'icon-trailing' && (
        <span className="mm-nb-icon" aria-hidden="true">{iconTrailing}</span>
      )}
      {icon === 'x-close' && (
        <button
          type="button"
          className="mm-nb-close"
          aria-label={closeLabel || ('Remover ' + (typeof children === 'string' ? children : 'etiqueta'))}
          onClick={onClose}
        >
          <X size={11} />
        </button>
      )}
    </span>
  )
}

const TONES = [
  ['brand', 'Marca (Lima)'],
  ['neutral', 'Neutro (Sálvia)'],
  ['olive', 'Oliva'],
  ['success', 'Sucesso'],
  ['error', 'Erro'],
]

const INITIAL_CHIPS = [
  { id: 'pesquisa', label: 'Pesquisa', tone: 'brand', type: 'pill-color' },
  { id: 'produto', label: 'Produto', tone: 'neutral', type: 'pill-outline' },
  { id: 'web', label: 'Experiência web', tone: 'olive', type: 'badge-color' },
  { id: 'ativo', label: 'Em produção', tone: 'success', type: 'badge-modern' },
]

export function BadgeShowcase({ filter = 'all' }) {
  const [chips, setChips] = useState(INITIAL_CHIPS)
  const show = key => filter === 'all' || filter === key

  return (
    <div className="mm-nb-showcase">
      {show('types') && (
        <section className="mm-nb-group">
          <header>
            <strong>Tipos</strong>
            <small>Pill color · Pill outline · Badge color · Badge modern (com dot)</small>
          </header>
          <div className="mm-row">
            <NutbookBadge type="pill-color" tone="brand">Pill color</NutbookBadge>
            <NutbookBadge type="pill-outline" tone="brand">Pill outline</NutbookBadge>
            <NutbookBadge type="badge-color" tone="brand">Badge color</NutbookBadge>
            <NutbookBadge type="badge-modern" tone="brand" icon="dot">Badge modern</NutbookBadge>
          </div>
        </section>
      )}

      {show('palette') && (
        <section className="mm-nb-group">
          <header>
            <strong>Paleta Mari Mou nos 4 tipos</strong>
            <small>Cores exclusivamente do Design System (Marca, Neutro, Oliva, Sucesso e Erro)</small>
          </header>
          <div className="mm-nb-matrix">
            {['pill-color', 'pill-outline', 'badge-color', 'badge-modern'].map(type => (
              <div className="mm-nb-matrix-row" key={type}>
                <code>{type}</code>
                <div className="mm-row">
                  {TONES.map(([tone, label]) => (
                    <NutbookBadge
                      key={tone}
                      type={type}
                      tone={tone}
                      icon={type === 'badge-modern' ? 'dot' : 'none'}
                    >
                      {label}
                    </NutbookBadge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {show('sizes') && (
        <section className="mm-nb-group">
          <header>
            <strong>Tamanhos</strong>
            <small>sm (20 px) · md (26 px) · lg (32 px)</small>
          </header>
          <div className="mm-nb-matrix">
            {['sm', 'md', 'lg'].map(size => (
              <div className="mm-nb-matrix-row" key={size}>
                <code>{size}</code>
                <div className="mm-row">
                  <NutbookBadge size={size} type="pill-color" tone="brand">Pesquisa</NutbookBadge>
                  <NutbookBadge size={size} type="pill-outline" tone="neutral">Experiência web</NutbookBadge>
                  <NutbookBadge size={size} type="badge-color" tone="brand">Produto</NutbookBadge>
                  <NutbookBadge size={size} type="badge-modern" tone="success" icon="dot">Publicado</NutbookBadge>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {show('dot') && (
        <section className="mm-nb-group">
          <header>
            <strong>Com dot semântico</strong>
            <small>Indicador de status em Pill color, Pill outline e Badge modern</small>
          </header>
          <div className="mm-row">
            <NutbookBadge type="pill-color" tone="brand" icon="dot">Em destaque</NutbookBadge>
            <NutbookBadge type="pill-color" tone="success" icon="dot">Publicado</NutbookBadge>
            <NutbookBadge type="pill-outline" tone="neutral" icon="dot">Rascunho</NutbookBadge>
            <NutbookBadge type="badge-modern" tone="brand" icon="dot">Disponível</NutbookBadge>
            <NutbookBadge type="badge-modern" tone="error" icon="dot">Revisão pendente</NutbookBadge>
          </div>
        </section>
      )}

      {show('icons') && (
        <section className="mm-nb-group">
          <header>
            <strong>Com ícones</strong>
            <small>Ícone à esquerda (leading), à direita (trailing) e somente ícone (only)</small>
          </header>
          <div className="mm-row">
            <NutbookBadge type="pill-color" tone="brand" icon="icon-leading" iconLeading={<Check size={12} />}>
              Aprovado
            </NutbookBadge>
            <NutbookBadge type="badge-color" tone="brand" icon="icon-trailing" iconTrailing={<ArrowRight size={12} />}>
              Ver case
            </NutbookBadge>
            <NutbookBadge type="badge-modern" tone="olive" icon="icon-leading" iconLeading={<Sparkles size={12} />}>
              Motion ativo
            </NutbookBadge>
            <NutbookBadge type="pill-outline" tone="neutral" icon="icon-trailing" iconTrailing={<Star size={12} />}>
              Curadoria
            </NutbookBadge>
            <NutbookBadge type="pill-color" tone="brand" icon="only" iconLeading={<MessageSquare size={12} />} aria-label="Mensagens" />
            <NutbookBadge type="badge-modern" tone="neutral" icon="only" iconLeading={<Check size={12} />} aria-label="Verificado" />
          </div>
        </section>
      )}

      {show('country') && (
        <section className="mm-nb-group">
          <header>
            <strong>Com bandeira (country)</strong>
            <small>Origem ou idioma com bandeiras SVG alinhadas ao cabeçalho</small>
          </header>
          <div className="mm-row">
            <NutbookBadge type="badge-modern" tone="neutral" icon="country" flag="br">Português</NutbookBadge>
            <NutbookBadge type="pill-color" tone="brand" icon="country" flag="en">English</NutbookBadge>
            <NutbookBadge type="pill-outline" tone="neutral" icon="country" flag="es">Español</NutbookBadge>
          </div>
        </section>
      )}

      {show('avatar') && (
        <section className="mm-nb-group">
          <header>
            <strong>Com foto de perfil (avatar)</strong>
            <small>Fotografia circular ou iniciais inset à esquerda em Pill e Modern</small>
          </header>
          <div className="mm-row">
            <NutbookBadge type="pill-color" tone="neutral" icon="avatar" avatarSrc={gustavo}>Gustavo Gall</NutbookBadge>
            <NutbookBadge type="badge-modern" tone="brand" icon="avatar" avatarSrc={luiz}>Luiz</NutbookBadge>
            <NutbookBadge type="pill-outline" tone="neutral" icon="avatar" avatarSrc={victor}>Victor Stati</NutbookBadge>
            <NutbookBadge type="pill-color" tone="brand" icon="avatar" initials="MS">Mariana S.</NutbookBadge>
          </div>
        </section>
      )}

      {show('removable') && (
        <section className="mm-nb-group">
          <header>
            <strong>Removíveis (x-close)</strong>
            <small>Clique no × para remover filtros ativos e testar a interação</small>
          </header>
          <div className="mm-row">
            {chips.map(chip => (
              <NutbookBadge
                key={chip.id}
                type={chip.type}
                tone={chip.tone}
                icon="x-close"
                onClose={() => setChips(prev => prev.filter(item => item.id !== chip.id))}
              >
                {chip.label}
              </NutbookBadge>
            ))}
            {chips.length < INITIAL_CHIPS.length && (
              <Button size="sm" variant="secondary" onClick={() => setChips(INITIAL_CHIPS)}>
                <RotateCcw size={13} />
                Restaurar
              </Button>
            )}
          </div>
        </section>
      )}
    </div>
  )
}
