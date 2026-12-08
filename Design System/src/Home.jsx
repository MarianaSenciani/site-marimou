import { Button } from './components'
import React from 'react'
import { ArrowRight, ArrowUpRight, BookOpen, Circle, MousePointer2, SwatchBook, Type } from 'lucide-react'
import { palette } from './Foundations'
import { components, foundations } from './catalog'

/* Orthographic study of the eight-arm mark. One contour generates all faces. */
function reliefContour(radius, width) {
  const points = []
  for (let arm = 0; arm < 8; arm++) {
    const angle = arm * Math.PI / 4
    for (const [x,y] of [[width / Math.tan(Math.PI / 8),-width],[radius,-width],[radius,width]]) {
      const px = x*Math.cos(angle)-y*Math.sin(angle)
      const py = x*Math.sin(angle)+y*Math.cos(angle)
      points.push([px*.94-py*.34, (px*.34+py*.94)*.68])
    }
  }
  return points
}
function Plate({ y, fill, edge, depth }) {
  const points = reliefContour(105,16)
  return <g transform={'translate(205 '+y+')'}>{points.map(([x1,y1],i) => {
    const [x2,y2] = points[(i+1)%points.length]
    return <polygon key={i} points={[[x1,y1],[x2,y2],[x2,y2+depth],[x1,y1+depth]].join(' ')} fill={edge} stroke={edge} strokeWidth=".8"/>
  })}<polygon points={points.join(' ')} fill={fill} stroke={edge} strokeWidth="1"/></g>
}
export function MarkStudy() {
  return <svg className="mark-study" viewBox="0 0 410 250" role="img" aria-label="Estudo em camadas do asterisco Mari Mou, em lima, marfim e oliva">
    <defs><pattern id="dots" width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="#aeb39d" opacity=".42"/></pattern></defs>
    <rect x="0" y="0" width="410" height="250" fill="url(#dots)"/>
    <g stroke="#aeb39d" opacity=".48" fill="none" strokeWidth=".8" strokeDasharray="3 5"><path d="M110 93v83m189-80v82M205 33v188"/></g>
    <Plate y={164} fill="#566144" edge="#303625" depth={9}/><Plate y={130} fill="#f2f1e8" edge="#a4a995" depth={9}/><Plate y={88} fill="#bddb42" edge="#7e972d" depth={11}/>
    <g fill="none" stroke="#9da58a" strokeWidth=".8"><path d="M281 63l19-23h38m-191 122-22 22H75"/></g>
    <g fontFamily="monospace" fontSize="9" fill="#c2c8b4"><text x="302" y="34">#BDDB42</text><text x="66" y="198">#303625</text></g>
    <g stroke="#9aab76" strokeWidth="1">{[[10,10],[400,10],[10,240],[400,240]].map(([x,y])=><path key={x+'-'+y} d={`M${x-3} ${y}h6 M${x} ${y-3}v6`}/>)}</g>
  </svg>
}
export function Miniature({ kind }) {
  if (kind==='cores') return <div aria-hidden="true" className="mini palette-mini">{[palette[0],palette[2],palette[1],palette[3],palette[5]].map(([id])=><i key={id} style={{background:'var(--mm-'+id+')'}}/>)}</div>
  if (kind==='tipografia') return <div aria-hidden="true" className="mini type-mini"><b>Aa</b><span>Alexandria<br/><i>Inter Regular</i></span></div>
  return <div aria-hidden="true" className="mini parts-mini"><span>Explorar <ArrowUpRight size={14}/></span><i><b/></i><em><MousePointer2 size={16}/></em></div>
}
export function Home() {
  const cards = [
    ['cores','Paleta de cores','As cores da marca e suas combinações.','#/fundamentos/cores',SwatchBook],
    ['tipografia','Tipografia','Famílias, escalas e pesos em uso.','#/fundamentos/tipografia',Type],
    ['componentes','Componentes','Variantes e estados para experimentar.','#/todos',MousePointer2],
  ]
  return <>
    <section className="hero"><div className="hero-copy"><div className="eyebrow"><i className="live-dot"/> Biblioteca do portfólio</div>
      <h1>Design <span>System</span><b>.</b></h1><p>Tokens, componentes e padrões que dão forma ao portfólio da Mari Mou.</p>
      <div className="hero-actions"><Button href="#/todos">Explorar componentes <ArrowRight size={16}/></Button><Button variant="secondary" href="#/fundamentos"><BookOpen size={15}/> Fundamentos</Button></div></div>
      <figure className="study"><MarkStudy/><figcaption><span>Símbolo da marca</span><span>Estudo em camadas</span></figcaption></figure></section>
    <section className="home-section"><div className="section-heading"><h2>Explore a biblioteca</h2><span className="section-count">{foundations.length} fundamentos <b>·</b> {components.length} componentes</span></div>
      <div className="featured-grid">{cards.map(([kind,title,description,href,Icon])=><a className="feature" key={kind} href={href}><Miniature kind={kind}/><div className="feature-copy"><div><h3>{title}</h3><ArrowUpRight size={17}/></div><p>{description}</p></div></a>)}</div></section>
    <section className="home-section recent"><div className="section-heading"><h2>Histórico de versões</h2></div><div className="release"><span className="release-no"><Circle size={9} fill="currentColor"/> v1.0.0</span><div><h3>Biblioteca do portfólio</h3><p>Cards dos três cases, cenas editoriais, estados de formulário e biblioteca de ícones com escalas compartilhadas.</p></div></div></section>
  </>
}

