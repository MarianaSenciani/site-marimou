import { PublicExample } from './PublicExamples'
import React, { useEffect, useRef, useState } from 'react'
import * as M from './components'
import * as P from './portfolio-patterns'
import * as O from './overlays'
import { ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, ChevronRight, FileText, Search, Upload, X } from 'lucide-react'
import { projects, portfolio } from './portfolio-data'
import demoVideo from './assets/pj-mobile.mp4'
import { useReducedMotion } from 'framer-motion'
import { WordPullUp } from '../../src/components/ui/word-pull-up'
import { Reveal } from '../../src/components/ui/reveal'
import { BubbleText } from '../../src/components/ui/bubble-text'
import { MotionPreference } from '../../src/components/ui/motion-context'

export function AmbientGrid() {
  return <P.AmbientGrid><P.SectionHeading eyebrow="Superfície" title="Fundo quadriculado" subtitle="A malha organiza a página por trás do conteúdo."/></P.AmbientGrid>
}
export function PointerGlow() {
  return <P.AmbientGrid interactive><P.SectionHeading eyebrow="Interação" title="Mova o ponteiro" subtitle="O brilho acompanha o mouse dentro desta área."/></P.AmbientGrid>
}
export function SectionHeading() {
  return <P.SectionHeading eyebrow="Portfólio" title="Projetos de destaque" subtitle="Contextos diferentes. Pesquisa, decisões e construção em equipe."/>
}
export function WorkProcess() {
  return <PublicExample kind="process"/>
}

export function Polaroid() {
  return <PublicExample kind="polaroid"/>
}

export function PhotoStack() {
  return <PublicExample kind="photos"/>
}

