import React from 'react'

function Svg({ size = 24, viewBox = '0 0 24 24', className = '', strokeWidth = 1.85, label, children, ...props }) {
  return (
    <svg
      viewBox={viewBox}
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={'mm-bespoke-svg ' + className}
      {...props}
    >
      {children}
    </svg>
  )
}

/* 1. Pesquisa em movimento: lupa varre o campo com brilho atravessando a lente */
export function ProcessSearch(props) {
  return (
    <Svg className="mm-i-search" {...props}>
      <g className="mm-search-group">
        <circle className="mm-search-lens" cx="11" cy="11" r="7.5" />
        <path className="mm-search-glint" pathLength={1} d="M7.8 9.2a4.2 4.2 0 0 1 3.4-2.1" />
        <path className="mm-search-handle" d="m20.5 20.5-4.1-4.1" />
      </g>
    </Svg>
  )
}

/* 2. Wireframe montando peça por peça (exatamente como no site) */
export function ProcessWireframe(props) {
  return (
    <Svg viewBox="0 0 32 32" strokeWidth={1.6} className="mm-i-wireframe" {...props}>
      <rect className="mm-wire-part mm-wire-0" x="3" y="4" width="26" height="24" rx="2" />
      <path className="mm-wire-part mm-wire-1" d="M3 10H29" />
      <rect className="mm-wire-part mm-wire-2" x="6" y="13" width="6" height="12" rx="1" />
      <rect className="mm-wire-part mm-wire-3" x="16" y="13" width="10" height="6" rx="1" />
      <path className="mm-wire-part mm-wire-4" d="M16 22H26M16 25H22" />
    </Svg>
  )
}

/* 3. Gráfico subindo de baixo para cima + linha de tendência desenhada (exatamente como no site) */
export function ProcessChart(props) {
  return (
    <Svg viewBox="0 0 32 32" strokeWidth={1.8} className="mm-i-chart" {...props}>
      <path className="mm-chart-bar mm-chart-0" d="M5 28V24" />
      <path className="mm-chart-bar mm-chart-1" d="M12 28V21" />
      <path className="mm-chart-bar mm-chart-2" d="M19 28V17" />
      <path className="mm-chart-bar mm-chart-3" d="M26 28V12" />
      <path className="mm-chart-line" pathLength={1} d="M4 19L12 13L19 15L28 4M23 4H28V9" />
    </Svg>
  )
}

/* 4. Calendário: folha destacando e caindo para mostrar a passagem do tempo */
export function Calendar(props) {
  return (
    <Svg className="mm-i-calendar" {...props}>
      <path className="mm-cal-ring mm-cal-ring-l" d="M8 2.5v3.5" />
      <path className="mm-cal-ring mm-cal-ring-r" d="M16 2.5v3.5" />
      <rect className="mm-cal-frame" x="3" y="4.5" width="18" height="17" rx="2.2" />
      <path className="mm-cal-bar" d="M3 9.5h18" />
      <g className="mm-cal-days">
        <circle className="mm-cal-dot mm-cal-d0" cx="8" cy="13.5" r=".75" fill="currentColor" stroke="none" />
        <circle className="mm-cal-dot mm-cal-d1" cx="12" cy="13.5" r=".75" fill="currentColor" stroke="none" />
        <circle className="mm-cal-dot mm-cal-d2" cx="16" cy="13.5" r=".75" fill="currentColor" stroke="none" />
        <circle className="mm-cal-dot mm-cal-d3" cx="8" cy="17.5" r=".75" fill="currentColor" stroke="none" />
        <circle className="mm-cal-dot mm-cal-d4" cx="12" cy="17.5" r=".75" fill="currentColor" stroke="none" />
        <circle className="mm-cal-dot mm-cal-d5" cx="16" cy="17.5" r=".75" fill="currentColor" stroke="none" />
      </g>
      <path className="mm-cal-page" d="M4.5 10.5h15v8.8a1.2 1.2 0 0 1-1.2 1.2H5.7a1.2 1.2 0 0 1-1.2-1.2z" />
    </Svg>
  )
}

