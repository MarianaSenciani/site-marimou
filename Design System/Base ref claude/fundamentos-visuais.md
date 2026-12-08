# Fundamentos visuais

Valores de layout, superfície e movimento lidos de `MarianaSenciani/site-marimou@e6eaded`. O que está aqui é inventário do código, não escala aprovada.

## Grade e largura

- Largura de leitura: `min(1280px, calc(100% - 2 * var(--page-padding)))`, registrada em `content-max` e `page-padding`.
- Respiro lateral: `clamp(20px, 4.51vw, 72px)` no site público, `clamp(22px, 5vw, 80px)` na camada `.experience-site`. No mobile o site redefine para `clamp(20px, 4.51vw, 34px)`.
- Grade de fundo: passo de `54px` na regra original, ajustado depois para `clamp(40px, 4.35vw, 60px)`. Linhas horizontais e verticais em `rgba(161, 178, 94, .065)` no site e `rgba(161, 178, 94, .055)` no painel.
- A camada `.experience-site` usa uma segunda grade em `54px` com o mesmo oliva.

Composições mais estreitas existem dentro da largura principal, e carrosséis, fotografias e áreas imersivas abrem exceções de propósito.

## Breakpoints observados

Ajustes em `1100px` e `760px`, uma proteção para telas até `350px` e um ajuste de título a partir de `1600px`.

Na hero, o desktop distribui texto, personagem e ação lateralmente. Até `760px` a página empilha personagem, introdução e ação. A grade de trabalhos passa de duas colunas para uma, com vão de `26px` no desktop.

Esses números descrevem o site atual. Um sistema aprovado deveria escolher breakpoints por necessidade real de conteúdo, não presumir que cada valor de página vire regra universal.

## Superfícies e profundidade

- Fundo principal em `dark`, com a grade por cima.
- Superfícies elevadas em `surface` e `surface-raised`, verdes escuros próximos ao fundo, com borda `hairline` discreta. Algumas usam transparência com `backdrop-filter: blur(16px)`.
- O header ganha `surface` a 92% e `shadow-sm` quando rola, com `radius-lg`.
- Separadores são linhas finas e translúcidas em oliva, nunca faixas de alto contraste.
- Imagens de projeto preenchem áreas amplas e podem receber um degradê escuro para a legenda continuar legível. O degradê atua sobre a imagem e não substitui a paleta.
- O rodapé inverte para `lime` pleno, com título grande e escuro.

Painéis e contornos ainda não têm elevação padronizada: o site combina borda, contraste de tom e sombra pontual. Ao sistematizar, separe o que é estrutura recorrente do que é composição de uma seção.

## Movimento

Este formato não aceita uma família de token de movimento, então os valores ficam registrados aqui.

Curvas declaradas em `src/index.css`:

```css
--ease-out: cubic-bezier(0.16, 1, 0.3, 1);
--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
```

`tailwind.config.js` expõe as mesmas duas como `out-custom` e `spring`. O guia anterior também propunha `--ease-fade: cubic-bezier(0.4, 0, 0.2, 1)`, que não aparece declarado nas folhas atuais.

Durações observadas no código:

| Contexto | Duração |
| --- | --- |
| Transições locais em geral | `.2s` a `.4s` |
| Movimento de imagem | `.7s` |
| Mudança de cena | `.75s` |
| Hover de cápsula | `150ms` |
| Hover de ícone de ferramenta | `300ms` com `--ease-spring` |
| Faixa de marcas | ciclo de `52s`, a segunda em `70s` |
| Faixas de projeto | revisões posteriores de `180s` e `210s` por ciclo |

Princípios que o código sustenta:

- Movimento é recurso de ritmo, não requisito para reconhecer a marca. A composição precisa funcionar em captura estática.
- Entradas simples, poucos focos simultâneos, pausas legíveis.
- As faixas de projeto pausam em hover ou foco dentro da área. A faixa de marcas pausa em hover.
- `prefers-reduced-motion: reduce` desativa animações e transições por CSS, mantém os carrosséis acessíveis por rolagem e esconde os controles de movimento.
- O memoji da hero está estático neste estado do projeto. Os arquivos de animação antigos foram preservados para estudo e não compõem a experiência ativa.

## Ponteiro e seleção

- O desktop usa cursor personalizado em lima com contorno escuro. Ponteiros de toque mantêm o cursor padrão.
- Seleção de texto: fundo lima com texto escuro.
- Foco visível: contorno `lime` de 2px com afastamento de 6px no site público, 3px no painel.
