import React, { useEffect, useRef, useState } from 'react'
import { Maximize2, Minimize2, RotateCcw, Send, X } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'
import { StreamingText } from '../../src/components/streaming-text/streaming-text'
import { PortfolioPreviewSurface, useCatalogTheme } from './PublicExamples'
import memojiNeutral from '../../public/assets/memoji-neutral.png?url'

const QUESTIONS = [
  ['Em que você atua?', 'Como você trabalha?', 'Você atua como Product Owner?', 'Quais ferramentas usa?', 'O que te trouxe ao design?'],
  ['Como foi a pesquisa no Sicredi?', 'Quais resultados do Sicredi?', 'Qual foi seu papel na LWSA?', 'Qual resultado da LIVO?', 'Posso ver os relatórios?'],
  ['Onde encontro seu currículo?', 'Qual é sua área de atuação?', 'Você tem experiência como Product Owner?', 'Como conduz seu trabalho?'],
  ['Como entrar em contato?', 'Você atende projetos freelance?', 'Quanto tempo dura uma conversa?', 'Qual é seu LinkedIn?'],
]

const ANSWERS = [
  'Atuo em Product Design e Product Ownership, conectando pesquisa, experiência digital, prioridades e entrega com o time. Também trabalho com websites e landing pages.',
  'Começo entendendo o problema e ouvindo as pessoas. Organizo as descobertas, discuto prioridades com o time e testo caminhos antes de avançar. Depois, acompanho a entrega e os sinais de uso.',
  'Na Smartleader, atuo em Product Ownership e Design. Participo de discovery, priorização e definição de escopo, documento requisitos e acompanho a solução com Engenharia.',
  'Uso Claude para ideação e estudo de problemas, Figma para interfaces e componentes, Cursor para prototipação e GitHub para versionamento e colaboração no código.',
  'Comecei pelo interesse em desenho e arte. Uma bolsa integral me permitiu estudar design; na faculdade, o contato com desenvolvimento web abriu o caminho para tecnologia e UX.',
  'No Sicredi, pela Sioux, participei da pesquisa com gerentes e públicos locais e das decisões de canal e arquitetura. O foco foi tornar a informação financeira mais compreensível para públicos com diferentes níveis de familiaridade digital.',
  'Nos dados posteriores de jun–dez/2025, as URLs PJ, Agro e Cuiabá do Sicredi somaram mais de 260 mil sessões: cerca de 96% em mobile e 592 sessões com ação de contato.',
  'Na evolução de Locaweb Company para LWSA, conduzi a direção visual e as aprovações com stakeholders. Fizemos a pesquisa de posicionamento e o benchmarking com Relações Públicas.',
  'Na LIVO, a análise heurística e os testes assistidos ajudaram a investigar fricções no fluxo de compra. A taxa de abandono de carrinho relatada passou de 42% para 20%.',
  'Os resultados podem ser consultados nos cases. Relatórios e comprovantes não ficam públicos no portfólio; posso apresentá-los sob solicitação em uma conversa.',
  'Podemos conversar sobre sistemas, aplicativos, websites, landing pages, consultoria ou gestão de projetos pelo WhatsApp (https://w.app/marimou) ou por e-mail: marianasenciani@gmail.com.',
  'Meu currículo está disponível no botão “Baixar currículo” do cabeçalho e na página Sobre mim. Você também me encontra no LinkedIn como Mariana Senciani.',
]

const MAPPING = [
  [0, 1, 2, 3, 4],
  [5, 6, 7, 8, 9],
  [11, 0, 2, 1],
  [10, 10, 10, 11],
]

function resolveAnswer(question) {
  const normalized = question.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  const rules = [
    [/relatorio|report/, 9],
    [/sicredi/, 5],
    [/lwsa|locaweb|marca|benchmark/, 7],
    [/livo|carrinho/, 8],
    [/curriculo|linkedin/, 11],
    [/contato|email|whatsapp|orcamento|freelan|consult|prazo|projeto/, 10],
    [/figma|claude|ferramenta/, 3],
    [/owner|priori|gestao/, 2],
    [/process|pesquisa/, 1],
  ]
  const match = rules.find(([regex]) => regex.test(normalized))
  return match
    ? ANSWERS[match[1]]
    : 'Ainda não tenho essa informação na base do portfólio. Para uma resposta específica, fale comigo pelo WhatsApp (https://w.app/marimou) ou por e-mail: marianasenciani@gmail.com.'
}

