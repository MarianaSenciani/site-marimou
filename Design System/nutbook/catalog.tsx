import React, { Component, useEffect, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowLeft, Box, ExternalLink, Moon, Search, Sun } from 'lucide-react'
import '@smartleader/ui/styles.css'
import '@smartleader/ui-tokens/tokens.css'
import '@smartleader/ui-tokens/typography.css'
import '@smartleader/ui-tokens/legacy-tokens.css'
import { SHOWCASE_MANIFEST } from './manifest'
import type { ComponentEntry, ExampleEntry } from './manifest/types'
import { installFrameFocusGuard } from './frameFocusGuard'
import './mari-tokens.css'
import './mari-theme.css'

const { components, groups } = SHOWCASE_MANIFEST
const labels: Record<string,string> = {foundations:'Fundamentos',layout:'Layout',navigation:'Navegação',actions:'Ações e formulários','data-display':'Dados',cards:'Cards',feedback:'Feedback',overlays:'Sobreposições',charts:'Gráficos',content:'Conteúdo',specials:'Especiais',universidade:'Universidade'}
const normalized=(value:string)=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
const idOf=(item:ComponentEntry)=>item.groupId+'/'+item.id
const urlFor=(item:ComponentEntry,example?:ExampleEntry)=>'#/'+idOf(item)+(example?'/'+example.id:'')
const themeKey='mm-catalog-theme'
const embedded=new URLSearchParams(location.search).has('embed')
function savedTheme(){return localStorage.getItem(themeKey)==='light'?'light':'dark'}
function readRoute(){return location.hash.replace(/^#\/?/,'').split('/').filter(Boolean)}
function syncTheme(){const value=savedTheme();document.documentElement.dataset.theme=value;document.documentElement.dataset.showcaseTheme=value;return value}

class PreviewBoundary extends Component<{children:ReactNode},{failed:boolean}>{
  state={failed:false}
  static getDerivedStateFromError(){return {failed:true}}
  render(){return this.state.failed?<p role="alert">A prévia encontrou um erro. Selecione outro exemplo ou reabra esta ficha.</p>:this.props.children}
}
function DemoContent({example}:{example:ExampleEntry}){
  const content=example.render()
  return example.providers?example.providers(content):content
}
function Preview({item,example,inFrame=false}:{item:ComponentEntry,example:ExampleEntry,inFrame?:boolean}){
  if(!inFrame && example.fullBleed) return <iframe className="mm-nut-frame" title={item.name+' · '+example.title} src={'#/preview/'+idOf(item)+'/'+example.id}/>
  const view=<><div className="mm-nut-controls">{example.controls?.()}</div><div className={'mm-nut-canvas canvas-'+(example.canvasBackground??'primary')}><DemoContent example={example}/></div></>
  const content=example.wrapper?example.wrapper(view):view
  return <div className={inFrame?'mm-nut-preview-page':'mm-nut-preview'}>{content}</div>
}
function CopyCode({code}:{code:string}){
  const [status,setStatus]=useState('')
  return <button className="nut-control" onClick={async()=>{try{await navigator.clipboard.writeText(code);setStatus('Copiado.')}catch{setStatus('Selecione o texto para copiar.')}}}>Copiar código <span role="status">{status}</span></button>
}
function Detail({item,example}:{item:ComponentEntry,example?:ExampleEntry}){
  return <article className="nut-article"><header><p>{labels[item.groupId]}</p><h1>{item.name}</h1><p>{item.summary}</p></header>
    {example&&<><nav aria-label="Exemplos" className="nut-examples">{item.examples.map(ex=><a key={ex.id} href={urlFor(item,ex)} aria-current={ex.id===example.id?'page':undefined}>{ex.title}</a>)}</nav>
      <h2>{example.title}</h2>{example.description&&<p className="nut-notes">{example.description}</p>}
      <div className="nut-specimen" data-showcase-root><PreviewBoundary key={example.id}><Preview item={item} example={example}/></PreviewBoundary></div>
      <a className="nut-link" href={'#/preview/'+idOf(item)+'/'+example.id} target="_blank" rel="noreferrer">Abrir prévia em outra aba <ExternalLink size={14}/></a>
      {example.code&&<details className="nut-details"><summary>Código do exemplo</summary><CopyCode code={example.code}/><pre><code>{example.code}</code></pre></details>}</>}
    {item.props.length>0&&<details className="nut-details"><summary>Propriedades ({item.props.length})</summary><div className="nut-table"><table><thead><tr><th>Nome</th><th>Tipo</th><th>Padrão</th><th>Descrição</th></tr></thead><tbody>{item.props.map(prop=><tr key={prop.name}><td>{prop.name}{prop.required?' *':''}</td><td><code>{prop.type}</code></td><td>{prop.defaultValue??'—'}</td><td>{prop.description}</td></tr>)}</tbody></table></div></details>}
  </article>
}
function Catalog(){
  const [route,setRoute]=useState(readRoute)
  const [theme,setTheme]=useState(syncTheme)
  const [query,setQuery]=useState('')
  useEffect(()=>{
    const changed=()=>setRoute(readRoute())
    const storage=(e:StorageEvent)=>{if(e.key===themeKey)setTheme(syncTheme())}
    window.addEventListener('hashchange',changed);window.addEventListener('storage',storage)
    return ()=>{window.removeEventListener('hashchange',changed);window.removeEventListener('storage',storage)}
  },[])
  const frame=route[0]==='preview'
  const [group,component,name]=frame?route.slice(1):route
  const match=components.find(item=>item.groupId===group&&item.id===component)
  const example=match?.examples.find(ex=>ex.id===name)??match?.examples[0]
  useEffect(()=>{if(frame)installFrameFocusGuard(window)},[frame])
  useEffect(()=>{window.scrollTo(0,0)},[group,component])
  if(frame)return match&&example?<PreviewBoundary key={idOf(match)+'/'+example.id}><Preview item={match} example={example} inFrame/></PreviewBoundary>:<p role="alert">Prévia indisponível.</p>
  const visible=components.filter(item=>(!group || item.groupId===group)&&normalized(item.name+' '+item.summary).includes(normalized(query.trim())))
  function toggle(){localStorage.setItem(themeKey,theme==='light'?'dark':'light');setTheme(syncTheme())}
  return <>{!embedded&&<header className="nut-top"><a className="nut-home" href="../index.html"><ArrowLeft size={17}/> Design System Mari Mou</a><button type="button" className="nut-control" onClick={toggle} aria-label={theme==='light'?'Ativar tema escuro':'Ativar tema claro'}>{theme==='light'?<Moon size={17}/>:<Sun size={17}/>}</button></header>}
    <main className={embedded?'nut-layout nut-embedded':'nut-layout'}><aside className="nut-index" aria-label="Índice de componentes"><a className="nut-signature" href="#/" onClick={()=>setQuery('')}><Box size={18}/> Componentes Nutbook</a>
      <label className="nut-search"><Search size={16}/><input type="search" placeholder="Buscar componente" aria-label="Buscar componente" value={query} onChange={e=>setQuery(e.target.value)}/></label>
      <select aria-label="Categoria" value={group??''} onChange={e=>{setQuery('');location.hash='/'+e.target.value}}><option value="">Todas as categorias</option>{groups.map(g=><option key={g.id} value={g.id}>{labels[g.id]}</option>)}</select>
      <nav aria-label="Componentes">{visible.map(item=><a key={idOf(item)} href={urlFor(item)} aria-current={match===item?'page':undefined}>{item.name}</a>)}</nav></aside>
    {match?<Detail key={idOf(match)} item={match} example={example}/>:<div className="nut-article"><header><h1>{group?labels[group]:'Componentes Nutbook'}</h1><p>{visible.length} de {components.length} componentes · escolha um item para explorar as variantes.</p></header><div className="nut-grid">{visible.map(item=><a key={idOf(item)} href={urlFor(item)}><span>{labels[item.groupId]}</span><h2>{item.name}</h2><p>{item.examples.length} exemplos</p></a>)}</div></div>}</main></>
}

createRoot(document.getElementById('root')!).render(<Catalog/>)