export function CaseOpening() {
  return <div className="mm-case-opening"><div><P.SectionHeading eyebrow="Sicredi Centro-Norte" title={projects[0].title} subtitle="Pesquisa para orientar canais, linguagem e a ordem das informações nas páginas."/><M.SpecBar items={[['Atuação','Pesquisa e design'],['Plataforma','Web'],['Ano','2025']]}/></div><M.BrowserFrame src={projects[0].media[0]} label="Página PJ · Sicredi"/></div>
}
export function CasePrinciple() {
  const ref=useRef(null)
  const content={lead:'A rede social continuaria importante para atrair.',emphasis:'precisava acontecer em outro lugar.',pill:'Decisão de canal · Landing pages dedicadas para cada campanha'}
  return <div className="demo-stack"><P.CasePrinciple {...content}>A explicação, porém,</P.CasePrinciple><div><M.Button onClick={()=>ref.current.showModal()}>Ver em 100% da viewport</M.Button></div><dialog ref={ref} className="mm-scene-dialog" aria-label="Cena de uma viewport"><M.IconButton label="Fechar cena" onClick={()=>ref.current.close()}><X/></M.IconButton><P.CasePrinciple {...content} full>A explicação, porém,</P.CasePrinciple></dialog></div>
}
export function AnimatedMetric() {
  const [replay,setReplay]=useState(0)
  return <div className="demo-stack"><div className="mm-metrics"><P.Metric value={260} prefix="+" suffix=" mil" label="Sessões nas três URLs · jun–dez/2025" replay={replay}/><P.Metric value={96} suffix="%" label="Acesso mobile nas sessões analisadas" replay={replay}/></div><div><M.Button variant="secondary" onClick={()=>setReplay(replay+1)}>Repetir contagem</M.Button></div></div>
}
export function PrototypeGallery() {
  const [p,setP]=useState(0),[i,setI]=useState(0)
  const project=projects[p],labels=[['Desktop PJ','Celular PJ'],['Equipe','Encontro institucional','Recepção'],['Home','Produto','Checkout']][p]
  return <div className="demo-stack"><div className="mm-row">{projects.map((x,n)=><M.FilterPill key={x.id} selected={p===n} onClick={()=>{setP(n);setI(0)}}>{x.client}</M.FilterPill>)}</div><M.Select label="Visualização" options={labels} value={labels[i]} onValueChange={value=>setI(labels.indexOf(value))}/>{p===1?<P.Polaroid src={project.media[i]} caption={labels[i]+' · LWSA'}/>:p===0&&!i?<M.BrowserFrame src={project.media[i]} label={labels[i]}/>:<M.PhoneFrame src={project.media[i]} label={labels[i]}/>} {p===0 && i===1 && <details className="mm-disclosure"><summary>Reproduzir protótipo mobile</summary><video src={demoVideo} poster={project.media[i]} aria-label="Demonstração da navegação na página PJ" preload="none" controls playsInline muted/></details>}</div>
}
export function ScreenPair() {
  return <div className="photo-pair">{['Home','Detalhe do produto'].map((label,i)=><div key={label}><M.PhoneFrame label={label} src={projects[2].media[i]}/><p>{label} · LIVO</p></div>)}</div>
}
export function CaseClosing() {
  return <div className="demo-stack"><P.SectionHeading eyebrow="Reflexão" title="O que levo deste projeto" subtitle="A escuta orientou tanto a escolha dos canais quanto a ordem do conteúdo."/><div><M.Button variant="primary" href={portfolio+'/projetos'} target="_blank" rel="noreferrer">Explorar projetos <ArrowRight size={16}/></M.Button></div></div>
}
export function ContactCTA() {
  return <div className="demo-stack"><P.SectionHeading eyebrow="Contato" title="Tem um projeto para tirar do papel?" subtitle="Podemos começar por uma conversa sobre o que já existe e qual é o próximo passo."/><div><M.Button variant="primary" href="https://w.app/marimou" target="_blank" rel="noreferrer">Conte-me sobre seu projeto <ArrowUpRight size={16}/></M.Button></div></div>
}
export function MediaDialog() {
  return <O.Overlay trigger="Ampliar fotografia" title="Recepção · LWSA"><img className="mm-media-large" src={projects[1].media[2]} alt="Aplicação da identidade da LWSA na recepção"/></O.Overlay>
}
export function FieldGroup() {
  return <fieldset className="demo-stack"><legend>Informações de contato</legend><M.Input label="Seu nome" autoComplete="name"/><M.Input label="E-mail para retorno" type="email" autoComplete="email" hint="Use um endereço que você acompanha."/></fieldset>
}
export function MultiSelect() {
  const [values,setValues]=useState([])
  return <fieldset className="demo-stack"><legend>Disciplinas</legend>{['Pesquisa','Produto','Direção visual'].map(v=><M.Checkbox key={v} label={v} checked={values.includes(v)} onCheckedChange={checked=>setValues(checked?[...values,v]:values.filter(n=>n!==v))}/>)}<small aria-live="polite">{values.join(' · ')||'Nenhuma disciplina selecionada'}</small></fieldset>
}
export function FileUpload() {
  const inputRef=useRef(null)
  const [file,setFile]=useState(null),[url,setUrl]=useState(''),[dragging,setDragging]=useState(false)
  useEffect(()=>{if(!file?.type?.startsWith('image/')){setUrl('');return}const next=URL.createObjectURL(file);setUrl(next);return()=>URL.revokeObjectURL(next)},[file])
  const pick=next=>{if(next)setFile(next)}
  const sizeLabel=file?(file.size<1024?file.size+' B':file.size<1048576?(file.size/1024).toFixed(1)+' KB':(file.size/1048576).toFixed(1)+' MB'):''
  return <div className="mm-upload">
    <span className="mm-upload-label">Upload de arquivo</span>
    <div
      className={'mm-upload-zone '+(dragging?'is-dragging':'')}
      role="button"
      tabIndex={0}
      aria-label="Selecionar ou arrastar arquivo para envio"
      onClick={()=>inputRef.current?.click()}
      onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();inputRef.current?.click()}}}
      onDragOver={e=>{e.preventDefault();setDragging(true)}}
      onDragLeave={()=>setDragging(false)}
      onDrop={e=>{e.preventDefault();setDragging(false);pick(e.dataTransfer.files?.[0])}}
    >
      <input ref={inputRef} type="file" className="mm-upload-input" onChange={e=>pick(e.target.files?.[0])}/>
      <span className="mm-upload-icon" aria-hidden="true"><Upload size={18}/></span>
      <strong>Arraste um arquivo ou clique para selecionar</strong>
      <small>PNG, JPG, SVG, PDF ou DOC · prévia local instantânea</small>
    </div>
    {file && <div className="mm-upload-file" role="status">
      {url ? <img src={url} alt={'Prévia de '+file.name} className="mm-upload-thumb"/> : <span className="mm-upload-doc" aria-hidden="true"><FileText size={18}/></span>}
      <div className="mm-upload-meta"><b>{file.name}</b><small>{sizeLabel}</small></div>
      <M.IconButton label="Remover arquivo" onClick={()=>{setFile(null);if(inputRef.current)inputRef.current.value=''}}><X size={15}/></M.IconButton>
    </div>}
  </div>
}
export function SearchField() {
  const [term,setTerm]=useState('')
  const inputRef=useRef(null)
  return <div className="mm-search-field">
    <label htmlFor="ds-search-project">Buscar projeto</label>
    <div className="mm-search-box">
      <Search size={16} className="mm-search-icon" aria-hidden="true"/>
      <input id="ds-search-project" ref={inputRef} type="search" placeholder="Nome do cliente ou disciplina" value={term} onChange={e=>setTerm(e.target.value)}/>
      {term && <button type="button" className="mm-search-clear" aria-label="Limpar busca" onClick={()=>{setTerm('');inputRef.current?.focus()}}><X size={14}/></button>}
    </div>
  </div>
}
export function Breadcrumbs() {
  const fullPath=['Início','Projetos','Sicredi','Pesquisa']
  const [depth,setDepth]=useState(fullPath.length-1)
  const visible=fullPath.slice(0,depth+1)
  return <div className="mm-breadcrumbs-demo">
    <nav className="mm-breadcrumbs" aria-label="Trilha de navegação">
      <ol>
        {visible.map((label,i)=>{
          const isCurrent=i===visible.length-1
          return <li key={label}>
            {i>0 && <ChevronRight size={14} className="mm-crumb-sep" aria-hidden="true"/>}
            {isCurrent
              ? <span className="mm-crumb-current" aria-current="page">{label}</span>
              : <button type="button" className="mm-crumb-link" onClick={()=>setDepth(i)}>{label}</button>}
          </li>
        })}
      </ol>
    </nav>
    {depth < fullPath.length-1 && (
      <div className="mm-breadcrumbs-next">
        <small>Navegar para:</small>
        <button type="button" className="mm-crumb-forward" onClick={()=>setDepth(depth+1)}>
          {fullPath[depth+1]}
          <ChevronRight size={13}/>
        </button>
      </div>
    )}
  </div>
}
export function Accordion() {
  return <details className="mm-disclosure"><summary>Como a pesquisa orientou o projeto?</summary><p>As entrevistas ajudaram o time a escolher os canais, organizar a sequência das informações e definir a linguagem de cada página.</p></details>
}
export function Modal() {
  return <O.Overlay trigger="Ver ficha técnica" title="Ficha técnica · Sicredi"><M.SpecBar items={[['Meu papel','Product Designer'],['Período','2025 · março a maio'],['Plataforma','Web / Mobile'],['Escopo','Research, síntese, jornada e UI']]}/></O.Overlay>
}
export function Tooltip() {
  return <div className="mm-row">Período de análise <O.Tooltip label="Sobre o período">Junho a dezembro de 2025.</O.Tooltip></div>
}
export function Toast() {
  return <O.Toast trigger="Testar notificação" message="Prévia atualizada."/>
}
export function Alert() {
  return <div className="mm-alert" role="note"><strong>Confira o endereço de e-mail.</strong><p>Inclua o domínio depois de @ para continuar.</p></div>
}
export function EmptyState() {
  const [filtered,setFiltered]=useState(true)
  return <div className="mm-card"><h3>{filtered?'Nenhum projeto encontrado':'Projetos disponíveis'}</h3><p>{filtered?'Tente outra disciplina ou remova os filtros.':'Sicredi · LWSA · LIVO'}</p><M.Button variant="secondary" onClick={()=>setFiltered(!filtered)}>{filtered?'Limpar filtros':'Testar estado vazio'}</M.Button></div>
}
export function BackToTop() {
  const ref=useRef(null)
  return <div className="mm-backtop-demo">
    <div className="mm-reader" ref={ref} tabIndex={0} aria-label="Leitura de exemplo">
      {['Abertura','Pesquisa','Decisão'].map(x=><article key={x}><h3>{x}</h3><p>Role para percorrer os capítulos e clique no botão circular para retornar ao topo.</p></article>)}
    </div>
    <button
      type="button"
      className="mm-back-top-btn"
      aria-label="Voltar ao topo"
      title="Voltar ao topo"
      onClick={()=>ref.current?.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
    >
      <ArrowUp size={18}/>
    </button>
  </div>
}


export function WordEntrance() {
  const [run,setRun]=useState(0)
  return <div className="demo-stack"><WordPullUp key={run} as="h3" className="mm-motion-title" words="A escuta veio antes da interface."/><div><M.Button size="sm" variant="secondary" onClick={()=>setRun(run+1)}>Repetir entrada</M.Button></div></div>
}

export function RevealOnScroll() {
  const [run,setRun]=useState(0)
  const reduced=useReducedMotion()
  return <div className="demo-stack"><MotionPreference.Provider value={!!reduced}><Reveal key={run}><M.Card eyebrow="Pesquisa" title="Atenção ao contexto">O bloco entra quando alcança a área visível.</M.Card></Reveal></MotionPreference.Provider><div><M.Button size="sm" variant="secondary" onClick={()=>setRun(run+1)}>Repetir entrada</M.Button></div></div>
}

export function TextHover() {
  const reduced=useReducedMotion()
  return <div><BubbleText text="Design com intenção." paused={!!reduced} as="h3" className="mm-motion-title"/><p>Passe o mouse sobre as letras.</p></div>
}