/* 5. Foguetinho: chama embaixo queima, estica e solta faíscas separadamente enquanto a nave vibra e decola */
export function Rocket(props) {
  return (
    <Svg className="mm-i-rocket" {...props}>
      <g className="mm-rocket-exhaust">
        <path className="mm-rocket-flame-main" d="M5.2 15.8c-1.5 1.3-2.3 5-2.3 5s3.7-.8 5-2.3c.7-.8.7-2-.1-2.8a2.1 2.1 0 0 0-2.6.1z" />
        <path className="mm-rocket-spark mm-rocket-spark-1" d="M2.2 21.8l1.6-1.6" />
        <path className="mm-rocket-spark mm-rocket-spark-2" d="M5.4 22.2l1.2-1.2" />
      </g>
      <g className="mm-rocket-body">
        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05" />
        <path d="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z" />
        <circle className="mm-rocket-window" cx="15.3" cy="8.7" r="1.2" />
      </g>
    </Svg>
  )
}

/* 6–10. Setas: haste se estende com stroke-draw e ponta avança com follow-through */
export function ArrowDown(props) {
  return (
    <Svg className="mm-i-arrow-down" {...props}>
      <path className="mm-arrow-shaft" pathLength={1} d="M12 5v14" />
      <path className="mm-arrow-head" d="m19 12-7 7-7-7" />
    </Svg>
  )
}

export function ArrowUp(props) {
  return (
    <Svg className="mm-i-arrow-up" {...props}>
      <path className="mm-arrow-shaft" pathLength={1} d="M12 19V5" />
      <path className="mm-arrow-head" d="m5 12 7-7 7 7" />
    </Svg>
  )
}

export function ArrowLeft(props) {
  return (
    <Svg className="mm-i-arrow-left" {...props}>
      <path className="mm-arrow-shaft" pathLength={1} d="M19 12H5" />
      <path className="mm-arrow-head" d="m12 19-7-7 7-7" />
    </Svg>
  )
}

export function ArrowRight(props) {
  return (
    <Svg className="mm-i-arrow-right" {...props}>
      <path className="mm-arrow-shaft" pathLength={1} d="M5 12h14" />
      <path className="mm-arrow-head" d="m12 5 7 7-7 7" />
    </Svg>
  )
}

export function ArrowUpRight(props) {
  return (
    <Svg className="mm-i-arrow-ur" {...props}>
      <path className="mm-arrow-shaft" pathLength={1} d="M7 17 17 7" />
      <path className="mm-arrow-head" d="M7 7h10v10" />
    </Svg>
  )
}

/* 11. Bateria: células carregando uma a uma dentro da carcaça */
export function BatteryFull(props) {
  return (
    <Svg className="mm-i-battery" {...props}>
      <rect className="mm-bat-shell" x="2" y="7" width="16" height="10" rx="2" />
      <path className="mm-bat-tip" d="M22 11v2" />
      <path className="mm-bat-cell mm-bat-c0" d="M6 10.5v3" />
      <path className="mm-bat-cell mm-bat-c1" d="M10 10.5v3" />
      <path className="mm-bat-cell mm-bat-c2" d="M14 10.5v3" />
    </Svg>
  )
}

/* 12. Sino: cúpula balança no pivô superior e badalo acompanha com atraso físico */
export function Bell(props) {
  return (
    <Svg className="mm-i-bell" {...props}>
      <path className="mm-bell-clapper" d="M10.27 21a2 2 0 0 0 3.46 0" />
      <path className="mm-bell-dome" d="M3.26 15.33A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.67C19.41 13.96 18 12.5 18 8A6 6 0 0 0 6 8c0 4.5-1.41 5.96-2.74 7.33" />
    </Svg>
  )
}

/* 13–14. Check & CheckCheck: traço desenhado da esquerda para a direita, e duplo visto sequencial */
export function Check(props) {
  return (
    <Svg className="mm-i-check" {...props}>
      <path className="mm-check-stroke" pathLength={1} d="M4 12l5 5L20 6" />
    </Svg>
  )
}

export function CheckCheck(props) {
  return (
    <Svg className="mm-i-checkcheck" {...props}>
      <path className="mm-check-1" pathLength={1} d="M2 12l5 5L18 6" />
      <path className="mm-check-2" pathLength={1} d="M13 16l1.5 1.5L22 10" />
    </Svg>
  )
}

/* 15–17. Chevrons: onda com eco fantasma deslizando atrás */
export function ChevronDown(props) {
  return (
    <Svg className="mm-i-chev-down" {...props}>
      <path className="mm-chev-echo" d="m6 9 6 6 6-6" />
      <path className="mm-chev-lead" d="m6 9 6 6 6-6" />
    </Svg>
  )
}

export function ChevronLeft(props) {
  return (
    <Svg className="mm-i-chev-left" {...props}>
      <path className="mm-chev-echo" d="m15 18-6-6 6-6" />
      <path className="mm-chev-lead" d="m15 18-6-6 6-6" />
    </Svg>
  )
}

