import React, { useId, useRef, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, Menu, MessageCircle, X } from 'lucide-react'
import { Button as UiButton } from './components/ui/button'
import { Input as UiInput } from './components/ui/input'
import { Textarea as UiTextarea } from './components/ui/textarea'
import { Checkbox as UiCheckbox } from './components/ui/checkbox'
import { Select as UiSelect, SelectTrigger, SelectValue, SelectContent, SelectItem } from './components/ui/select'
import { Switch as UiSwitch } from './components/ui/switch'
import { RadioGroup as UiRadioGroup, RadioGroupItem } from './components/ui/radio-group'
import { Tabs as UiTabs, TabsList, TabsTrigger, TabsContent } from './components/ui/tabs'
import { Avatar as UiAvatar, AvatarImage, AvatarFallback } from './components/ui/avatar'
import { Badge as UiBadge } from './components/ui/badge'
import { Card as UiCard, CardHeader, CardTitle, CardContent } from './components/ui/card'
import { ProjectCard } from './portfolio-patterns'
import { AndroidStatus } from '../../src/portfolio/AndroidStatus'

export function Wordmark() {
  return <span className="mm-mark"><b>mari</b>mou<i aria-hidden="true">✳︎</i></span>
}
export function Button({ variant='primary', size='md', loading, disabled, children, href, className='', ...props }) {
  const tone={primary:'default',secondary:'outline',ghost:'ghost'}[variant] || variant
  const classes='mm-button '+variant+' '+size+' '+className
  if(href && !disabled && !loading) return <UiButton asChild className={classes} variant={tone} size={size==='md'?'default':size}><a href={href} {...props}>{children}</a></UiButton>
  return <UiButton type="button" className={classes} variant={tone} size={size==='md'?'default':size} disabled={disabled || loading} aria-busy={loading || undefined} {...props}>{loading && <span className="mm-spinner" />}{children}</UiButton>
}

export function IconButton({ label, children, className='', ...props }) {
  return <UiButton type="button" variant="outline" size="icon" className={'mm-icon '+className} aria-label={label} title={label} {...props}>{children}</UiButton>
}

function Field({ as: Control, label, hint, error, success, children, id, size="md", className="", leading, ...props }) {
  const unique = useId()
  const fieldId = id || unique
  const note = error || success || hint
  return <div className={"mm-field "+className} data-size={size} data-status={error ? 'error' : success ? 'success' : undefined}>
    {label && <label htmlFor={fieldId}>{label}</label>}{leading && <span className="mm-field-leading" aria-hidden="true">{leading}</span>}
    <Control id={fieldId} aria-describedby={note ? fieldId + '-note' : undefined} aria-invalid={error ? true : undefined} {...props}>{children}</Control>
    {note && <small id={fieldId + '-note'}>{success && !error && <Check size={14} />}{note}</small>}
  </div>
}
export function Input(props) { return <Field as={UiInput} {...props}/> }
export function Textarea(props) { return <Field as={UiTextarea} rows={3} {...props}/> }

function SelectControl({ options, value, defaultValue, onValueChange, disabled, required, name, placeholder, ...props }) {
  const choices=options.map(option=>typeof option==='string'?{value:option,label:option}:option)
  return <UiSelect value={value} defaultValue={defaultValue ?? (placeholder ? undefined : choices[0]?.value)} onValueChange={onValueChange} disabled={disabled} required={required} name={name}>
    <SelectTrigger {...props}><SelectValue placeholder={placeholder}/></SelectTrigger>
    <SelectContent position="popper" align="start">{choices.map(option=><SelectItem value={option.value} key={option.value} disabled={option.disabled}>{option.label}</SelectItem>)}</SelectContent>
  </UiSelect>
}
export function Select({className='',...props}) { return <Field as={SelectControl} className={'mm-select '+className} {...props}/> }

