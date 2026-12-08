import { PublicExample } from './PublicExamples'
import React, { useState } from 'react'
import * as M from './components'
import { ArrowRight, Heart } from 'lucide-react'
import desktop from './assets/web.jpg'
import mobile from './assets/mobile.jpg'
import gustavo from './assets/gustavo.jpg'

export function Button() {
  const [count, setCount] = useState(0)
  return <div className="demo-stack">
    <div className="mm-row">{['primary', 'secondary', 'ghost'].map((variant, i) =>
      <M.Button key={variant} variant={variant} onClick={() => setCount(count + 1)}>{['Primário', 'Secundário', 'Discreto'][i]} <ArrowRight size={15}/></M.Button>)}</div>
    <div className="mm-row">{['sm','md','lg'].map((size,i) => <M.Button size={size} key={size} variant="secondary" onClick={() => setCount(count + 1)}>{['Pequeno','Médio','Grande'][i]}</M.Button>)}</div>
    <div className="mm-row"><M.Button data-state="hover" onClick={() => setCount(count+1)}>Hover</M.Button><M.Button data-state="focus" onClick={() => setCount(count+1)}>Foco</M.Button><M.Button data-state="active" onClick={() => setCount(count+1)}>Pressionado</M.Button><M.Button disabled>Desabilitado</M.Button><M.Button loading>Carregando</M.Button></div>
    <small role="status">Acionamentos no exemplo · {count}</small>
  </div>
}

export function IconButton() {
  const [saved,setSaved] = useState(false)
  return <div className="mm-row"><M.IconButton label={saved ? 'Remover dos favoritos' : 'Favoritar projeto'} aria-pressed={saved} onClick={() => setSaved(!saved)}><Heart size={17} fill={saved ? 'currentColor' : 'none'}/></M.IconButton><span>{saved ? 'Projeto salvo' : 'Favoritar projeto'}</span></div>
}

export function Input() {
  const [email, setEmail] = useState('')
  const [touched, setTouched] = useState(false)
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  return <div className="demo-fields">
    <M.Input label="E-mail" placeholder="voce@exemplo.com" type="email" value={email} onChange={e => setEmail(e.target.value)} onBlur={() => setTouched(true)} hint="Digite um endereço para testar a validação." error={touched && !valid && 'Informe um e-mail válido.'} success={valid && 'Endereço válido.'}/>
    <M.Input label="Compacto · SM" size="sm" placeholder="Busca compacta"/><M.Input label="Amplo · LG" size="lg" placeholder="Contato"/><M.Input label="Somente leitura" value="Mariana Senciani" readOnly/><M.Input label="Preenchido" defaultValue="Mariana Senciani"/>
    <M.Input label="Foco" data-state="focus" placeholder="Campo em foco"/>
    <M.Input label="Com erro" defaultValue="nome@" error="Informe um e-mail completo."/>
    <M.Input label="Desabilitado" placeholder="Indisponível" disabled/>
  </div>
}

export function Textarea() {
  const [message, setMessage] = useState('')
  return <M.Textarea label="Sua mensagem" placeholder="Conte um pouco sobre o projeto" value={message} onChange={e => setMessage(e.target.value)} maxLength={240} hint={message.length + ' / 240 caracteres'}/>
}

export function Select() {
  return <M.Select label="Disciplina" options={['Design de produto','Pesquisa','Direção visual']}/>
}

export function Checkbox() {
  const [selected,setSelected]=useState(['Pesquisa'])
  const options=['Pesquisa','Produto','Marca']
  return <fieldset className="demo-stack"><legend>Áreas de interesse</legend><M.Checkbox label="Selecionar todas" mixed={selected.length>0 && selected.length<3} checked={selected.length===3} onCheckedChange={checked=>setSelected(checked?options:[])}/>{options.map(name=><M.Checkbox key={name} label={name} checked={selected.includes(name)} onCheckedChange={checked=>setSelected(checked?[...selected,name]:selected.filter(n=>n!==name))}/>)}<M.Checkbox label="Arquivado" disabled/><M.Checkbox label="Concluído" checked disabled readOnly/></fieldset>
}

