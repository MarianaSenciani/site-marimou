# Button

Botão de ação que consolida os vários tamanhos do site em sm/md/lg com três variantes e estados completos.

O site tinha várias medidas de cápsula espalhadas (hero, rodapé, painel, filtros). Aqui elas viram três tamanhos e três variantes, mantendo a forma de cápsula (`radius-pill`) que é o padrão dominante das ações.

## Variantes

- **primary** — campo lima com texto escuro (`on-lime`). É a ação principal, como o download do currículo.
- **secondary** — contorno `hairline`, texto `ivory`. No hover ganha borda lima e uma película lima translúcida, como a cápsula outline do header.
- **ghost** — só texto, sem contorno. Para ações terciárias.

## Tamanhos

| Tamanho | Padding | Texto | Origem |
| --- | --- | --- | --- |
| `sm` | 7×14 | 12px | ações compactas e painel |
| `md` | 11×19 | 13px | ≈ cápsula base do site (15×23 / 12px) |
| `lg` | 14×24 | 14px | chamadas de destaque |

## Estados

Repouso, hover (sobe 2px; o primary clareia para `lime-light`), foco (anel lima de 2px — o site público usa afastamento de 6px), desabilitado (opacidade 0.45, valor do painel) e `loading` com spinner. `prefers-reduced-motion` desliga o deslocamento.

## Props

Veja `ButtonProps` em `index.d.ts`: `variant`, `size`, `iconLeft`, `iconRight`, `loading`, `full`, `disabled`.
