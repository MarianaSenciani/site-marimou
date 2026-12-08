import React, { useState } from 'react'
import { portfolioIcons } from './portfolio-icons'
import index from './assets/icon-index.json'
import single from './assets/icons-single.svg?url'
import duo from './assets/icons-duo.svg?url'

export function Icon({name, variant='single', size='md', label}) {
  const SiteIcon=portfolioIcons[name]
  if(SiteIcon)return <SiteIcon size={'var(--mm-icon-'+size+')'} role={label?'img':undefined} aria-label={label} aria-hidden={!label}/>
  return <svg role={label?'img':undefined} aria-label={label} aria-hidden={label?undefined:true} width={'var(--mm-icon-'+size+')'} height={'var(--mm-icon-'+size+')'} viewBox="0 0 24 24"><use href={(variant==='duo'?duo:single)+'#'+name}/></svg>
}
export function IconGallery({onNotice}) {
  const [term,setTerm]=useState(''),[group,setGroup]=useState(''),[variant,setVariant]=useState('single'),[size,setSize]=useState('md'),[page,setPage]=useState(0)
  const library=[...index,...Object.keys(portfolioIcons).map(name=>[name,'Portfólio Mari Mou',0])]
  const items=library.filter(([name,category,hasDuo])=>(!group||group===category) && (variant==='single'||hasDuo) && (name+' '+category).toLowerCase().includes(term.trim().toLowerCase()))
  const pages=Math.ceil(items.length/60)
  const change=setter=>e=>{setter(e.target.value);setPage(0)}
  async function copy(name){try{await navigator.clipboard.writeText('<Icon name="'+name+'" variant="'+variant+'" size="'+size+'" />');onNotice('Código de '+name+' copiado.')}catch{onNotice('A cópia foi bloqueada pelo navegador.')}}
  return <section><h2>Galeria de ícones</h2><p className="explain">O acervo reúne os 1.176 registros do Nutbook e os ícones usados pelo portfólio. Busque pelo nome original ou filtre por categoria. Selecione um ícone para copiar o JSX.</p><div className="mm-toolbar"><label>Buscar<input type="search" value={term} onChange={change(setTerm)} placeholder="arrow, mail, search…"/></label><label>Categoria<select aria-label="Categoria" value={group} onChange={change(setGroup)}><option value="">Todas as categorias</option>{[...new Set(library.map(i=>i[1]))].map(g=><option key={g}>{g}</option>)}</select></label><label>Variante<select aria-label="Variante" value={variant} onChange={change(setVariant)}><option value="single">Single</option><option value="duo">Duo</option></select></label><label>Tamanho<select aria-label="Tamanho" value={size} onChange={change(setSize)}>{['xs','sm','md','lg','xl'].map(s=><option key={s}>{s}</option>)}</select></label></div><p className="explain" role="status">{items.length} entradas · {items.length?'página '+(page+1)+' de '+pages:'nenhum resultado'}</p><div className="mm-icon-library">{items.slice(page*60,page*60+60).map(([name,category])=><button key={category+name} title={category+' · Copiar '+name} onClick={()=>copy(name)}><Icon name={name} variant={variant} size={size}/><code>{name}</code></button>)}</div>{pages>1 && <div className="mm-paging"><button className="mm-button secondary sm" disabled={!page} onClick={()=>setPage(page-1)}>Anterior</button><button className="mm-button secondary sm" disabled={page+1>=pages} onClick={()=>setPage(page+1)}>Próxima</button></div>}</section>
}
