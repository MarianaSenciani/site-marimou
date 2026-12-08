import React, { useState } from 'react'
import { ArrowRight, Download, Copy, Pause, Play } from 'lucide-react'
import { IconButton, Wordmark } from './components'
import { foundations } from './catalog'
import { Inventory } from './Inventory'
import { ICON_COLORS, Icon, IconColorPicker, IconGallery } from './IconGallery'
import { BESPOKE_DESCRIPTIONS } from './portfolio-icons'
import tokenStyles from './tokens.css?raw'

const tokensUrl = 'data:text/css;charset=utf-8,' + encodeURIComponent(tokenStyles)

export const palette = [['lime','Lima'],['ivory','Marfim'],['sage','Sálvia'],['olive','Oliva'],['evergreen','Verde profundo'],['ink','Tinta']]
const token = key => '--mm-' + key
const value = key => getComputedStyle(document.documentElement).getPropertyValue(token(key)).trim()
const semantics = [['page','Fundo da página'],['surface','Fundo de card'],['raised','Superfície elevada'],['text','Texto principal'],['muted','Texto de apoio'],['accent','Preenchimento de ação'],['on-accent','Texto sobre lima'],['accent-text','Ênfase em texto'],['focus','Anel de foco'],['error','Mensagem de erro'],['success','Confirmação']]
const iconExamples = [
  ['Gráfico', 'ProcessChart'],
  ['Calendário', 'Calendar'],
  ['Foguete', 'Rocket'],
  ['Wireframe', 'ProcessWireframe'],
  ['Pesquisa', 'ProcessSearch'],
  ['Sino', 'Bell'],
  ['Wi-Fi', 'Wifi'],
  ['Bateria', 'BatteryFull'],
  ['Confirmação dupla', 'CheckCheck'],
  ['Download', 'Download'],
  ['Mensagem', 'MessageCircle'],
  ['Sol', 'Sun'],
]
export function CopyButton({ text, label = 'Copiar', onNotice }) {
  async function copy() {
    try { await navigator.clipboard.writeText(text); onNotice('Copiado para a área de transferência.') }
    catch { onNotice('A cópia foi bloqueada pelo navegador. Selecione o texto e copie manualmente.') }
  }
  return <IconButton className="copy-btn" label={label} onClick={copy}><Copy size={14}/></IconButton>
}
function TokenRow({ name, description, onNotice, sample }) {
  return <div className="token-row"><div>{sample}<code>{token(name)}</code></div><span>{description}</span><code>{value(name)}</code><CopyButton text={'var(' + token(name) + ')'} label={'Copiar ' + token(name)} onNotice={onNotice}/></div>
}
function Colors({ onNotice }) {
  return <><h2>Paleta da marca</h2><p className="explain">Seis cores observadas nos frames do portfólio e na folha de estilos da experiência pública.</p>
    <div className="color-grid">{palette.map(([key, name]) => <div className="color-item" key={key}><div className="swatch" style={{background:'var('+token(key)+')'}}/><div><b>{name}</b><CopyButton text={value(key).toUpperCase()} label={'Copiar hexadecimal de '+name} onNotice={onNotice}/></div><code>{value(key).toUpperCase()}</code></div>)}</div>
    <h2>Papéis semânticos</h2><p className="explain">Proposta para os componentes. Alterne o tema no cabeçalho para consultar os valores de cada papel.</p>
    <div className="token-table">{semantics.map(([name,description]) => <TokenRow key={name} {...{name,description,onNotice}} sample={<i style={{background:'var('+token(name)+')'}}/>}/>)}</div>
    <p className="note">No tema claro, o lima preenche as ações. O texto de ênfase e o anel de foco usam um oliva mais escuro para preservar a leitura sobre o marfim.</p></>
}
function Typography() {
  const [phrase,setPhrase] = useState('Design com intenção.')
  return <><h2>Famílias tipográficas</h2><p className="explain">Alexandria dá voz aos títulos. Inter sustenta textos de leitura e rótulos da interface.</p>
    <label className="type-input">Texto de teste<input value={phrase} placeholder="Escreva uma frase" onChange={e => setPhrase(e.target.value)} maxLength={100}/></label>
    <div className="type-demo">{[['Alexandria','Display · 700','clamp(36px,5vw,72px)',700],['Alexandria','Título de seção · 500','clamp(27px,3.4vw,42px)',500],['Inter','Corpo · 400','16px',400],['Inter','Rótulo · 600','12px',600]].map(([family,label,size,weight]) => <article key={label}><small>{family} / {label}</small><div style={{fontFamily:family,fontSize:size,fontWeight:weight,letterSpacing:family==='Alexandria'?'-.055em':0}}>{phrase || 'Aa Bb Cc'}</div></article>)}</div>
    <p className="note">O hero de 170/170 px e o título de seção de 42/49,56 px foram medidos no Figma desktop. As escalas fluidas deste catálogo são propostas responsivas.</p></>
}
function Spacing({ onNotice }) {
  return <><h2>Escala de espaçamento</h2><p className="explain">Valores fixos de <code>src/index.css</code>. Cada barra mostra o comprimento real do token.</p><div className="token-table">{['xs','sm','md','lg','xl','2xl','3xl'].map((step,i) => <TokenRow key={step} name={'space-'+step} description={['Microespaço','Ícones','Itens de um grupo','Interior de card','Entre componentes','Blocos de conteúdo','Entre seções'][i]} onNotice={onNotice} sample={<em style={{width:value('space-'+step)}}/>}/>)}</div><p className="note">Na experiência pública, o respiro lateral acompanha a tela com <code>clamp(22px, 5vw, 80px)</code>. Esse espaçamento fluido tem função própria.</p></>
}
function Shapes({ onNotice }) {
  return <><h2>Forma e elevação</h2><p className="explain">O card de 20 px e a pílula de 100 px vêm dos frames desktop. O raio de campo de 9 px aparece no painel do site. O catálogo propõe esses nomes para reuso.</p><div className="shape-grid">{[['radius-field','Campo'],['radius-card','Card'],['radius-pill','Pílula']].map(([name,label]) => <div key={name}><i style={{borderRadius:value(name)}}/><b>{label}</b><code>{value(name)}</code></div>)}</div><div className="token-table">{[['radius-field','Campo'],['radius-card','Card'],['radius-pill','Ação'],['line','Borda de superfície'],['shadow','Elevação de diálogo']].map(([name,description]) => <TokenRow key={name} {...{name,description,onNotice}}/>)}</div></>
}
function Iconography({onNotice}) {
  const [iconColor, setIconColor] = useState('lime')
  const [playing, setPlaying] = useState(false)
  const colorMeta = ICON_COLORS.find(c => c.id === iconColor) || ICON_COLORS[2]
  return <>
    <h2>Assinatura</h2>
    <div className="brand-sample"><Wordmark/></div>
    <p className="explain">Alexandria em dois pesos, com o sinal de oito pontas ao lado do nome.</p>
    <h2>Cores e animação personalizada dos ícones</h2>
    <p className="explain">Cada ícone possui coreografia própria baseada em sua metáfora — gráficos crescem da base, folhas do calendário caem marcando o tempo, o foguete acende a chama separada embaixo da nave — nas 4 cores oficiais: <strong>preto</strong> (<code>#1B1D15</code>), <strong>branco</strong> (<code>#FFFFFF</code>), <strong>verde-lima</strong> (<code>#BDDB42</code>) e <strong>verde escuro</strong> (<code>#485A16</code>).</p>
    <div className="mm-icon-palette-grid">
      {ICON_COLORS.map(item => (
        <button
          key={item.id}
          type="button"
          className={'mm-icon-palette-card mm-icon-trigger ' + (iconColor === item.id ? 'is-selected' : '')}
          aria-pressed={iconColor === item.id}
          onClick={() => setIconColor(item.id)}
        >
          <div className="mm-icon-palette-stage" data-surface={item.surface}>
            <Icon name="ProcessChart" size="xl" color={item.id} animated playing={playing} />
            <Icon name="Calendar" size="lg" color={item.id} animated playing={playing} />
            <Icon name="Rocket" size="lg" color={item.id} animated playing={playing} />
          </div>
          <div className="mm-icon-palette-meta">
            <b><i style={{background:item.hex}} aria-hidden="true"/>{item.label}</b>
            <code>{item.hex} · var({item.token})</code>
          </div>
        </button>
      ))}
    </div>
    <div className="mm-icon-controls-bar">
      <IconColorPicker value={iconColor} onChange={setIconColor} label="Selecionar cor dos ícones de interface" />
      <button type="button" className="mm-button secondary sm mm-icon-play-toggle" aria-pressed={playing} onClick={() => setPlaying(!playing)}>
        {playing ? <Pause size={14}/> : <Play size={14}/>}
        {playing ? 'Pausar loop' : 'Animar todos'}
      </button>
    </div>
    <h2>Coreografias em destaque</h2>
    <p className="explain">Passe o ponteiro sobre qualquer card ou ative <strong>Animar todos</strong> para ver a animação personalizada de cada ícone.</p>
    <div className="icon-grid mm-icon-interface-grid" data-icon-color={iconColor}>
      {iconExamples.map(([label, name]) => (
        <button
          key={name}
          type="button"
          className="mm-icon-sample-btn mm-icon-trigger"
          title={BESPOKE_DESCRIPTIONS[name] + ' · Copiar ' + name}
          onClick={async () => {
            try {
              await navigator.clipboard.writeText('<Icon name="' + name + '" size="lg" color="' + iconColor + '" animated />')
              onNotice('Código de ' + name + ' (' + colorMeta.label + ') copiado.')
            } catch {
              onNotice('A cópia foi bloqueada pelo navegador.')
            }
          }}
        >
          <span className="mm-icon-well" data-surface={colorMeta.surface}>
            <Icon name={name} size="lg" color={iconColor} animated playing={playing} />
          </span>
          <strong>{label}</strong>
          <small>{BESPOKE_DESCRIPTIONS[name]}</small>
          <code>{name}</code>
        </button>
      ))}
    </div>
    <IconGallery onNotice={onNotice} color={iconColor} onColorChange={setIconColor} playing={playing} onPlayingChange={setPlaying}/>
  </>
}
function Scales({onNotice}) {
  const families = [['icon','Ícones'],['control','Controles'],['badge','Badges'],['type','Tipografia'],['radius','Raios'],['shadow','Elevação'],['stroke','Contornos'],['lime','Lima'],['sage','Sálvia'],['ink','Tinta'],['grid','Grid'],['layout','Layout'],['motion','Movimento']]
  const names = [...tokenStyles.matchAll(/--mm-([a-z]+-[a-z0-9]+):/g)].map(m=>m[1])
  const colorIconTokens = new Set(['icon-black','icon-white','icon-lime','icon-forest'])
  return <><h2>Escalas de produto</h2><p className="explain">Escalas da versão 1.0. O passo 500 corresponde à cor de origem. Os demais passos são misturas propostas para interfaces. Copie o alias para usar no CSS.</p>{families.map(([prefix,label])=><section className="mm-scale" key={prefix}><h3>{label}</h3><div className="token-table">{[...new Set(names.filter(n=>n.startsWith(prefix+'-')))].map(name=><TokenRow key={name} name={name} description={label} onNotice={onNotice} sample={['lime','sage','ink'].includes(prefix) || colorIconTokens.has(name)?<i style={{background:'var(--mm-'+name+')'}}/>:null}/>)}</div></section>)}</>
}
function Motion({ onNotice }) {
  const [moved,setMoved] = useState(false)
  return <><h2>Movimento de interface</h2><p className="explain">Transição curta proposta para o feedback de controles. A preferência de redução de movimento do dispositivo desativa o deslocamento animado.</p><div className="motion-demo"><div className={'motion-track ' + (moved?'moved':'')}><i/></div><button className="mm-button secondary" onClick={()=>setMoved(!moved)}>Testar transição <ArrowRight size={14}/></button></div><div className="token-table">{[['quick','Duração'],['ease','Curva de aceleração']].map(([name,description])=><TokenRow key={name} {...{name,description,onNotice}}/>)}</div></>
}
export function Foundations({ section = 'cores', onNotice }) {
  const sections = {cores:Colors,tipografia:Typography,espacamento:Spacing,forma:Shapes,icones:Iconography,movimento:Motion,escalas:Scales,inventario:Inventory}
  const Page = sections[section] || Colors
  return <div className="foundation-body"><Page onNotice={onNotice}/></div>
}
export function TokenDownload(){return <a className="guide-download" href={tokensUrl} download="mari-mou-tokens.css"><Download size={15}/> Tokens CSS</a>}
