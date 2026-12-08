import { PublicExample } from './PublicExamples'
import React, { useEffect, useRef, useState } from 'react'
import * as M from './components'
import * as P from './portfolio-patterns'
import * as O from './overlays'
import { ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Search, X } from 'lucide-react'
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
export function ChapterNav() {
  const ref=useRef(null),[index,setIndex]=useState(0)
  const chapters=['Contexto','Pesquisa','Resultados']
  return <div><nav className="mm-row" aria-label="Índice de capítulos">{chapters.map((c,i)=><M.FilterPill selected={i===index} key={c} onClick={()=>ref.current.scrollTo({top:ref.current.children[i].offsetTop-ref.current.children[0].offsetTop})}>{c}</M.FilterPill>)}</nav><div ref={ref} className="mm-reader" onScroll={e=>setIndex(Math.round(e.currentTarget.scrollTop/e.currentTarget.clientHeight))}>{chapters.map((c,i)=><article key={c}><small>Capítulo {i+1}</small><h3>{c}</h3><p>{['Entender as dúvidas sobre serviços financeiros.','Ouvir os gerentes e clientes de cada região.','Observar as sessões nos canais lançados.'][i]}</p></article>)}</div></div>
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
  return <div className="demo-stack"><P.SectionHeading eyebrow="Reflexão" title="O que levo deste projeto" subtitle="A escuta orientou tanto a escolha dos canais quanto a ordem do conteúdo."/><div><a className="mm-button primary" href={portfolio+'/projetos'}>Explorar projetos <ArrowRight size={16}/></a></div></div>
}
export function ContactCTA() {
  return <div className="demo-stack"><P.SectionHeading eyebrow="Contato" title="Tem um projeto para tirar do papel?" subtitle="Podemos começar por uma conversa sobre o que já existe e qual é o próximo passo."/><div><a className="mm-button primary" href="https://w.app/marimou">Conte-me sobre seu projeto <ArrowUpRight size={16}/></a></div></div>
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
  const [file,setFile]=useState(null),[url,setUrl]=useState('')
  useEffect(()=>{if(!file?.type.startsWith('image/')){setUrl('');return}const next=URL.createObjectURL(file);setUrl(next);return()=>URL.revokeObjectURL(next)},[file])
  return <div className="demo-stack"><M.Input type="file" accept="image/*" label="Capa do projeto" hint="Prévia local da imagem selecionada." error={file&&!file.type.startsWith('image/')?'Escolha uma imagem.':undefined} onChange={e=>setFile(e.target.files[0])}/>{url&&<img className="mm-media-large" alt="Prévia da capa escolhida" src={url}/>}</div>
}
export function SearchField() {
  const [term,setTerm]=useState('')
  const matches=projects.filter(p=>p.client.toLowerCase().includes(term.toLowerCase()))
  return <div><div className="mm-row"><Search size={18}/><M.Input type="search" label="Buscar projeto" placeholder="Nome do cliente" value={term} onChange={e=>setTerm(e.target.value)}/><M.IconButton label="Limpar busca" onClick={()=>setTerm('')}><X size={16}/></M.IconButton></div><p className="mm-panel" role="status">{matches.map(p=>p.client).join(' · ')||'Nenhum projeto encontrado.'}</p></div>
}
export function Breadcrumbs() {
  return <nav className="mm-row" aria-label="Trilha de navegação"><a href="#/">Início</a> / <a href="#/navegacao">Navegação</a> / <span aria-current="page">Trilha de navegação</span></nav>
}
export function Accordion() {
  return <details className="mm-disclosure"><summary>Como a pesquisa orientou o projeto?</summary><p>As entrevistas ajudaram o time a escolher os canais, organizar a sequência das informações e definir a linguagem de cada página.</p></details>
}
export function Modal() {
  return <O.Overlay trigger="Ver ficha técnica" title="Ficha técnica · Sicredi"><M.SpecBar items={[['Plataforma','Web'],['Ano','2025'],['Atuação','Pesquisa e design']]}/></O.Overlay>
}
export function Sheet() {
  return <O.Overlay trigger="Abrir índice lateral" title="Índice de componentes" sheet><nav className="demo-stack">{[['Card de projeto','CaseCard'],['Polaroid','Polaroid'],['Métricas','AnimatedMetric']].map(([name,id])=><a key={id} href={'#/'+id}>{name}</a>)}</nav></O.Overlay>
}
export function Popover() {
  return <O.Popover label="Explorar o case"><a href="#/CaseOpening">Abertura do case</a><a href="#/PrototypeGallery">Galeria de protótipos</a></O.Popover>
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
  return <div className="demo-stack"><div className="mm-reader" ref={ref} tabIndex={0} aria-label="Leitura de exemplo">{['Abertura','Pesquisa','Decisão'].map(x=><article key={x}><h3>{x}</h3><p>Role para percorrer os capítulos.</p></article>)}</div><div><M.Button onClick={()=>ref.current.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}><ArrowUp size={16}/>Voltar ao topo</M.Button></div></div>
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
