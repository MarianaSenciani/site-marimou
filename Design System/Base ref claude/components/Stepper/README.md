# Stepper

Linha do tempo horizontal do case (Mês 01, 02, 03), com ponto, título, descrição e chips de etapa.

Uma linha fina em `hairline` corre atrás dos pontos; sobre ela, uma linha lima preenche até a etapa ativa (`scaleX`). Cada etapa tem um ponto de `23px` com borda lima (que enche de lima quando ativo ou completo, com um glow), o rótulo "Mês 0N", o título em Alexandria, a descrição e os chips (ligados por seta lima). As etapas à frente da ativa ficam esmaecidas. No mobile vira uma coluna e a linha some.

## Comportamento

No site o `active` avança com o scroll dentro de uma cena fixada (pinned): entra no mês 1, passa ao 2 no segundo passo, ao 3 no terceiro, e então a página libera. Aqui o componente é controlado por `active` + `onSelect`, então você liga ao scroll ou a cliques como preferir.

## Props

`StepperProps`: `steps` (`{eyebrow?, title, description?, items?}`), `active`, `onSelect`.

## Código no site

Fonte: `src/portfolio/SicrediCase.tsx` (`Roadmap`):

```tsx
function Roadmap() {
  const phases = getPhases(t);
  // cena fixada: mês 1 na entrada, 2 no segundo passo, 3 no terceiro
  return <section className="sc-roadmap"><div className="sc-roadmap-sticky"><div className="wrap">
    <SectionLead>{/* ... */}</SectionLead>
    <div className="sc-roadmap-track">
      <div className="sc-roadmap-line"><motion.div style={{ scaleX: lineProgress }} /></div>
      <div className="sc-months">{phases.map((phase, i) =>
        <motion.article key={i} className={`${active === i ? 'is-active' : ''} ${active > i ? 'is-complete' : ''}`}>
          <button onClick={() => setActive(i)} aria-pressed={active === i}>
            <span className="sc-month-dot"/><span>Mês 0{i + 1}</span>
          </button>
          <h3>{phase.title}</h3><p>{phase.description}</p>
          <ol>{phase.steps.map((step, index) =>
            <li key={index}><span>{step}</span>{index < phase.steps.length - 1 && <ArrowRight size={12}/>}</li>)}</ol>
        </motion.article>)}</div>
    </div>
  </div></div></section>;
}
```

```css
.sc-roadmap-line { position: absolute; top: 11px; left: 0; right: 0; height: 1px; background: var(--hairline); }
.sc-roadmap-line > div { background: var(--lime); height: 2px; transform-origin: left; }
.sc-month-dot { width: 23px; height: 23px; border-radius: 50%; border: 1px solid var(--lime); background: var(--dark); }
.is-active .sc-month-dot, .is-complete .sc-month-dot {
  background: var(--lime); box-shadow: 0 0 24px color-mix(in srgb, var(--lime) 20%, transparent); }
.sc-months li > span { padding: 7px 10px; border: 1px solid var(--hairline); border-radius: 14px; font-size: 11px; }
```