export function ChevronRight(props) {
  return (
    <Svg className="mm-i-chev-right" {...props}>
      <path className="mm-chev-echo" d="m9 18 6-6-6-6" />
      <path className="mm-chev-lead" d="m9 18 6-6-6-6" />
    </Svg>
  )
}

/* 18. Download: bandeja firme no chão enquanto a seta mergulha e reaparece de cima */
export function Download(props) {
  return (
    <Svg className="mm-i-download" {...props}>
      <g className="mm-dl-arrow">
        <path d="M12 15V3" />
        <path d="m7 10 5 5 5-5" />
      </g>
      <path className="mm-dl-tray" d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    </Svg>
  )
}

/* 19–20. Maximize2 & Minimize2: cantos opostos abrem para fora ou convergem ao centro */
export function Maximize2(props) {
  return (
    <Svg className="mm-i-maximize" {...props}>
      <g className="mm-max-tr">
        <path d="M15 3h6v6" />
        <path d="m21 3-7 7" />
      </g>
      <g className="mm-max-bl">
        <path d="M9 21H3v-6" />
        <path d="m3 21 7-7" />
      </g>
    </Svg>
  )
}

export function Minimize2(props) {
  return (
    <Svg className="mm-i-minimize" {...props}>
      <g className="mm-min-tr">
        <path d="M14 10h6M14 10V4" />
        <path d="m21 3-7 7" />
      </g>
      <g className="mm-min-bl">
        <path d="M10 14H4M10 14v6" />
        <path d="m3 21 7-7" />
      </g>
    </Svg>
  )
}

/* 21. Menu: 3 barras deslizando em cascata sanfonada */
export function Menu(props) {
  return (
    <Svg className="mm-i-menu" {...props}>
      <path className="mm-menu-bar mm-menu-0" d="M4 6h16" />
      <path className="mm-menu-bar mm-menu-1" d="M4 12h16" />
      <path className="mm-menu-bar mm-menu-2" d="M4 18h16" />
    </Svg>
  )
}

/* 22. Mensagem: balão vivo com 3 pontinhos digitando dentro */
export function MessageCircle(props) {
  return (
    <Svg className="mm-i-message" {...props}>
      <path className="mm-msg-bubble" d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
      <circle className="mm-msg-dot mm-msg-d0" cx="8.8" cy="12" r=".85" fill="currentColor" stroke="none" />
      <circle className="mm-msg-dot mm-msg-d1" cx="12" cy="12" r=".85" fill="currentColor" stroke="none" />
      <circle className="mm-msg-dot mm-msg-d2" cx="15.2" cy="12" r=".85" fill="currentColor" stroke="none" />
    </Svg>
  )
}

/* 23. Microfone: base fixa enquanto a cápsula pulsa captando voz */
export function Mic(props) {
  return (
    <Svg className="mm-i-mic" {...props}>
      <rect className="mm-mic-capsule" x="9" y="2" width="6" height="11" rx="3" />
      <path className="mm-mic-arc" d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <path className="mm-mic-stand" d="M12 19v3M8.5 22h7" />
    </Svg>
  )
}

/* 24. Lua: crescente balança suavemente enquanto duas estrelinhas piscam ao lado */
export function Moon(props) {
  return (
    <Svg className="mm-i-moon" {...props}>
      <path className="mm-moon-crescent" d="M12 3a6.5 6.5 0 0 0 9 9 9 9 0 1 1-9-9Z" />
      <path className="mm-moon-star mm-moon-s1" d="M17.5 4.2v2.4M16.3 5.4h2.4" strokeWidth={1.5} />
      <circle className="mm-moon-star mm-moon-s2" cx="20.4" cy="8.2" r=".8" fill="currentColor" stroke="none" />
    </Svg>
  )
}

/* 25. MoveHorizontal: pontas esticam para esquerda e direita puxando o eixo */
export function MoveHorizontal(props) {
  return (
    <Svg className="mm-i-move-h" {...props}>
      <path className="mm-mh-rail" d="M4 12h16" />
      <path className="mm-mh-left" d="m6 8-4 4 4 4" />
      <path className="mm-mh-right" d="m18 8 4 4-4 4" />
    </Svg>
  )
}

/* 26. Pause: barras alternam compasso de pausa */
export function Pause(props) {
  return (
    <Svg className="mm-i-pause" {...props}>
      <rect className="mm-pause-l" x="6" y="4" width="4" height="16" rx="1" />
      <rect className="mm-pause-r" x="14" y="4" width="4" height="16" rx="1" />
    </Svg>
  )
}

