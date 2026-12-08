import React, {useEffect, useLayoutEffect, useMemo, useRef, useState} from 'react'
import { Button, Input, Select } from './components'
import { Search } from 'lucide-react'
import { components, foundations, groups, groupName, normalize } from './catalog'
import { Foundations, TokenDownload } from './Foundations'

const order=['cores','tipografia','espacamento','forma','escalas','movimento','icones','inventario']
const tokens=order.map(id=>{const [name,,desc]=foundations.find(row=>row[1]===id);return [id,name,'fundamentos',desc]})
const items=[...tokens,...groups.slice(3).flatMap(([id])=>components.filter(row=>row[2]===id))]
const descriptions={todos:'Explore os fundamentos e os componentes do portfólio.',fundamentos:'Cores, tipografia e escalas da identidade Mari Mou.',acoes:'Botões, controles e feedback de interação.',formularios:'Campos, seleções e estados de validação.',navegacao:'Padrões para explorar páginas e capítulos.',cards:'Composições para projetos, conteúdo e resultados.',estrutura:'Padrões de página e cenas editoriais.',mockups:'Molduras, protótipos e apresentações de projeto.',motions:'Experimente os movimentos da experiência Mari Mou.'}

export function GroupHeading({group,query,setQuery}){
  return <section className="guide-heading"><div className="wide"><h1>{group==='todos'?'Todos os componentes':groupName(group)}</h1><p>{descriptions[group]}</p>
    <div className="guide-search"><Input className="guide-query" leading={<Search size={18}/>} type="search" value={query} aria-label="Buscar no grupo" placeholder="Buscar componente ou fundamento" onChange={e=>setQuery(e.target.value)}/><Select className="guide-group" aria-label="Grupo do catálogo" value={group} onValueChange={value=>{setQuery('');location.hash='/'+value}} options={groups.slice(1).filter(([id])=>id!=='nutbook').map(([value,label])=>({value,label}))}/></div></div></section>
}
export function Guide({group,target,query,onNotice,Detail,clear}){
  const visible=useMemo(()=>items.filter(([id,title,g,desc])=>(group==='todos'||group===g)&&normalize([id,title,desc,g].join(' ')).includes(normalize(query.trim()))),[group,query])
  const content=useRef(null),menu=useRef(null)
  const [active,setActive]=useState('')
  function jump(id){document.getElementById('guide-'+id)?.scrollIntoView({block:'start'})}
  useLayoutEffect(()=>{if(target)jump(target)},[target,group])
  useEffect(()=>{
    const sections=Array.from(content.current.children)
    let frame=0
    function measure(){
      const offset=parseFloat(getComputedStyle(sections[0]||content.current).scrollMarginTop)||0
      let current=sections[0]
      for(const el of sections){if(el.getBoundingClientRect().top>offset+3)break;current=el}
      setActive(current?.dataset.id||'')
    }
    function update(){cancelAnimationFrame(frame);frame=requestAnimationFrame(measure)}
    const observer=new ResizeObserver(update);observer.observe(content.current)
    measure();window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update)
    return()=>{observer.disconnect();cancelAnimationFrame(frame);window.removeEventListener('scroll',update);window.removeEventListener('resize',update)}
  },[visible])
  useEffect(()=>{const nav=menu.current,el=nav?.querySelector('[aria-current]');if(!el)return
    if(el.offsetTop< nav.scrollTop)nav.scrollTop=el.offsetTop
    else if(el.offsetTop+el.offsetHeight>nav.scrollTop+nav.clientHeight)nav.scrollTop=el.offsetTop+el.offsetHeight-nav.clientHeight
  },[active])
  const href=id=>'#/'+group+'/'+id
  function choose(id){if(location.hash===href(id))jump(id);else location.hash='/'+group+'/'+id}
  return <div className="guide-layout"><aside className="guide-rail"><p>{group==='fundamentos'?'Fundamentos':'Nesta página'}</p><nav ref={menu} aria-label="Índice desta página">{visible.map(([id,title])=><a key={id} href={href(id)} aria-current={id===active?'location':undefined} onClick={e=>{if(location.hash===href(id)){e.preventDefault();jump(id)}}}>{title}</a>)}</nav><Select className="guide-mobile-index" aria-label="Ir para a seção" value={visible.some(([id])=>id===active)?active:visible[0]?.[0] || ''} disabled={!visible.length} placeholder="Ir para a seção" onValueChange={choose} options={visible.map(([value,label])=>({value,label}))}/>{group==='fundamentos'&&<TokenDownload/>}</aside>
    <div ref={content} className="guide-stream">{visible.map(row=><section key={row[0]} id={'guide-'+row[0]} data-id={row[0]} aria-label={row[1]} className="guide-entry">{row[2]==='fundamentos'?<Foundations section={row[0]} onNotice={onNotice}/>:<Detail item={row} onNotice={onNotice}/>}</section>)}</div>
    {!visible.length && <div className="empty"><h2>Nenhum item encontrado</h2><Button variant="secondary" onClick={clear}>Limpar busca</Button></div>}</div>
}
