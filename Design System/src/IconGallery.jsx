import React, { useEffect, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { BESPOKE_DESCRIPTIONS, portfolioIcons } from './portfolio-icons'
import { choreographyLabel, getCachedSpriteMap, iconChoreography, loadSpriteMap } from './icon-sprite-loader'
import index from './assets/icon-index.json'
import single from './assets/icons-single.svg?url'
import duo from './assets/icons-duo.svg?url'

export const ICON_COLORS = [
  { id: 'black', label: 'Preto', token: '--mm-icon-black', hex: '#1B1D15', surface: 'light' },
  { id: 'white', label: 'Branco', token: '--mm-icon-white', hex: '#FFFFFF', surface: 'dark' },
  { id: 'lime', label: 'Verde-lima', token: '--mm-icon-lime', hex: '#BDDB42', surface: 'dark' },
  { id: 'dark-green', label: 'Verde escuro', token: '--mm-icon-forest', hex: '#485A16', surface: 'light' },
]

function useSpriteMap(url, enabled) {
  const [map, setMap] = useState(() => (enabled ? getCachedSpriteMap(url) : null))
  useEffect(() => {
    if (!enabled) return
    const cached = getCachedSpriteMap(url)
    if (cached) {
      setMap(cached)
      return
    }
    let alive = true
    loadSpriteMap(url).then(loaded => {
      if (alive && loaded) setMap(loaded)
    })
    return () => { alive = false }
  }, [url, enabled])
  return map
}

function InlineSpriteSvg({ symbol, size, variant, choreo, label }) {
  const dim = 'var(--mm-icon-' + size + ')'
  return (
    <svg
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      width={dim}
      height={dim}
      viewBox={symbol.viewBox}
      fill={symbol.fill}
      stroke={symbol.stroke}
      strokeWidth={symbol.strokeWidth}
      strokeLinecap={symbol.strokeLinecap}
      strokeLinejoin={symbol.strokeLinejoin}
      className="mm-inline-svg"
      data-choreo={choreo}
      data-variant={variant}
    >
      {symbol.children.map(child => {
        const Tag = child.tag
        const extraProps = {
          style: { '--i': child.ltrIndex },
        }
        if (child.isGeometry && variant === 'single' && !child.isDot) {
          extraProps.pathLength = 1
        }
        if (child.isDot) extraProps['data-dot'] = 'true'
        if (child.isRtlPath) extraProps['data-rtl-path'] = 'true'
        if (choreo === 'chart-bars' && child.index > 0) {
          if (child.isHorizontalBar) extraProps['data-bar'] = 'h'
          else if (child.isVerticalBar) extraProps['data-bar'] = 'v'
        }
        if (choreo === 'rocket-thruster' && child.isRocketFlame) {
          extraProps.className = 'mm-sp-flame'
        }
        return <Tag key={child.index} {...child.attrs} {...extraProps} />
      })}

      {choreo === 'calendar-flip' && variant === 'single' && (
        <path className="mm-cal-page" d="M4.5 10.5h15v8.8a1.2 1.2 0 0 1-1.2 1.2H5.7a1.2 1.2 0 0 1-1.2-1.2z" />
      )}
      {choreo === 'rocket-thruster' && variant === 'single' && (
        <>
          <path className="mm-rocket-spark mm-rocket-spark-1" d="M2.2 21.8l1.6-1.6" />
          <path className="mm-rocket-spark mm-rocket-spark-2" d="M5.4 22.2l1.2-1.2" />
        </>
      )}
    </svg>
  )
}

export function Icon({ name, category = '', variant = 'single', size = 'md', color = 'lime', animated = true, playing = false, label, className = '' }) {
  const SiteIcon = portfolioIcons[name]
  const spriteUrl = variant === 'duo' ? duo : single
  const spriteMap = useSpriteMap(spriteUrl, !SiteIcon)
  const choreo = animated ? iconChoreography(name, category) : 'none'

  let svg
  if (SiteIcon) {
    svg = <SiteIcon size={'var(--mm-icon-' + size + ')'} label={label} />
  } else {
    const symbol = spriteMap?.get(name)
    if (symbol) {
      svg = <InlineSpriteSvg symbol={symbol} size={size} variant={variant} choreo={choreo} label={label} />
    } else {
      svg = (
        <svg
          role={label ? 'img' : undefined}
          aria-label={label}
          aria-hidden={label ? undefined : true}
          width={'var(--mm-icon-' + size + ')'}
          height={'var(--mm-icon-' + size + ')'}
          viewBox="0 0 24 24"
        >
          <use href={spriteUrl + '#' + name} />
        </svg>
      )
    }
  }

  return (
    <span
      className={'mm-icon-glyph ' + className}
      data-icon-color={color}
      data-playing={animated && playing ? 'true' : undefined}
    >
      {svg}
    </span>
  )
}

export function IconColorPicker({ value, onChange, label = 'Cor dos ícones' }) {
  return (
    <div className="mm-icon-swatches" role="radiogroup" aria-label={label}>
      {ICON_COLORS.map(item => (
        <button
          key={item.id}
          type="button"
          role="radio"
          aria-checked={value === item.id}
          className="mm-icon-swatch-btn"
          onClick={() => onChange(item.id)}
        >
          <i style={{ background: item.hex }} aria-hidden="true" />
          <span>{item.label}</span>
          <code>{item.hex}</code>
        </button>
      ))}
    </div>
  )
}

export function IconGallery({ onNotice, color: controlledColor, onColorChange, playing: controlledPlaying, onPlayingChange }) {
  const [term, setTerm] = useState('')
  const [group, setGroup] = useState('')
  const [variant, setVariant] = useState('single')
  const [size, setSize] = useState('md')
  const [localColor, setLocalColor] = useState('lime')
  const [localPlaying, setLocalPlaying] = useState(false)
  const [page, setPage] = useState(0)

  const color = controlledColor ?? localColor
  const setColor = onColorChange ?? setLocalColor
  const playing = controlledPlaying ?? localPlaying
  const setPlaying = onPlayingChange ?? setLocalPlaying
  const colorMeta = ICON_COLORS.find(c => c.id === color) || ICON_COLORS[2]

  const library = [...Object.keys(portfolioIcons).map(name => [name, 'Portfólio Mari Mou', 0]), ...index]
  const items = library.filter(([name, category, hasDuo]) => (!group || group === category) && (variant === 'single' || hasDuo) && (name + ' ' + category).toLowerCase().includes(term.trim().toLowerCase()))
  const pages = Math.ceil(items.length / 60)
  const change = setter => e => { setter(e.target.value); setPage(0) }

  async function copy(name) {
    try {
      await navigator.clipboard.writeText('<Icon name="' + name + '" variant="' + variant + '" size="' + size + '" color="' + color + '" animated />')
      onNotice('Código de ' + name + ' (' + colorMeta.label + ') copiado.')
    } catch {
      onNotice('A cópia foi bloqueada pelo navegador.')
    }
  }

  return (
    <section>
      <h2>Galeria completa de ícones</h2>
      <p className="explain">Todos os {library.length.toLocaleString('pt-BR')} ícones disponíveis (Portfólio Mari Mou + acervo Nutbook) renderizam seus caminhos SVG inline com coreografia personalizada por metáfora — sem pulinho genérico — e aceitam as 4 cores oficiais (preto, branco, verde-lima e verde escuro). Passe o mouse sobre qualquer ícone ou ative o loop.</p>
      <div className="mm-icon-controls-bar">
        <IconColorPicker value={color} onChange={setColor} />
        <button type="button" className="mm-button secondary sm mm-icon-play-toggle" aria-pressed={playing} onClick={() => setPlaying(!playing)}>
          {playing ? <Pause size={14} /> : <Play size={14} />}
          {playing ? 'Pausar loop' : 'Animar todos'}
        </button>
      </div>
      <div className="mm-toolbar">
        <label>Buscar<input type="search" value={term} onChange={change(setTerm)} placeholder="calendar, rocket, chart, bell, wifi…" /></label>
        <label>Categoria<select aria-label="Categoria" value={group} onChange={change(setGroup)}><option value="">Todas as categorias</option>{[...new Set(library.map(i => i[1]))].map(g => <option key={g}>{g}</option>)}</select></label>
        <label>Variante<select aria-label="Variante" value={variant} onChange={change(setVariant)}><option value="single">Single</option><option value="duo">Duo</option></select></label>
        <label>Tamanho<select aria-label="Tamanho" value={size} onChange={change(setSize)}>{['xs', 'sm', 'md', 'lg', 'xl'].map(s => <option key={s}>{s}</option>)}</select></label>
      </div>
      <p className="explain" role="status">{items.length} entradas · cor {colorMeta.label} ({colorMeta.hex}) · {items.length ? 'página ' + (page + 1) + ' de ' + pages : 'nenhum resultado'}</p>
      <div className="mm-icon-library" data-icon-color={color}>
        {items.slice(page * 60, page * 60 + 60).map(([name, category]) => {
          const motionNote = BESPOKE_DESCRIPTIONS[name] || choreographyLabel(iconChoreography(name, category))
          return (
            <button
              key={category + name}
              type="button"
              className="mm-icon-trigger"
              title={category + ' · ' + motionNote + ' · Copiar ' + name}
              onClick={() => copy(name)}
            >
              <span className="mm-icon-well" data-surface={colorMeta.surface}>
                <Icon name={name} category={category} variant={variant} size={size} color={color} animated playing={playing} />
              </span>
              <code>{name}</code>
            </button>
          )
        })}
      </div>
      {pages > 1 && <div className="mm-paging"><button type="button" className="mm-button secondary sm" disabled={!page} onClick={() => setPage(page - 1)}>Anterior</button><button type="button" className="mm-button secondary sm" disabled={page + 1 >= pages} onClick={() => setPage(page + 1)}>Próxima</button></div>}
    </section>
  )
}