export function Radio() {
  return <fieldset className="demo-stack"><legend>Formato do contato</legend><M.RadioGroup label="Formato do contato" name="canal" options={['E-mail','Chamada de vídeo']} defaultValue="E-mail"/></fieldset>
}

export function Switch() {
  const [enabled,setEnabled] = useState(true)
  return <M.Switch label="Mostrar legendas" checked={enabled} onChange={setEnabled}/>
}

export function FilterPill() {
  const [filter,setFilter] = useState('Todos')
  const projects = [['Sicredi','Pesquisa'],['LIVO','Produto'],['LWSA','Marca']]
  return <div><div className="mm-row">{['Todos','Pesquisa','Produto','Marca'].map(name => <M.FilterPill key={name} selected={filter===name} onClick={() => setFilter(name)}>{name}</M.FilterPill>)}</div><p className="mm-panel" aria-live="polite">{projects.filter(p => filter==='Todos' || p[1]===filter).map(p => p[0]).join(' · ')}</p></div>
}

export function Tabs() {
  return <M.Tabs items={[['Contexto','Aproximar informações de públicos com diferentes hábitos digitais.'],['Pesquisa','Ouvir gerentes, clientes e empreendedores.'],['Arquitetura','Organizar o conteúdo a partir das dúvidas encontradas.']]}/>
}

export function Stepper() {
  return <M.Stepper steps={[['Descoberta','Entender o contexto e ouvir as pessoas.'],['Desenho','Explorar caminhos e construir protótipos.'],['Validação','Testar decisões e ajustar o fluxo.']]}/>
}

export function Badge() {
  return <div className="demo-stack">{['sm','md','lg'].map(size=><div className="mm-row" key={size}><code>{size}</code><M.Badge size={size} variant="solid">Pesquisa</M.Badge><M.Badge size={size} variant="outline">Experiência web</M.Badge><M.Badge size={size}>Produto</M.Badge></div>)}</div>
}

export function Card() {
  return <M.Card eyebrow="Pesquisa" title="A escuta veio antes da interface.">As conversas com gerentes e clientes orientaram os canais, a linguagem e a ordem das informações nas páginas.</M.Card>
}

export function CaseCard() {
  return <div className="mm-template"><M.CaseCard project={{id:'sicredi',client:'Projeto exemplo',placeholder:true,tags:['Research','UX'],title:'Lorem ipsum dolor sit amet.',metric:'+000%',caption:'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'}} showMedia/><ol><li><strong>Tags</strong> · disciplinas selecionadas a partir das opções cadastradas no site.</li><li><strong>Frase</strong> · título editorial com o ponto de vista do projeto.</li><li><strong>Highlight</strong> · resultado, número ou palavra em destaque.</li><li><strong>Resumo</strong> · uma frase que explica o projeto ou contextualiza o resultado.</li></ol></div>
}

export function Avatar() {
  return <div className="mm-row"><M.Avatar name="Gustavo Gall" src={gustavo}/><M.Avatar name="Mariana Senciani"/></div>
}

export function SpecBar() {
  return <M.SpecBar items={[['Papel','Pesquisa e design'],['Plataforma','Web'],['Período','Março a maio de 2025']]}/>
}

export function StepStack() {
  return <M.StepStack items={['Entender a necessidade','Comparar os caminhos','Escolher o canal']} active={1}/>
}

export function SiteHeader() {
  return <M.SiteHeader/>
}

export function SiteFooter() {
  return <M.SiteFooter/>
}

export function AskMari() {
  return <M.AskMari questions={[['Por onde começo?', 'Os cards de projeto apresentam o contexto e o resultado de cada case.'],['Quais são as disciplinas?', 'Pesquisa, design de produto e direção visual.']]}/>
}

export function Recommendation() {
  return <PublicExample kind="recommendations"/>
}

export function BrowserFrame() {
  return <M.BrowserFrame src={desktop} label="Sicredi · landing page PJ"/>
}

export function PhoneFrame() {
  return <M.PhoneFrame src={mobile} label="Sicredi · experiência mobile PJ"/>
}