export function Checkbox({ label, mixed=false, checked, onCheckedChange, id, ...props }) {
  const local=useId()
  return <div className="mm-choice"><UiCheckbox id={id || local} checked={mixed?'indeterminate':checked} onCheckedChange={onCheckedChange} {...props}/><label htmlFor={id || local}>{label}</label></div>
}
export function RadioGroup({ label, options, ...props }) {
  const local=useId()
  return <UiRadioGroup aria-label={label} {...props}>{options.map((option,i)=><div className="mm-choice" key={option}><RadioGroupItem value={option} id={local+i}/><label htmlFor={local+i}>{option}</label></div>)}</UiRadioGroup>
}
export function Switch({ label, checked, onChange, disabled }) {
  const id=useId()
  return <div className="mm-choice"><UiSwitch id={id} checked={checked} onCheckedChange={onChange} disabled={disabled}/><label htmlFor={id}>{label}</label></div>
}
export function FilterPill({ selected, children, ...props }) {
  return <UiButton type="button" variant="outline" className="mm-filter" aria-pressed={selected} {...props}>{children}</UiButton>
}
export function Tabs({ items, label='Capítulos' }) {
  if (!items.length) return null
  const normalized = items.map(item => typeof item === 'string' ? [item, null] : item)
  return <UiTabs defaultValue={normalized[0][0]} className="mm-tabs">
    <TabsList aria-label={label} className="mm-row">{normalized.map(([title])=><TabsTrigger key={title} value={title} className="mm-filter">{title}</TabsTrigger>)}</TabsList>
    {normalized.filter(([,content])=>Boolean(content)).map(([title,content])=><TabsContent key={title} value={title} className="mm-panel">{content}</TabsContent>)}
  </UiTabs>
}

export function Stepper({ steps }) {
  const [active, setActive] = useState(0)
  const normalized = steps.map(step => typeof step === 'string' ? [step, null] : step)
  const current = normalized[active]
  return <div><div className="mm-row" aria-label="Etapas">{normalized.map(([name], i) => <button type="button" key={name} className="mm-filter numbered" aria-label={name} aria-pressed={active === i} onClick={() => setActive(i)}>{i+1}</button>)}</div>{current?.[1] && <div className="mm-panel" aria-live="polite"><b>{current[0]}</b><p>{current[1]}</p></div>}</div>
}
export function Badge({ children, variant='soft', size='md' }) {
  return <UiBadge data-size={size} variant={variant==='solid'?'default':variant==='outline'?'outline':'secondary'} className={'mm-tag '+variant}>{children}</UiBadge>
}
export function Card({ eyebrow, title, children }) {
  return <UiCard className="mm-card"><CardHeader><small>{eyebrow}</small><CardTitle><h3>{title}</h3></CardTitle></CardHeader><CardContent><p>{children}</p></CardContent></UiCard>
}

export function CaseCard({project, index=0, showMedia=false, ...legacy}) {
  const item=project || {id:'custom',media:[],client:legacy.title,...legacy}
  return <ProjectCard project={item} index={index} showMedia={showMedia}/>
}
export function Avatar({ src, name }) {
  return <UiAvatar className="mm-avatar">{src && <AvatarImage src={src} alt={name}/>}<AvatarFallback aria-label={name}>{name.split(' ').map(w=>w[0]).slice(0,2).join('')}</AvatarFallback></UiAvatar>
}

export function SpecBar({ items }) {
  return <dl className="mm-case-facts">{items.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
}
export { PortfolioHeader as SiteHeader, PortfolioFooter as SiteFooter } from './portfolio-patterns'
export function AskMari({ questions }) {
  const dialog = useRef(null)
  const [answer, setAnswer] = useState('')
  return <><Button onClick={() => dialog.current.showModal()}><MessageCircle size={16}/>Pergunte à Mari</Button><dialog className="mm-dialog" ref={dialog} aria-label="Pergunte à Mari"><header><h3>Pergunte à Mari</h3><IconButton label="Fechar" onClick={() => dialog.current.close()}><X size={17}/></IconButton></header><p>Escolha uma pergunta sobre o portfólio.</p>{questions.map(([q,a]) => <Button key={q} variant="secondary" onClick={() => setAnswer(a)}>{q}</Button>)}<p aria-live="polite">{answer}</p></dialog></>
}
export function Recommendation({ entries }) {
  const [index, setIndex] = useState(0)
  const item = entries[index]
  return <article className="mm-quote"><div aria-live="polite"><blockquote>“{item.quote}”</blockquote><div className="mm-row"><Avatar name={item.name} src={item.avatar}/><span>{item.name}<small>{item.role}</small></span></div></div><footer><IconButton label="Anterior" onClick={() => setIndex((index + entries.length - 1) % entries.length)}><ArrowLeft size={16}/></IconButton><small>{index+1} / {entries.length}</small><IconButton label="Próxima" onClick={() => setIndex((index+1) % entries.length)}><ArrowRight size={16}/></IconButton></footer></article>
}
export function BrowserFrame({ src, label, children }) {
  return <figure className="mm-browser"><figcaption><span className="mm-browser-lights" aria-hidden="true"><i/><i/><i/></span><span aria-hidden="true">‹　›</span><span className="mm-browser-address">{label}</span><span aria-hidden="true">↗　＋</span></figcaption>{children || <img src={src} alt={label}/>}</figure>
}
export function PhoneFrame({ src, label, children }) {
  return <figure className="mm-phone"><AndroidStatus/>{children || <img src={src} alt={label}/>}</figure>
}
