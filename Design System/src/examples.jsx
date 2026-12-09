import { PublicExample } from './PublicExamples'
import { CaseCardShowcase } from './CaseCardShowcase'
import { SiteHeaderShowcase, SiteHeaderMobileShowcase } from './SiteHeaderShowcase'
import { AskMariShowcase } from './AskMariShowcase'
import { BadgeShowcase } from './BadgeShowcase'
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
  return <div className="mm-row">{['Todos','Pesquisa','Produto','Marca'].map(name => <M.FilterPill key={name} selected={filter===name} onClick={() => setFilter(name)}>{name}</M.FilterPill>)}</div>
}

export function Tabs() {
  return <M.Tabs items={['Contexto','Pesquisa','Arquitetura']}/>
}

export function Stepper() {
  return <M.Stepper steps={['Descoberta','Desenho','Validação']}/>
}

export function Badge({ filter='all' }) {
  return <BadgeShowcase filter={filter} />
}

export function Card() {
  return <M.Card eyebrow="Pesquisa" title="A escuta veio antes da interface.">As conversas com gerentes e clientes orientaram os canais, a linguagem e a ordem das informações nas páginas.</M.Card>
}

export function CaseCard() {
  return <CaseCardShowcase />
}

export function Avatar() {
  return <div className="mm-row"><M.Avatar name="Gustavo Gall" src={gustavo}/><M.Avatar name="Mariana Senciani"/></div>
}

export function SpecBar() {
  return <PublicExample kind="specbar" />
}

export function SiteHeader() {
  return <SiteHeaderShowcase />
}

export function SiteHeaderMobile() {
  return <SiteHeaderMobileShowcase />
}

export function SiteFooter() {
  return <M.SiteFooter/>
}

export function AskMari({ mode='preview' }) {
  return <AskMariShowcase mode={mode} />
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

