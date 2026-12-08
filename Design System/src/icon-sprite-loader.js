const ATTR_MAP = {
  'stroke-width': 'strokeWidth',
  'stroke-linecap': 'strokeLinecap',
  'stroke-linejoin': 'strokeLinejoin',
  'stroke-miterlimit': 'strokeMiterlimit',
  'stroke-dasharray': 'strokeDasharray',
  'stroke-dashoffset': 'strokeDashoffset',
  'stroke-opacity': 'strokeOpacity',
  'fill-rule': 'fillRule',
  'clip-rule': 'clipRule',
  'fill-opacity': 'fillOpacity',
  class: 'className',
}

const GEOMETRY_TAGS = new Set(['path', 'rect', 'circle', 'line', 'polyline', 'polygon', 'ellipse'])
const spriteCache = new Map()
const inflight = new Map()

function convertAttrs(el) {
  const out = {}
  for (const attr of Array.from(el.attributes)) {
    if (attr.name === 'id' || attr.name === 'xmlns') continue
    const key = ATTR_MAP[attr.name] || attr.name
    out[key] = attr.value
  }
  return out
}

function analyzePathGeometry(d) {
  const tokens = d.match(/[a-zA-Z]|[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/g)
  if (!tokens) return { minX: 12, minY: 12, startX: 12, endX: 12, closed: false }
  let x = 0, y = 0, sx = 0, sy = 0
  let startX = null, minX = Infinity, minY = Infinity, closed = false
  let cmd = '', i = 0
  const num = () => Number(tokens[i++])
  const track = (nx, ny) => {
    if (startX === null) startX = nx
    if (nx < minX) minX = nx
    if (ny < minY) minY = ny
  }
  while (i < tokens.length) {
    if (/^[a-zA-Z]$/.test(tokens[i])) {
      cmd = tokens[i++]
      if (cmd === 'Z' || cmd === 'z') {
        closed = true
        x = sx
        y = sy
      }
      continue
    }
    switch (cmd) {
      case 'M': x = num(); y = num(); sx = x; sy = y; track(x, y); cmd = 'L'; break
      case 'm': x += num(); y += num(); sx = x; sy = y; track(x, y); cmd = 'l'; break
      case 'L': x = num(); y = num(); track(x, y); break
      case 'l': x += num(); y += num(); track(x, y); break
      case 'H': x = num(); track(x, y); break
      case 'h': x += num(); track(x, y); break
      case 'V': y = num(); track(x, y); break
      case 'v': y += num(); track(x, y); break
      case 'C': i += 4; x = num(); y = num(); track(x, y); break
      case 'c': i += 4; x += num(); y += num(); track(x, y); break
      case 'S':
      case 'Q': i += 2; x = num(); y = num(); track(x, y); break
      case 's':
      case 'q': i += 2; x += num(); y += num(); track(x, y); break
      case 'T': x = num(); y = num(); track(x, y); break
      case 't': x += num(); y += num(); track(x, y); break
      case 'A': i += 5; x = num(); y = num(); track(x, y); break
      case 'a': i += 5; x += num(); y += num(); track(x, y); break
      default: i++; break
    }
  }
  return {
    minX: Number.isFinite(minX) ? minX : 12,
    minY: Number.isFinite(minY) ? minY : 12,
    startX: startX ?? 12,
    endX: x,
    closed,
  }
}

function elementBounds(tag, attrs) {
  if (tag === 'path' && attrs.d) return analyzePathGeometry(attrs.d)
  if (tag === 'rect') {
    const x = Number(attrs.x || 0), y = Number(attrs.y || 0)
    return { minX: x, minY: y, startX: x, endX: x + Number(attrs.width || 0), closed: true }
  }
  if (tag === 'circle' || tag === 'ellipse') {
    const cx = Number(attrs.cx || 12), cy = Number(attrs.cy || 12)
    const rx = Number(attrs.r || attrs.rx || 0), ry = Number(attrs.r || attrs.ry || 0)
    return { minX: cx - rx, minY: cy - ry, startX: cx - rx, endX: cx + rx, closed: true }
  }
  if (tag === 'line') {
    const x1 = Number(attrs.x1 || 0), x2 = Number(attrs.x2 || 0)
    const y1 = Number(attrs.y1 || 0), y2 = Number(attrs.y2 || 0)
    return { minX: Math.min(x1, x2), minY: Math.min(y1, y2), startX: x1, endX: x2, closed: false }
  }
  if ((tag === 'polyline' || tag === 'polygon') && attrs.points) {
    const nums = attrs.points.match(/[-+]?(?:\d+\.?\d*|\.\d+)/g)?.map(Number) || []
    let minX = Infinity, minY = Infinity
    for (let i = 0; i < nums.length - 1; i += 2) {
      if (nums[i] < minX) minX = nums[i]
      if (nums[i + 1] < minY) minY = nums[i + 1]
    }
    return {
      minX: Number.isFinite(minX) ? minX : 12,
      minY: Number.isFinite(minY) ? minY : 12,
      startX: nums[0] ?? 12,
      endX: nums.length >= 2 ? nums[nums.length - 2] : 12,
      closed: tag === 'polygon',
    }
  }
  return { minX: 12, minY: 12, startX: 12, endX: 12, closed: false }
}

function classifyElement(tag, attrs, index) {
  const d = attrs.d || ''
  const isDot = tag === 'path' && /^M[\d.\s,-]+[hH]\.?0?1\s*$/.test(d.trim())
  const isHorizontalBar = tag === 'path' && /^M[\d.\s,-]+[hH][\d.-]+\s*$/.test(d.trim()) && !isDot
  const isVerticalBar = tag === 'path' && /^M[\d.\s,-]+[vV][\d.-]+\s*$/.test(d.trim())
  const isRocketFlame = tag === 'path' && d.startsWith('M4.5 16.5')
  const bounds = elementBounds(tag, attrs)
  const isRtlPath = !isDot && !bounds.closed && bounds.startX > bounds.endX + 0.5
  return {
    tag,
    attrs,
    index,
    ltrIndex: index,
    minX: bounds.minX,
    minY: bounds.minY,
    isGeometry: GEOMETRY_TAGS.has(tag),
    isDot,
    isHorizontalBar,
    isVerticalBar,
    isRocketFlame,
    isRtlPath,
  }
}

export function loadSpriteMap(url) {
  if (spriteCache.has(url)) return Promise.resolve(spriteCache.get(url))
  if (inflight.has(url)) return inflight.get(url)

  const promise = fetch(url)
    .then(response => response.text())
    .then(text => {
      const doc = new DOMParser().parseFromString(text, 'image/svg+xml')
      const map = new Map()
      doc.querySelectorAll('symbol[id]').forEach(symbol => {
        const id = symbol.getAttribute('id')
        const symAttrs = convertAttrs(symbol)
        const children = Array.from(symbol.children).map((child, index) =>
          classifyElement(child.tagName.toLowerCase(), convertAttrs(child), index)
        )
        const ordered = [...children].sort((a, b) => (a.minX - b.minX) || (a.minY - b.minY) || (a.index - b.index))
        ordered.forEach((item, rank) => { item.ltrIndex = rank })
        map.set(id, {
          viewBox: symAttrs.viewBox || '0 0 24 24',
          fill: symAttrs.fill ?? 'none',
          stroke: symAttrs.stroke,
          strokeWidth: symAttrs.strokeWidth,
          strokeLinecap: symAttrs.strokeLinecap,
          strokeLinejoin: symAttrs.strokeLinejoin,
          children,
        })
      })
      spriteCache.set(url, map)
      inflight.delete(url)
      return map
    })
    .catch(() => {
      inflight.delete(url)
      return null
    })

  inflight.set(url, promise)
  return promise
}

export function getCachedSpriteMap(url) {
  return spriteCache.get(url) || null
}

const CHOREOGRAPHY_META = {
  'calendar-flip': 'Folhas caindo mostrando a passagem do tempo',
  'rocket-thruster': 'Chama acesa embaixo + vibração e propulsão',
  'chart-bars': 'Barras crescendo uma a uma a partir do eixo',
  'chart-line': 'Curva de tendência desenhando da esquerda à direita',
  'chart-pie': 'Fatia do gráfico destacando em destaque',
  'clock-tick': 'Ponteiros marcando a passagem do tempo',
  'hourglass-flip': 'Ampulheta girando 180°',
  'building-lights': 'Prédio surgindo com janelas acendendo em sequência',
  'lid-open': 'Tampa abrindo enquanto a base permanece firme',
  'lock-shackle': 'Haste do cadeado destravando para cima',
  'envelope-flap': 'Aba do envelope abrindo suavemente',
  'bell-clapper': 'Cúpula oscilando com badalo atrasado',
  'eye-blink': 'Piscar natural com movimento da pupila',
  heartbeat: 'Batimento duplo orgânico (lub-dub)',
  'check-draw': 'Visto desenhando traço a traço',
  'bookmark-drop': 'Fita descendo do topo com detalhe desenhado',
  'asterisk-bloom': 'Raios irradiando em sequência circular',
  'wave-radiate': 'Ondas propagando de dentro para fora',
  'rain-fall': 'Gotas ou flocos caindo sob a nuvem',
  'download-drop': 'Seta mergulhando na bandeja fixa',
  'upload-launch': 'Seta subindo a partir da bandeja',
  'copy-peel': 'Folha frontal deslizando sobre a cópia',
  'electric-spark': 'Descarga rápida com traço energizado',
  'orbit-draw': 'Rotação contínua com arco desenhado',
  'arrow-draw': 'Haste desenhada + impulso direcional da ponta',
  'layout-assemble': 'Blocos de layout montando em sequência',
  'anchor-sway': 'Balanço pendular suave / percurso desenhado',
  'stroke-draft': 'Traços desenhando sequencialmente peça por peça',
}

export function iconChoreography(name = '', category = '') {
  const key = String(name).replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()
  const cat = String(category).toLowerCase()

  if (/calendar/.test(key)) return 'calendar-flip'
  if (/rocket/.test(key)) return 'rocket-thruster'
  if (/bar-chart|bar-line-chart|chart-breakout/.test(key)) return 'chart-bars'
  if (/pie-chart/.test(key)) return 'chart-pie'
  if (/line-chart|presentation-chart|trend-up|trend-down|activity/.test(key)) return 'chart-line'
  if (/hourglass/.test(key)) return 'hourglass-flip'
  if (/clock|watch|stopwatch|alarm/.test(key)) return 'clock-tick'
  if (/building|home|bank|store|factory/.test(key)) return 'building-lights'
  if (/archive|trash|inbox|package|gift|briefcase|container/.test(key)) return 'lid-open'
  if (/lock|key|passcode/.test(key)) return 'lock-shackle'
  if (/mail|send|paper-plane/.test(key)) return 'envelope-flap'
  if (/bell|announcement|notification/.test(key)) return 'bell-clapper'
  if (/^eye|glasses|camera|aperture|focus/.test(key)) return 'eye-blink'
  if (/heart/.test(key)) return 'heartbeat'
  if (/check|verified|award|trophy|thumbs/.test(key)) return 'check-draw'
  if (/bookmark|tag|flag|pin|marker/.test(key)) return 'bookmark-drop'
  if (/asterisk|star|sparkle|sun|snowflake|compass/.test(key)) return 'asterisk-bloom'
  if (/wifi|signal|radio|rss|podcast|volume|bluetooth|broadcast|speaker/.test(key)) return 'wave-radiate'
  if (/rain|snow|cloud|droplet|umbrella|wind|storm|hurricane/.test(key)) return 'rain-fall'
  if (/download/.test(key)) return 'download-drop'
  if (/upload/.test(key)) return 'upload-launch'
  if (/copy|layers|flip|duplicate/.test(key)) return 'copy-peel'
  if (/zap|lightning|flash|flame|fire|bolt/.test(key)) return 'electric-spark'
  if (/refresh|repeat|rotate|reverse|loading|loader|spinner|sync|history/.test(key)) return 'orbit-draw'
  if (/arrow|chevron|corner|switch|expand|minimize|maximize|move|log-in|log-out|share/.test(key)) return 'arrow-draw'
  if (/layout|grid|column|row|sidebar|table|slider|filter|distribute|align|flex|spacing|container/.test(key) || cat === 'layout') return 'layout-assemble'
  if (/anchor|globe|map|navigation|plane|ship|car|truck|train|bus|route|luggage|ticket/.test(key) || cat.includes('travel')) return 'anchor-sway'
  if (cat === 'charts') return 'chart-line'
  if (cat === 'weather') return 'rain-fall'
  if (cat === 'time') return 'clock-tick'
  return 'stroke-draft'
}

export function choreographyLabel(kind) {
  return CHOREOGRAPHY_META[kind] || CHOREOGRAPHY_META['stroke-draft']
}