/* 27. Telefone: monofone toca com vibração dupla + ondas saindo */
export function Phone(props) {
  return (
    <Svg className="mm-i-phone" {...props}>
      <path className="mm-phone-body" d="M13.83 16.57a1 1 0 0 1 1.21-.3l.3.12A16 16 0 0 0 20 17.5a1 1 0 0 1 1 1V21a1 1 0 0 1-1 1A18 18 0 0 1 2 4a1 1 0 0 1 1-1h2.5a1 1 0 0 1 1 1c0 1.63.36 3.22 1.07 4.68a1 1 0 0 1-.26 1.19l-1.27 1.27a14.1 14.1 0 0 0 6.82 6.82Z" />
      <path className="mm-phone-ring mm-phone-r1" d="M15 5a4 4 0 0 1 4 4" />
      <path className="mm-phone-ring mm-phone-r2" d="M15 2a7 7 0 0 1 7 7" />
    </Svg>
  )
}

/* 28. Play: contorno se desenha e avança com energia */
export function Play(props) {
  return (
    <Svg className="mm-i-play" {...props}>
      <polygon className="mm-play-tri" pathLength={1} points="6 4 20 12 6 20 6 4" />
    </Svg>
  )
}

/* 29. Plus: traços se cruzam desenhando e giram 90° com precisão */
export function Plus(props) {
  return (
    <Svg className="mm-i-plus" {...props}>
      <g className="mm-plus-group">
        <path className="mm-plus-v" pathLength={1} d="M12 5v14" />
        <path className="mm-plus-h" pathLength={1} d="M5 12h14" />
      </g>
    </Svg>
  )
}

/* 30. Search: mesma lupa expressiva com varredura e brilho */
export function Search(props) {
  return <ProcessSearch {...props} />
}

/* 31. Send: aviãozinho decola na diagonal deixando rastro e retorna suavemente */
export function Send(props) {
  return (
    <Svg className="mm-i-send" {...props}>
      <path className="mm-send-trail" pathLength={1} d="M3 21 8.5 15.5" />
      <g className="mm-send-plane">
        <path d="M14.54 21.69a.5.5 0 0 0 .93-.02L21.97 2.65a.5.5 0 0 0-.62-.62L2.33 8.53a.5.5 0 0 0-.02.93l7.93 3.18a2 2 0 0 1 1.11 1.11z" />
        <path d="M21.85 2.15 10.91 13.09" />
      </g>
    </Svg>
  )
}

/* 32. Signal: 5 barras crescendo em sequência da esquerda para a direita */
export function Signal(props) {
  return (
    <Svg className="mm-i-signal" {...props}>
      <path className="mm-sig-bar mm-sig-0" d="M2 20h.01" />
      <path className="mm-sig-bar mm-sig-1" d="M7 20v-4" />
      <path className="mm-sig-bar mm-sig-2" d="M12 20v-8" />
      <path className="mm-sig-bar mm-sig-3" d="M17 20V8" />
      <path className="mm-sig-bar mm-sig-4" d="M22 20V4" />
    </Svg>
  )
}

/* 33. Sun: núcleo respira enquanto os 8 raios irradiam em onda circular */
export function Sun(props) {
  return (
    <Svg className="mm-i-sun" {...props}>
      <circle className="mm-sun-core" cx="12" cy="12" r="4" />
      <g className="mm-sun-rays">
        <path className="mm-sun-ray" style={{ '--r': 0 }} d="M12 2v2.2" />
        <path className="mm-sun-ray" style={{ '--r': 1 }} d="m19.07 4.93-1.56 1.56" />
        <path className="mm-sun-ray" style={{ '--r': 2 }} d="M20 12h2.2" />
        <path className="mm-sun-ray" style={{ '--r': 3 }} d="m17.51 17.51 1.56 1.56" />
        <path className="mm-sun-ray" style={{ '--r': 4 }} d="M12 19.8V22" />
        <path className="mm-sun-ray" style={{ '--r': 5 }} d="m6.49 17.51-1.56 1.56" />
        <path className="mm-sun-ray" style={{ '--r': 6 }} d="M1.8 12H4" />
        <path className="mm-sun-ray" style={{ '--r': 7 }} d="m4.93 4.93 1.56 1.56" />
      </g>
    </Svg>
  )
}

