# AskMariModal

O "Pergunte à Mari" inteiro — launcher e painel — reescrito com os tokens corretos do design system.

No site este componente tinha tokens ad-hoc. Aqui ele foi remontado reaproveitando o que já existe no DS, que é a ideia: depois você troca o do site por este.

## O que mudou de token

- **Campo de texto**: o site usava `border-radius: 12px` cru. Aqui vira o `Input` do DS (`radius-sm`, fundo `surface`, borda `hairline`, foco lima).
- **Tópicos** (Geral / Cases / Currículo / Redes): o site tinha duas regras de estado ativo em conflito, uma com `#bddb42`/`#1b1d15` hardcoded. Aqui são `FilterPill` (variante `sm`): ativo preenche em lima com texto escuro, via token.
- **Enviar**: botão lima (`lime` + `on-lime`), no lugar da cor solta.
- **Perguntas sugeridas**: chips em cápsula com borda `hairline`, hover lima.

Superfície em `surface` + `hairline`, `radius-lg`, sombra `0 20px 90px #0006`. `is-wide` leva o painel a 640px. O launcher é a cápsula com o memoji (ou o `✳`) e o rótulo.

## Props

`AskMariModalProps`: `open`, `visible`, `wide`, `topics`, `topic`, `questions`, `value`, `avatar`, e os handlers `onOpen` / `onClose` / `onToggleWide` / `onTopic` / `onAsk` / `onChange` / `onSend`. O histórico entra por `children`; sem ele, aparece a tela de boas-vindas.

## Código no site (tokens originais)

Fonte: `src/portfolio/MariChat.tsx`. Estrutura do painel:

```tsx
<aside className={`mari-chat ${wide ? 'is-wide' : ''}`} role="dialog" aria-labelledby="mari-chat-title">
  <header>
    <strong id="mari-chat-title">Pergunte à Mari</strong>
    <button onClick={() => setWide(!wide)}>{wide ? <Minimize2/> : <Maximize2/>}</button>
    <button onClick={() => setOpen(false)}><X size={19}/></button>
  </header>
  <div className="chat-topics">{['Geral','Cases','Currículo','Redes'].map((label,i) =>
    <button key={label} aria-pressed={topic === i} onClick={() => setTopic(i)}>{label}</button>)}</div>
  <div className="chat-questions">{questions[lang][topic].map((q,i) =>
    <button key={q} onClick={() => ask(q, answers[mapping[topic][i]])}>{q}</button>)}</div>
  <div className="chat-history" ref={history}>{/* welcome / exchanges */}</div>
  <form onSubmit={e => { e.preventDefault(); ask(input); }}>
    <input id="mari-question" maxLength={500} value={input}
      onChange={e => setInput(e.target.value)} placeholder="O que você quer saber?" />
    <button type="submit" disabled={!input.trim()}><Send size={18}/></button>
  </form>
</aside>
```

Tokens originais que foram normalizados (`experience.css`):

```css
/* conflito de estado ativo no site */
.chat-topics button[aria-pressed=true] { background: #bddb42; color: #1b1d15; font-weight: 700; }
.chat-topics button[aria-pressed=true] { background: var(--surface-raised); color: var(--lime); }
/* campo com raio cru */
.mari-chat input { height: 44px; border: 1px solid var(--hairline); border-radius: 12px; }
.mari-chat form button { width: 44px; height: 44px; border-radius: 12px; }
```
