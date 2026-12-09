import React, { useEffect, useId, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Download, Menu, Moon, Pause, Play, Search, Sun, Workflow, RefreshCw, X } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from './components/ui/card'
import { Badge, BrowserFrame, Button, PhoneFrame, Wordmark } from './components'
import { portfolio } from './portfolio-data'

export function Polaroid({src, caption, alt = ''}) {
  return <figure className="mm-polaroid"><img src={src} alt={alt}/>{caption && <figcaption>{caption}</figcaption>}</figure>
}
export function ProjectMedia({project}) {
  return <div aria-hidden="true" className={'mm-project-media media-'+project.id}>{project.media.map((src,i) => project.id==='lwsa' ? <Polaroid key={src} src={src}/> : <div className={'device '+(project.id==='sicredi' && i===0?'tablet':'phone')} key={src}><img alt="" loading="lazy" src={src}/></div>)}</div>
}
export function ProjectCard({project,index,showMedia}) {
  const placeholder=project.placeholder
  const Tag=placeholder?'article':'a'
  const cover=<div className="mm-placeholder" aria-hidden="true"/>
  const props=placeholder?{}:{href:project.href || portfolio+'/projetos/'+project.id,'aria-label':'Conhecer o projeto '+project.client}
  return <Card as={Tag} className={'mm-project '+(showMedia?'show-media':'')+(placeholder?' is-template':'')} {...props}>
    {placeholder?<><div className="mm-project-cover">{cover}</div><div className="mm-template-devices" aria-hidden="true"><BrowserFrame label="desktop · projeto">{cover}</BrowserFrame><PhoneFrame>{cover}</PhoneFrame></div></>:<><img className="mm-project-cover" src={project.cover} alt=""/><ProjectMedia project={project}/></>}
    <div className="mm-project-info">
      <CardHeader><small><span>{project.tags?.length ? project.tags.map(tag=><Badge key={tag} variant="outline" size="sm">{tag}</Badge>) : project.category}</span><b>{String(index+1).padStart(2,'0')}</b></small><CardTitle><h3>{project.title}</h3></CardTitle></CardHeader>
      <CardContent><strong>{project.metric}</strong><p>{project.caption}</p></CardContent>
      <CardFooter>Conhecer o projeto <ArrowUpRight size={16}/></CardFooter>
    </div>
  </Card>
}
export function ProcessCard({phase,index}) {
  const [label,title,body,first,a,second,b,tags] = phase
  const Icon=[Search,Workflow,RefreshCw][index]
  return <article className="mm-process"><Icon size={28}/><small>{label}</small><h3>{title}</h3><p>{body}</p><dl><dt>{first}</dt><dd>{a}</dd><dt>{second}</dt><dd>{b}</dd></dl><div className="mm-row">{tags.map(tag=><Badge key={tag}>{tag}</Badge>)}</div></article>
}
export function SectionHeading({eyebrow,title,subtitle}) {
  return <header className="mm-section-title"><small>{eyebrow}</small><h2>{title}</h2><p>{subtitle}</p></header>
}
export function AmbientGrid({interactive=false,children}) {
  const [enabled,setEnabled]=useState(true)
  const glowRef=useRef(null)
  const highlightRef=useRef(null)
  function follow(event) {
    if(!interactive || !enabled || event.pointerType!=='mouse' || !matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)').matches) return
    const rect=event.currentTarget.getBoundingClientRect()
    const x=event.clientX-rect.left
    const y=event.clientY-rect.top
    if(glowRef.current) {
      glowRef.current.style.transform=`translate3d(${x-180}px, ${y-180}px, 0)`
      glowRef.current.style.opacity='1'
    }
    if(highlightRef.current) {
      highlightRef.current.style.setProperty('--cursor-x', `${x}px`)
      highlightRef.current.style.setProperty('--cursor-y', `${y}px`)
      highlightRef.current.style.opacity='1'
    }
  }
  function leave() {
    if(glowRef.current) glowRef.current.style.opacity='0'
    if(highlightRef.current) highlightRef.current.style.opacity='0'
  }
  useEffect(()=>{if(!enabled)leave()},[enabled])
  return <div className="mm-grid-stage mm-site-grid-stage" onPointerMove={follow} onPointerLeave={leave} data-enabled={enabled}>
    {interactive && <><div ref={glowRef} className="mm-site-grid-glow" aria-hidden="true"/><div ref={highlightRef} className="mm-site-grid-highlight" aria-hidden="true"/></>}
    <div className="mm-grid-stage-inner">{children}{interactive && <Button variant="secondary" size="sm" aria-pressed={enabled} onClick={()=>setEnabled(!enabled)}>{enabled?'Pausar efeito':'Ativar efeito'}</Button>}</div>
  </div>
}
export function Metric({value,suffix='',prefix='',label,replay=0}) {
  const ref=useRef(null),[number,setNumber]=useState(value)
  useEffect(()=>{
    const media=matchMedia('(prefers-reduced-motion: reduce)')
    let frame
    const observer=new IntersectionObserver(entries=>{
      if(!entries.some(e=>e.isIntersecting)) return
      observer.disconnect()
      if(media.matches) return
      const start=performance.now()
      const duration=parseFloat(getComputedStyle(ref.current).getPropertyValue("--mm-motion-counter")) || 1450
      const tick=time=>{const t=Math.min(1,(time-start)/duration);setNumber(Math.round(value*(1-(1-t)**3)));if(t<1)frame=requestAnimationFrame(tick)}
      frame=requestAnimationFrame(tick)
    })
    const finish=()=>{if(media.matches){cancelAnimationFrame(frame);setNumber(value)}}
    observer.observe(ref.current);media.addEventListener('change',finish)
    return ()=>{cancelAnimationFrame(frame);observer.disconnect();media.removeEventListener('change',finish)}
  },[replay,value])
  return <div ref={ref} className="mm-metric"><strong aria-label={prefix+value+suffix}><span aria-hidden="true">{prefix}{number.toLocaleString('pt-BR')}{suffix}</span></strong><p>{label}</p></div>
}
export function CasePrinciple({lead,children,emphasis,pill,full=false}) {
  const ref=useRef(null)
  useEffect(()=>{
    if(!full)return
    const scroll=ref.current.closest('dialog')
    function update(){
      const progress=Math.min(1,scroll.scrollTop/Math.max(1,scroll.clientHeight*.18))
      ref.current.style.setProperty('--progress',progress)
    }
    update();scroll.addEventListener('scroll',update,{passive:true})
    return ()=>scroll.removeEventListener('scroll',update)
  },[full])
  return <section ref={ref} className={'mm-principle '+(full?'full':'')}><div><small>●　{lead}</small><h2>{children} <em>{emphasis}</em></h2><span><ArrowRight size={16}/>{pill}</span></div></section>
}
export function PortfolioHeader({ links, home=portfolio }) {
  const [lang,setLang]=useState('pt'),[open,setOpen]=useState(false),[theme,setTheme]=useState(document.documentElement.dataset.theme),[paused,setPaused]=useState(false)
  const id=useId()
  const labels={pt:['Projetos','Sobre mim','Contato','Baixar currículo'],en:['Projects','About me','Contact','Download CV'],es:['Proyectos','Sobre mí','Contacto','Descargar CV']}[lang]
  const navLinks=links || ['/projetos','/sobre','/#contato'].map((route,i)=>[labels[i],portfolio+route])
  return <div data-theme={theme} className="mm-header-sample"><header className="mm-sitehead"><a href={home} aria-label="Mari Mou"><Wordmark/></a><button className="mm-mobile-menu" aria-expanded={open} aria-controls={id} aria-label="Menu de navegação" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button><div id={id} className={'mm-sitehead-content '+(open?'open':'')}><nav>{navLinks.map(([label,href])=><a key={href} href={href}>{label}</a>)}</nav><div className="mm-row"><a className="mm-button primary sm" href={portfolio+'/'+(lang==='en'?'EN':'PT')+'_Mariana-Senciani.pdf'}>{labels[3]} <Download size={14}/></a><select aria-label="Idioma da prévia" value={lang} onChange={e=>setLang(e.target.value)}><option value="pt">PT</option><option value="en">EN</option><option value="es">ES</option></select><button aria-label="Alternar tema da prévia" onClick={()=>setTheme(theme==='dark'?'light':'dark')}>{theme==='dark'?<Sun/>:<Moon/>}</button><button aria-label="Pausar movimento da prévia" aria-pressed={paused} onClick={()=>setPaused(!paused)}>{paused?<Play/>:<Pause/>}</button></div></div></header><span className={'mm-motion-line '+(paused?'paused':'')} aria-hidden="true"/></div>
}
export function PortfolioFooter({href,linkLabel}){
  return <footer className="mm-sitefoot"><div><a href={portfolio} aria-label="Mari Mou"><Wordmark/></a><h3>Vamos conversar?</h3>{href && <a href={href}>{linkLabel} <ArrowUpRight size={16}/></a>}</div><nav aria-label="Explorar"><b>Explorar</b>{[['Home','/'],['Projetos','/projetos'],['Sobre mim','/sobre']].map(([name,path])=><a key={name} href={portfolio+path}>{name}</a>)}</nav><nav aria-label="Contato e redes"><b>Contato e redes</b>{[['LinkedIn','https://www.linkedin.com/in/mariana-senciani/'],['WhatsApp','https://w.app/marimou'],['E-mail','mailto:marianasenciani@gmail.com']].map(([name,url])=><a key={name} href={url}>{name}<ArrowUpRight size={14}/></a>)}</nav><small>© {new Date().getFullYear()} Mariana Senciani</small></footer>
}