/* 34. UserRound: cabeça inclina em saudação enquanto os ombros desenham da esquerda para a direita */
export function UserRound(props) {
  return (
    <Svg className="mm-i-user" {...props}>
      <circle className="mm-user-head" cx="12" cy="8" r="4.8" />
      <path className="mm-user-body" pathLength={1} d="M4 21a8 8 0 0 1 16 0" />
    </Svg>
  )
}

/* 35. Video: lente foca e luz REC pisca dentro da câmera */
export function Video(props) {
  return (
    <Svg className="mm-i-video" {...props}>
      <rect className="mm-vid-body" x="2" y="6" width="14" height="12" rx="2" />
      <path className="mm-vid-lens" d="m16 10 5.1-3.1a.6.6 0 0 1 .9.5v9.2a.6.6 0 0 1-.9.5L16 14" />
      <circle className="mm-vid-rec" cx="6.2" cy="10" r="1.25" fill="currentColor" stroke="none" />
    </Svg>
  )
}

/* 36. Wifi: ponto base acende e os 3 arcos irradiam de dentro para fora */
export function Wifi(props) {
  return (
    <Svg className="mm-i-wifi" {...props}>
      <path className="mm-wifi-dot" d="M12 20h.01" />
      <path className="mm-wifi-arc mm-wifi-1" d="M8.5 16.43a5 5 0 0 1 7 0" />
      <path className="mm-wifi-arc mm-wifi-2" d="M5 12.86a10 10 0 0 1 14 0" />
      <path className="mm-wifi-arc mm-wifi-3" d="M2 8.82a15 15 0 0 1 20 0" />
    </Svg>
  )
}

export const bespokePortfolioIcons = {
  ProcessSearch,
  ProcessWireframe,
  ProcessChart,
  Calendar,
  Rocket,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BatteryFull,
  Bell,
  Check,
  CheckCheck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Maximize2,
  Menu,
  MessageCircle,
  Mic,
  Minimize2,
  Moon,
  MoveHorizontal,
  Pause,
  Phone,
  Play,
  Plus,
  Search,
  Send,
  Signal,
  Sun,
  UserRound,
  Video,
  Wifi,
}

export const BESPOKE_DESCRIPTIONS = {
  ProcessSearch: 'Lupa varrendo com brilho na lente',
  ProcessWireframe: 'Blocos de wireframe montando em sequência',
  ProcessChart: 'Barras subindo da base + linha de tendência',
  Calendar: 'Folha caindo mostrando a passagem do tempo',
  Rocket: 'Chama acesa embaixo + vibração e propulsão',
  ArrowDown: 'Haste desenhada + queda elástica da ponta',
  ArrowLeft: 'Haste desenhada + avanço para a esquerda',
  ArrowRight: 'Haste desenhada + avanço para a direita',
  ArrowUp: 'Haste desenhada + impulso vertical',
  ArrowUpRight: 'Haste diagonal + abertura de link externo',
  BatteryFull: 'Células carregando uma a uma',
  Bell: 'Cúpula oscilando + badalo com atraso físico',
  Check: 'Visto desenhado traço a traço',
  CheckCheck: 'Dois vistos desenhados em sequência',
  ChevronDown: 'Seta dupla com eco descendente',
  ChevronLeft: 'Seta dupla com eco para a esquerda',
  ChevronRight: 'Seta dupla com eco para a direita',
  Download: 'Seta mergulhando na bandeja fixa',
  Maximize2: 'Cantos opostos expandindo para fora',
  Minimize2: 'Cantos opostos convergindo ao centro',
  Menu: 'Três barras em cascata sanfonada',
  MessageCircle: 'Balão com 3 pontinhos digitando dentro',
  Mic: 'Cápsula pulsando na base firme',
  Moon: 'Crescente suave com estrelas cintilando',
  MoveHorizontal: 'Pontas esticando o eixo horizontal',
  Pause: 'Barras em compasso alternado',
  Phone: 'Vibração dupla com ondas de chamada',
  Play: 'Contorno desenhado + impulso de reprodução',
  Plus: 'Traços cruzados + giro preciso de 90°',
  Search: 'Lupa varrendo com brilho na lente',
  Send: 'Aviãozinho decolando com rastro de voo',
  Signal: '5 barras crescendo da esquerda à direita',
  Sun: 'Núcleo pulsante + 8 raios em onda circular',
  UserRound: 'Saudação suave de cabeça e ombros',
  Video: 'Foco de lente + indicador REC piscando',
  Wifi: 'Ondas irradiando do ponto central para fora',
}
