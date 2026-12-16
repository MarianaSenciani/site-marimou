import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowLeft, ArrowUpRight, Code2, Eye, Layers, Moon, Search, Sun } from 'lucide-react'
import { Button, IconButton, Select, Wordmark } from './components'
import { BADGE_FILTER_OPTIONS } from './BadgeShowcase'
import { components, foundations, groupName, groups, normalize } from './catalog'
import { Guide, GroupHeading, scrollToCategory } from './Guide'
import { CopyButton } from './Foundations'
import { componentTokens } from './component-tokens'
import { PublicExampleStyles } from './PublicExamples'
import { Home } from './Home'
import * as examples from './examples'
import source from './examples.jsx?raw'
import extension from './new-examples.jsx?raw'
import * as extra from './new-examples'
import './tokens.css'
import './shadcn.css'
import './components.css'
import './library.css'
import './icon-animations.css'
import './site.css'
import './guide.css'

function readRoute() {
  const route=location.hash.replace(/^#\/?/,'').split('/').filter(Boolean)
  if(route[0]==='shadcn'){
    history.replaceState(history.state,'','#/nutbook')
    return ['nutbook']
  }
  return route
}
function lookup(item) { return components.find(c => c[0] === item) }
function exampleCode(id) {
  const file = extra[id] ? extension : source
  const block = file.split('export function ').slice(1).find(s => s.startsWith(id+'(')).trim()
  const imports = file.split('export function ')[0].trim().split('\n').filter(line => {
    if (line.includes('React,')) return true
    if (line.startsWith('import *')) return true
    const names = line.match(/import (.*?) from/)[1].replace(/[{}]/g,'').split(',').map(n => n.trim())
    return names.some(name => new RegExp('\\b'+name+'\\b').test(block))
  })
  return imports.join('\n')+'\n\nexport function '+block
}
const notes = {
  Button:'Use uma ação primária por grupo. O estado de carregamento bloqueia cliques repetidos.',
  IconButton:'Use quando o ícone tem significado conhecido. O nome acessível acompanha a ação disponível.',
  Input:'Mantenha o rótulo visível enquanto a pessoa digita. A mensagem identifica o erro em texto e fica associada ao campo.',
  Textarea:'Mostre o limite junto ao campo e preserve as quebras de linha.',
  Select:'Prefira o seletor nativo quando a pessoa precisa escolher uma entre várias opções.',
  Checkbox:'Cada caixa representa uma escolha independente. Agrupe opções relacionadas sob uma legenda.',
  Radio:'Um único nome de grupo garante a exclusividade e a navegação pelas setas.',
  Switch:'O rótulo descreve a preferência. A mudança tem efeito imediato.',
  FilterPill:'O preenchimento em lima indica a seleção. Use filtros quando os resultados compartilham a mesma estrutura.',
  Tabs:'O seletor de capítulos segue o padrão aprovado para o case Sicredi. Use as setas, Home e End para navegar pelo teclado.',
  Stepper:'Reserve os círculos numerados para etapas ordenadas. Nomeie cada passo para tecnologias assistivas.',
  Badge:'Variações inspiradas no Nutbook adaptadas à paleta Mari Mou (pill color, pill outline, badge color, badge modern, dot, ícones, bandeira, avatar e removível). Use o filtro Estilo no cabeçalho da prévia para navegar.',
  Card:'Concentre cada card em uma ideia. O rótulo contextualiza o título e o parágrafo registra a decisão.',
  CaseCard:'Compare a versão completa (Sicredi, com foto de capa, mockups inclinados, vídeo mobile e animação sequencial) com o empty stage em wireframe. Use as diretrizes para preencher novos projetos mantendo a mesma grade e hierarquia.',
  Avatar:'Use a fotografia com nome acessível. Na ausência de imagem, mostre as iniciais.',
  SpecBar:'Reprodução exata da ficha técnica dos cases (CaseLayout.tsx · .case-opening-facts): papel, período, plataforma e escopo sobre superfície translúcida arredondada.',
  SiteHeader:'Cabeçalho do portfólio conforme o Figma (SiteHeader 16:126), com o mesmo código do site (HeaderMenu.tsx + site-header.css). Desktop Top: 78 px, fundo da página e linha inferior. Desktop Floating: pílula de 70 px com superfície, borda e sombra média. Wordmark mari mou ✳ (Alexandria 26/28), navegação Inter 14 Medium com gap 28, Botão Primário Small de currículo com ícone à esquerda, chip de idioma BR · PT e dois IconButtons de 32 px (tema e animações).',
  SiteHeaderMobile:'Cabeçalho mobile conforme o Figma. Mobile Bar: pílula de 58 px com wordmark e chip Menu. Mobile Menu Open: card de 20 px de raio com padding 20 e gap 18, links Alexandria 18/24 com seta, Botão Primário Medium de currículo em largura total e linha de status (idioma · tema · animações) com IconButton de pausa.',
  SiteFooter:'O bloco lima encerra a leitura e destaca o próximo contato.',
  AskMari:'Na aba Prévia, experimente o componente funcional completo (repouso -> hover expandido -> clique para abrir o diálogo com StreamingText). Consulte a aba Estados para ver os três estados documentados lado a lado. Restrito ao website.',
  Recommendation:'Atribua cada fala à pessoa e mantenha os controles de troca ao alcance do teclado.',
  BrowserFrame:'Use sempre a moldura escura no desktop, inclusive no tema claro.',
  PhoneFrame:'Use capturas verticais. A moldura mantém a proporção e a barra de status do dispositivo.',
  FileUpload:'Permite arrastar e soltar ou selecionar arquivos locais com prévia imediata e opção de remoção.',
  SearchField:'Campo único com lupa integrada à esquerda e botão de limpeza interno quando houver texto digitado.',
  Breadcrumbs:'A página atual recebe o verde da marca (--mm-accent-text) e os níveis anteriores permanecem clicáveis para navegação.',
  BackToTop:'Botão circular flutuante fiel ao atalho presente na Home em produção.',
  Polaroid:'Documenta os dois formatos usados no portfólio: o Polaroid detalhado da Hero do Sobre Mim (mais alto, com título, período e resumo) e o Polaroid compacto da trajetória.',
  PointerGlow:'Reproduz o efeito de dupla camada do site: brilho suave de 360 px somado à máscara radial que ilumina as linhas da malha quadriculada ao redor do cursor.',
}
function Detail({ item, onNotice }) {
  const [id,title,,description] = item
  const [view,setView] = useState('preview')
  const [compact,setCompact] = useState(false)
  const [badgeFilter,setBadgeFilter] = useState('all')
  const Demo = extra[id] || examples[id]
  const isCode = view === 'code'
  const hasStatesTab = id === 'AskMari'
  return <><header className="entry-heading"><small>{id}</small><h2>{title}</h2><p>{description}</p></header>
    <section className="specimen"><header><div className="segmented">
      <Button variant="ghost" size="sm" aria-pressed={view==='preview'} onClick={()=>setView('preview')}><Eye size={15}/>Prévia</Button>
      {hasStatesTab && <Button variant="ghost" size="sm" aria-pressed={view==='states'} onClick={()=>setView('states')}><Layers size={15}/>Estados</Button>}
      <Button variant="ghost" size="sm" aria-pressed={isCode} onClick={()=>setView('code')}><Code2 size={15}/>Código</Button>
    </div>{isCode ? <CopyButton text={exampleCode(id)} label="Copiar exemplo JSX" onNotice={onNotice}/> : <div className="specimen-tools">
      {id==='Badge' && <Select className="size-select specimen-size specimen-filter" label="Estilo" aria-label="Filtrar variações de badge" value={badgeFilter} onValueChange={setBadgeFilter} options={BADGE_FILTER_OPTIONS}/>}
      <Select className="size-select specimen-size" label="Largura" aria-label="Largura da prévia" value={compact?'compact':'auto'} onValueChange={value=>setCompact(value==='compact')} options={[{value:'auto',label:'Flexível'},{value:'compact',label:'Mobile'}]}/>
    </div>}</header>
    {isCode ? <pre tabIndex={0}><code>{exampleCode(id)}</code></pre> : <div className="demo-ground"><div className={'demo '+(compact?'compact':'')}><Demo filter={id==='Badge'?badgeFilter:undefined} mode={hasStatesTab?view:undefined}/></div></div>}</section>
    <h3 className="guide-usage">Como usar</h3><p className="explain">{notes[id] || description}</p>{item[4] && <p className="source-note">Origem · {item[4]}</p>}<details className="mm-disclosure mm-spec-tokens"><summary>Tokens de referência</summary><div className="token-table">{componentTokens(id).map(name=><div className="token-row" key={name}><code>--mm-{name}</code><span>{getComputedStyle(document.documentElement).getPropertyValue('--mm-'+name).trim()}</span><CopyButton text={'var(--mm-'+name+')'} label={'Copiar '+name} onNotice={onNotice}/></div>)}</div><a href="#/fundamentos/escalas">Consultar todas as escalas</a></details></>
}
function App() {
  const [route,setRoute] = useState(readRoute)
  const [theme,setTheme] = useState(document.documentElement.dataset.theme)
  const [query,setQuery] = useState('')
  const [notice,setNotice] = useState('')
  const [nutbookAvailable,setNutbookAvailable] = useState(null)
  const [scrollGroup,setScrollGroup] = useState('')
  const [scrollTick,setScrollTick] = useState(0)
  const noticeTimer = useRef(null)
  const main = useRef(null)
  const categories = useRef(null)
  const [id='inicio',section] = route
  const item=lookup(id)
  const current=item?.[2] || id
  const group=groups.find(g=>g[0]===current)
  const inGuide = Boolean(group && id !== 'inicio' && id !== 'nutbook')
  const highlightedGroup = inGuide ? (scrollGroup || current) : current
  useEffect(()=>{
    if(import.meta.env.MODE==='vercel')return
    const controller=new AbortController()
    fetch('./nutbook/available.json',{signal:controller.signal})
      .then(response=>response.headers.get('content-type')?.includes('application/json') ? response.json() : null)
      .then(value=>setNutbookAvailable(value?.catalog==='nutbook'))
      .catch(error=>{if(error.name!=='AbortError')setNutbookAvailable(false)})
    return ()=>controller.abort()
  },[])
  useEffect(()=>{
    const nav=categories.current
    const active=nav?.querySelector('[aria-current="page"]')
    if(!active || nav.scrollWidth<=nav.clientWidth)return
    const start=nav.getBoundingClientRect().left
    const item=active.getBoundingClientRect()
    if(item.left<start || item.right>start+nav.clientWidth) {
      nav.scrollLeft+=item.left-start-(nav.clientWidth-item.width)/2
    }
  },[highlightedGroup])
  useEffect(()=>{
    function changed() {
      const next=readRoute()
      setQuery('')
      setRoute(next)
      setScrollTick(t=>t+1)
      if(next[0]==='inicio' || next[0]==='nutbook'){
        setScrollGroup('')
        window.scrollTo(0,0)
        main.current?.focus({preventScroll:true})
      }
    }
    window.addEventListener('hashchange',changed)
    return ()=>window.removeEventListener('hashchange',changed)
  },[])
  useEffect(()=>{document.title=(item?.[1] || groupName(highlightedGroup) || group?.[1] || 'Página')+' · Design System Mari Mou'},[id,item,group,highlightedGroup])
  function notify(message) {setNotice(message);clearTimeout(noticeTimer.current);noticeTimer.current=setTimeout(()=>setNotice(''),2800)}
  function toggleTheme() {const next=theme==='dark'?'light':'dark';document.documentElement.dataset.theme=next;setTheme(next);try{localStorage.setItem('mm-catalog-theme',next)}catch{}}
  function selectCategory(key, event) {
    if (key === 'inicio' || key === 'nutbook') {
      setQuery('')
      return
    }
    if (inGuide) {
      event?.preventDefault()
      const nextHash = '#/' + key
      if (location.hash !== nextHash) history.replaceState(history.state, '', nextHash)
      if (query) setQuery('')
      setScrollGroup(key)
      setRoute([key])
      setScrollTick(t => t + 1)
    } else {
      setQuery('')
      if (!event) location.hash = '#/' + key
    }
  }
  const nutbook=id==='nutbook'
  return <><PublicExampleStyles/><a className="skip" href="#main-content" onClick={e=>{e.preventDefault();main.current.focus()}}>Pular para o conteúdo</a>
    <header className="mast"><div className="wide mast-inner"><a className="signature" href="#/" aria-label="Mari Mou, início"><Wordmark/><span>Design System</span></a>{inGuide && <span className="mast-location">{groupName(highlightedGroup)}</span>}<div className="mast-tools"><span className="version">v1.0.0</span><IconButton className="theme-button" onClick={toggleTheme} label={'Ativar tema '+(theme==='dark'?'claro':'escuro')}>{theme==='dark'?<Sun size={16}/>:<Moon size={16}/>}</IconButton></div></div></header>
    {inGuide && <GroupHeading activeGroup={highlightedGroup} query={query} setQuery={setQuery} onSelectCategory={value=>selectCategory(value)}/>}
    <div className="nav-wrap"><nav ref={categories} className="wide categories" aria-label="Categorias">{groups.filter(([key])=>key!=='nutbook'||import.meta.env.MODE!=='vercel').map(([key,title,Icon])=><a key={key} href={key==='inicio'?'#/':'#/'+key} aria-current={highlightedGroup===key?'page':undefined} onClick={e=>selectCategory(key,e)}><Icon size={18} strokeWidth={1.5}/>{title}</a>)}</nav></div>
    <main id="main-content" ref={main} tabIndex={-1} className={'wide content '+(id==='inicio'?'home':nutbook?'nutbook-page':'inner')}>
      {id==='inicio'?<Home/>:nutbook?(
        nutbookAvailable ? <iframe className="nutbook-catalog" src="./nutbook/index.html?embed" title="Biblioteca Nutbook da Mari Mou"/> :
        <div className="wide inner"><h1>Nutbook</h1><p role="status">{import.meta.env.MODE==='vercel'?'A biblioteca Nutbook está disponível no ambiente local.':nutbookAvailable===null?'Carregando biblioteca…':'Gere a biblioteca local com node nutbook/build.mjs para abrir os componentes.'}</p></div>
      ):group?<Guide group={current} target={item?.[0]||section} scrollTick={scrollTick} query={query} onNotice={notify} Detail={Detail} clear={()=>setQuery('')} onActiveGroupChange={setScrollGroup}/>:<div className="empty"><h1>Página não encontrada</h1><a href="#/todos">Abrir o catálogo</a></div>}
    </main>{!nutbook&&<footer className="wide colophon"><span>Mari Mou <b>✳︎</b> Design System</span><span>v1.0.0</span></footer>}<div className={'toast '+(notice?'shown':'')} role="status">{notice}</div></>
}
createRoot(document.getElementById('root')).render(<App/>)
