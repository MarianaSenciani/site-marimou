# StepStack

Cartão de fluxo: título e blocos empilhados, com um bloco podendo ficar ativo em lima.

É o padrão dos cartões de antes e depois do case. Título em Alexandria (ivory ou `accent`), blocos sobre `surface-raised`, seta `chevron` em `muted` entre eles. O bloco ativo enche de `lime` com texto escuro e peso 700, para marcar a etapa escolhida.

Dois StepStack lado a lado montam a comparação (hipótese inicial à esquerda, direção após o discovery à direita); a seta entre as colunas é layout, não faz parte do componente.

## Props

`StepStackProps`: `title`, `titleTone` (ivory/accent), `items` (texto ou `{ label, active }`), `connectors` (mostra as setas, padrão true).
