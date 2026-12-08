# Card

Cartão de conteúdo sobre superfície, com eyebrow lima opcional, como nos callouts do case.

Fundo `surface`, borda `hairline`, canto `radius-xl`. Reúne os jeitos que você usa cartão: callout com eyebrow (rótulo lima em caixa alta) + texto, e cartão com título, corpo e rodapé. O título pode ser `ivory` (padrão) ou `accent` (lima), e a faixa (`strip`) no topo marca destaque.

## Props

`CardProps`: `eyebrow`, `title`, `titleTone` (ivory/accent), `strip`, `footer`, `children`.

## Quando usar o quê

- Só `eyebrow` + corpo: callout curto (período e fonte, nota de contexto).
- `title` + corpo + `footer`: cartão de conteúdo com ação.
- Para a barra de meta do topo (papel, período, plataforma), use **SpecBar**. Para o fluxo de blocos empilhados, **StepStack**.