function AskMariDialog({
  theme,
  reduced,
  wide,
  setWide,
  topic,
  setTopic,
  input,
  setInput,
  messages,
  onAsk,
  onClose,
  historyRef,
  inputRef,
  inputId,
}) {
  return (
    <aside
      className={'mari-chat mm-ds-chat ' + (wide ? 'is-wide' : '')}
      role="region"
      aria-label="Pergunte à Mari — prévia interativa"
    >
      <header>
        <div>
          <strong>Pergunte à Mari</strong>
        </div>
        <button
          type="button"
          aria-label={wide ? 'Diminuir chat' : 'Ampliar chat'}
          onClick={() => setWide(!wide)}
        >
          {wide ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
        </button>
        <button
          type="button"
          aria-label="Fechar conversa"
          onClick={onClose}
        >
          <X size={19} />
        </button>
      </header>

      <div className="chat-topics" role="group" aria-label="Assuntos">
        {['Geral', 'Cases', 'Currículo', 'Redes'].map((label, i) => (
          <button
            key={label}
            type="button"
            aria-pressed={topic === i}
            onClick={() => setTopic(i)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="chat-questions" aria-label="Perguntas sugeridas. Deslize para ver mais.">
        {QUESTIONS[topic].map((question, i) => (
          <button
            key={question}
            type="button"
            onClick={() => onAsk(question, ANSWERS[MAPPING[topic][i]])}
          >
            {question}
          </button>
        ))}
      </div>

      <div className="chat-history" ref={historyRef}>
        {!messages.length && (
          <div className="chat-welcome">
            <span aria-hidden="true">✳</span>
            <h3>Por onde começamos?</h3>
            <p>Conheça meu trabalho, explore os cases ou me conte sobre seu projeto.</p>
          </div>
        )}
        {messages.map((message, i) => (
          <div className="chat-exchange" key={message.id}>
            <p className="chat-question">{message.question}</p>
            <StreamingText
              answer={[message.answer]}
              sources={[]}
              followUps={[]}
              autoplay={false}
              streamOnMount={i === messages.length - 1}
              paused={!!reduced}
              speed={22}
              locale="pt"
              colorScheme={theme}
            />
          </div>
        ))}
      </div>

      <form
        onSubmit={event => {
          event.preventDefault()
          onAsk(input)
        }}
      >
        <label className="sr-only" htmlFor={inputId}>Sua pergunta</label>
        <input
          id={inputId}
          ref={inputRef}
          maxLength={500}
          value={input}
          onChange={event => setInput(event.target.value)}
          placeholder="O que você quer saber?"
        />
        <button type="submit" disabled={!input.trim()} aria-label="Enviar pergunta">
          <Send size={18} />
        </button>
      </form>
    </aside>
  )
}

export function AskMariShowcase({ mode = 'preview' }) {
  const theme = useCatalogTheme()
  const reduced = useReducedMotion()
  const [liveOpen, setLiveOpen] = useState(false)
  const [statesOpen, setStatesOpen] = useState(true)
  const [wide, setWide] = useState(false)
  const [topic, setTopic] = useState(0)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([])
  const historyRef = useRef(null)
  const inputRef = useRef(null)

  const ask = (question, answer) => {
    if (!question.trim()) return
    const resolved = answer || resolveAnswer(question)
    setMessages(current => [...current.slice(-19), { question: question.trim(), answer: resolved, id: Date.now() }])
    setInput('')
  }

  useEffect(() => {
    if (historyRef.current) historyRef.current.scrollTop = historyRef.current.scrollHeight
  }, [messages])

  if (mode === 'preview') {
    return (
      <div className="mm-askmari-showcase">
        <PortfolioPreviewSurface theme={theme} className="mm-askmari-preview-surface mm-askmari-live-surface">
          <div className={'mm-askmari-live-stage ' + (liveOpen ? 'is-open' : '')}>
            <div className="mm-askmari-live-hint">
              <span>
                {liveOpen
                  ? 'Card aberto · selecione um assunto, envie uma pergunta ou feche no ×.'
                  : 'Passe o mouse sobre o memoji para expandir a pílula e clique para abrir o assistente.'}
              </span>
              {messages.length > 0 && (
                <button type="button" className="mm-ds-mini-btn" onClick={() => setMessages([])}>
                  <RotateCcw size={13} />
                  Limpar conversa
                </button>
              )}
            </div>

            {liveOpen && (
              <div className="mm-askmari-live-dialog-wrap">
                <AskMariDialog
                  theme={theme}
                  reduced={reduced}
                  wide={wide}
                  setWide={setWide}
                  topic={topic}
                  setTopic={setTopic}
                  input={input}
                  setInput={setInput}
                  messages={messages}
                  onAsk={ask}
                  onClose={() => setLiveOpen(false)}
                  historyRef={historyRef}
                  inputRef={inputRef}
                  inputId="ds-mari-live-question"
                />
              </div>
            )}

            <div className="mm-askmari-live-launcher-row">
              <button
                type="button"
                className="mari-chat-launch is-visible mm-ds-launch"
                aria-expanded={liveOpen}
                aria-label={liveOpen ? 'Fechar Pergunte à Mari' : 'Abrir Pergunte à Mari'}
                onClick={() => {
                  const next = !liveOpen
                  setLiveOpen(next)
                  if (next) requestAnimationFrame(() => inputRef.current?.focus())
                }}
              >
                <img src={memojiNeutral} alt="" width="56" height="60" />
                <span>Pergunte à Mari</span>
              </button>
            </div>
          </div>
        </PortfolioPreviewSurface>
      </div>
    )
  }

  return (
    <div className="mm-askmari-showcase">
      <PortfolioPreviewSurface theme={theme} className="mm-askmari-preview-surface">
        <div className="mm-askmari-stage">
          <div className="mm-askmari-triggers-grid">
            <figure className="mm-askmari-state-box">
              <figcaption>
                <span>01 · Closed (repouso)</span>
                <small>Gatilho circular 62 × 62 px · passe o mouse para testar a expansão</small>
              </figcaption>
              <div className="mm-askmari-canvas">
                <button
                  type="button"
                  className="mari-chat-launch is-visible mm-ds-launch"
                  aria-expanded={false}
                  aria-label="Pergunte à Mari (estado fechado)"
                  onClick={() => {
                    setStatesOpen(true)
                    requestAnimationFrame(() => inputRef.current?.focus())
                  }}
                >
                  <img src={memojiNeutral} alt="" width="56" height="60" />
                  <span>Pergunte à Mari</span>
                </button>
              </div>
            </figure>

            <figure className="mm-askmari-state-box">
              <figcaption>
                <span>02 · Hover / foco (expandido)</span>
                <small>Pílula expandida revelando o rótulo “Pergunte à Mari”</small>
              </figcaption>
              <div className="mm-askmari-canvas">
                <button
                  type="button"
                  className="mari-chat-launch is-visible mm-ds-launch is-hover-preview"
                  aria-expanded={false}
                  aria-label="Pergunte à Mari (estado hover)"
                  onClick={() => {
                    setStatesOpen(true)
                    requestAnimationFrame(() => inputRef.current?.focus())
                  }}
                >
                  <img src={memojiNeutral} alt="" width="56" height="60" />
                  <span>Pergunte à Mari</span>
                </button>
              </div>
            </figure>
          </div>

          <figure className="mm-askmari-state-box mm-askmari-open-box">
            <figcaption>
              <div>
                <span>03 · Card aberto (diálogo completo)</span>
                <small>Selecione tópicos, clique em uma pergunta sugerida ou envie uma mensagem abaixo</small>
              </div>
              <div className="mm-askmari-open-tools">
                {messages.length > 0 && (
                  <button type="button" className="mm-ds-mini-btn" onClick={() => setMessages([])}>
                    <RotateCcw size={13} />
                    Limpar conversa
                  </button>
                )}
                {!statesOpen && (
                  <button type="button" className="mm-ds-mini-btn is-accent" onClick={() => setStatesOpen(true)}>
                    Reabrir card
                  </button>
                )}
              </div>
            </figcaption>

            <div className="mm-askmari-open-canvas">
              {statesOpen ? (
                <AskMariDialog
                  theme={theme}
                  reduced={reduced}
                  wide={wide}
                  setWide={setWide}
                  topic={topic}
                  setTopic={setTopic}
                  input={input}
                  setInput={setInput}
                  messages={messages}
                  onAsk={ask}
                  onClose={() => setStatesOpen(false)}
                  historyRef={historyRef}
                  inputRef={inputRef}
                  inputId="ds-mari-states-question"
                />
              ) : (
                <div className="mm-askmari-collapsed-state">
                  <button
                    type="button"
                    className="mari-chat-launch is-visible mm-ds-launch"
                    aria-expanded={false}
                    aria-label="Abrir Pergunte à Mari"
                    onClick={() => setStatesOpen(true)}
                  >
                    <img src={memojiNeutral} alt="" width="56" height="60" />
                    <span>Pergunte à Mari</span>
                  </button>
                  <p>Card recolhido para o gatilho fechado. Clique no memoji para reabrir.</p>
                </div>
              )}
            </div>
          </figure>
        </div>
      </PortfolioPreviewSurface>
    </div>
  )
}
