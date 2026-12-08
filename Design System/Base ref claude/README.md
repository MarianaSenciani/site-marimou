# Mari Mou

Design com intenção. E personalidade.

Este é o sistema de design do portfólio da Mariana Senciani, lido direto do código do site. Tudo aqui tem origem em `MarianaSenciani/site-marimou` no commit `main@e6eaded`: nenhum valor foi estimado, arredondado ou inventado.

A referência de marca que organiza este sistema é a `docs/guia-de-estilo-mari-mou.md` v0.2 (02/10/2026), que se descreve como um retrato da implementação atual. Os valores de cor, tipografia, espaço e forma vêm das folhas `src/portfolio/experience.css`, `src/portfolio/portfolio.css` e `src/index.css`, cruzados com as medições de Figma em `direcionamentos para IA/02_DESIGN_TOKENS.json`.

## Como ler este sistema

O portfólio tem **duas camadas de estilo que convivem** no repositório, e este sistema registra as duas em vez de escolher uma em silêncio:

1. A camada `.experience-site`, que é o que o site renderiza hoje. Ela define `dark`, `ivory`, `lime`, `muted`, `surface`, `surface-raised` e `hairline`, e é a origem dos dois temas aqui.
2. A escala global fixa de `src/index.css`, que declara `space-xs` a `space-3xl` em pixels fechados. Ela existe, é usada por utilitários, e tem nomes que colidem com as variáveis fluidas de `.portfolio-site`.

A própria guia de estilo aponta essa duplicidade como pendência número 1 para o sistema virar oficial. Onde há dois valores para o mesmo nome, os dois estão registrados com nomes distintos e a nota de cada token diz de onde vem.

**Valores fluidos:** o site usa `clamp()` em quase toda a tipografia e nos respiros. `clamp()` não é um valor que este formato aceita, então cada token traz o **topo da escala em desktop** e a nota registra o `clamp()` completo. Ao implementar, use o `clamp()` da nota, não o número solto.

## Voz

Primeira pessoa, frases curtas, convites diretos. O site fala "Oi, sou a Mari", "Vem ver meu trabalho", "Vamos criar algo que importa?" e "Feito com intenção, curiosidade e café".

- Verbos concretos, curiosidade e clareza.
- Leveza e personalidade sem jargão, sem promessa grandiosa, sem frase abstrata que não se sustenta em evidência.
- "Mariana Senciani" para contextos formais. "Mari Mou" é a assinatura mais próxima.
- Rótulos editoriais em caixa alta e curtos. Caixa alta compacta só em mensagem de alto impacto: em parágrafo longo ela enfraquece a leitura.

## Cor

O núcleo é **quente apesar de escuro**: o preto tem verde (`dark`), o branco tem marfim (`ivory`) e os cinzas têm oliva (`muted`, `sage`). O `lime` funciona melhor quando há bastante área escura ou neutra em volta.

**Tema `dark` é o primário.** É o que `.experience-site` declara na base, com `color-scheme: dark`. O tema `light` vem do seletor `[data-theme=light]` e a própria guia registra que a versão clara ainda não está estabelecida como padrão da marca.

Regras de uso:

- Comece por `dark` + `ivory` e use `lime` para criar um ponto de atenção. É a combinação que carrega a marca.
- Em fundo escuro: título em `lime`, corpo em `ivory`, apoio em `muted`, borda de cartão em `lime`.
- Campo lima pleno é legítimo, não só acento. O rodapé do site é um campo inteiro de `lime` com texto escuro. Nesse campo use `on-lime`, ou `ink-footer` para a chamada grande.
- Não substitua o núcleo por preto absoluto, branco azulado ou verde neon. Isso muda a temperatura observada da marca.
- `error-bg`, `error-border` e `error-text` são semânticos **locais do painel**. Não existe paleta semântica geral definida ainda, então não derive estados de sucesso ou alerta a partir deles.

**Cores que não são da marca:** roxo, azul, amarelo, bege e os outros tons fortes que aparecem nos mockups pertencem aos cases exibidos. As artes de case em `experience.css` (`#dce7bd`, `#ddd3ee`, `#f0d5cf` e seus tons de tinta) são paletas por projeto e por isso ficaram fora dos tokens de propósito. O bordô do cabelo do memoji pertence ao retrato da personagem. Nada disso é cor institucional.

### Camada semântica (proposta)

Além das cores cruas, há um grupo de **tokens semânticos** que apontam para elas por alias: `text`, `text-muted`, `text-on-accent`, `bg-base`, `bg-surface`, `bg-raised`, `accent`, `accent-hover`, `border-subtle`, `focus-ring`. Essa é a camada que os componentes consomem e a que facilita a migração ao Figma: você mapeia cada token semântico a uma variável de cor lá, e os componentes seguem junto. É uma proposta, não uma decisão fechada, e responde à pendência da guia de "transformar a paleta em nomes semânticos". As cores cruas continuam disponíveis para quem precisa do valor direto.

## Tipografia

Duas famílias, com papéis separados:

- **Alexandria** (300 a 800) constrói a voz visual: assinatura, grandes chamadas e títulos. Geométrica, arredondada, com entreletras apertada nos títulos para criar massa gráfica.
- **Inter** (400 a 700) sustenta a leitura longa, os rótulos e os detalhes informativos. Dá pausa visual à expressividade dos títulos.

As duas vêm do Google Fonts, carregadas no `index.html`. **Não há arquivo de fonte no repositório**, por isso `type.fonts` está vazio e as famílias aparecem apenas em `type.families`. Para consumir:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Alexandria:wght@300;400;500;600;700;800&family=Inter:wght@400;450;500;600;700&display=swap" rel="stylesheet">
```

Se as fontes não carregarem, o CSS recorre a `sans-serif`.

Regras de uso:

- Hierarquia por contraste de escala e peso, não por mais fontes.
- `hero-xl` é o único estilo em caixa alta por padrão.
- O wordmark `marimou` é composto por fonte, não por arquivo vetorial: `mari` em 700 e `mou` em 300, sem espaço entre as partes, seguido do sinal `✳` em `lime`.
- Georgia aparece pontualmente em assinaturas de marcas exibidas no portfólio e não compõe a tipografia da Mari Mou.

## Espaço e forma

A largura de leitura é `content-max`, aplicada como `min(1280px, 100% - 2 × page-padding)`. A grade de fundo roda em `grid-step` com linhas em oliva de baixa opacidade, e comunica construção e método sem competir com o conteúdo.

Os raios são **recorrências do CSS, não uma escala aprovada**. O padrão dominante das ações é a cápsula (`radius-pill`). Cartões ficam entre `radius-sm` e `radius-xl` conforme a área. As sombras seguem a mesma condição: são quatro valores que existem no código, não uma escala de elevação.

Detalhe de composição: assimetria é bem-vinda, tipografia grande funciona como elemento de layout, e grafismos decorativos podem quebrar o grid de propósito.

## Iconografia e grafismos

O `✳` de oito pontas é o sinal gráfico mais característico. Ele aparece como parte da assinatura e reaparece como detalhe em outras áreas, inclusive superdimensionado e com baixa opacidade atrás do personagem da hero.

Além dele: linhas finas, divisórias, círculos orbitais, setas diagonais e ícones lineares. A linguagem evita ilustração plana genérica e prefere símbolos simples que parecem marcação de processo ou indicação de movimento.

- Use o asterisco com parcimônia, como assinatura ou ponto de energia.
- Linhas e órbitas podem sugerir conexão e descoberta, desde que fiquem secundárias.
- Não misture emoji, ícone sólido e ícone linear na mesma peça.

## Componentes

A biblioteca vive na aba **Components**, pesquisável e organizada em quatro grupos. Cada componente tem preview ao vivo (React, carregado da `components/bundle.js`), guidelines e tipos em `index.d.ts`. Tudo foi autorado à mão a partir dos padrões do site, já que o repositório é um site e não exporta uma biblioteca de componentes.

| Grupo | Componentes |
| --- | --- |
| Ações | `Button`, `IconButton` |
| Formulário | `Input`, `Textarea`, `Select`, `Checkbox`, `Radio`, `Switch` |
| Navegação | `FilterPill`, `Tabs` |
| Exibição | `Badge`, `Card`, `SpecBar`, `StepStack`, `Stepper`, `CaseCard`, `Avatar` |
| Estrutura | `SiteHeader`, `SiteFooter` |
| Mockups | `PhoneMockup`, `BrowserMockup` |
| Sobreposição | `AskMariModal` |

O `Button` é a resposta direta ao pedido de consolidar os vários tamanhos: três tamanhos (`sm`/`md`/`lg`), três variantes (`primary`/`secondary`/`ghost`) e estados completos (hover, foco, desabilitado, loading). A `FilterPill` carrega a regra de badge seletora que você aprovou no case Sicredi. Os campos de formulário são tema-aware e usam `surface` em vez do `field-bg` escuro do painel, para funcionarem nos dois temas.

Os cartões seguem o jeito que você usa de fato nos cases: `Card` cobre o callout com eyebrow lima e o cartão com título (ivory ou acento) e rodapé; `SpecBar` é a barra de meta do topo (papel, período, plataforma, escopo); e `StepStack` é o cartão de fluxo com blocos empilhados e um bloco ativo em lima, de que dois lado a lado montam a comparação antes e depois.

Os previews rodam com React 18 carregado via CDN (declarado em `libraries` no índice). Para consumir o bundle fora daqui: carregue `tokens.css` + `components/bundle.css`, depois React/ReactDOM, depois `components/bundle.js`, e use `window.MariMou.Button` e os demais. Cada componente também aceita as classes utilitárias `.is-hover` e `.is-focus`, que forçam o visual do estado para documentação.

## Acessibilidade

Os pares do tema `dark` passam com folga. Medidos em WCAG 2.1:

| Par | Razão |
| --- | --- |
| `ivory` sobre `dark` | 15.02:1 |
| `ivory` sobre `surface` | 13.44:1 |
| `lime` sobre `dark` | 10.85:1 |
| `on-lime` sobre `lime` | 10.85:1 |
| `muted` sobre `dark` | 7.89:1 |
| `muted` sobre `surface` | 7.06:1 |
| `sage` sobre `dark` | 6.87:1 |
| `ink-footer` sobre `lime` | 4.88:1 |

**Duas falhas reais no tema `light`**, que vêm da fonte e ficaram registradas em vez de corrigidas por conta própria:

| Par | Razão | Situação |
| --- | --- | --- |
| `lime` sobre `dark` no tema claro | 1.44:1 | Falha. O CSS aplica `color: var(--lime)` em título de seção, hover de navegação e número de capítulo, e esses elementos herdam a falha quando o tema claro está ativo. |
| `sage` sobre `dark` no tema claro | 2.28:1 | Falha para texto. |

No tema claro, `muted` (`#535b47`) resolve o papel de texto de apoio com 6.53:1. A decisão de o que fazer com o `lime` como cor de texto no tema claro é sua: trocar por `ivory`, escurecer o lima só nesse tema, ou restringir o lima a preenchimento. A guia já lista "validar paleta na versão clara" e "testar legibilidade e contraste das combinações em cada mídia" como pendências.

Mais o que o site já faz: foco visível em contorno `lime` de 2px com afastamento de 6px no site público e 3px no painel, seleção de texto em fundo lima com texto escuro, e `prefers-reduced-motion` desativando animações, transições e controles de movimento.

## O que não foi sincronizado

- **Os componentes foram autorados à mão, não extraídos.** O repositório é um site, não uma biblioteca: não existe entrada que exporte componentes. Então construí a biblioteca a partir dos padrões reais do site (as cápsulas, os campos do painel, as badges seletoras do Sicredi), em vez de reconstruir uma biblioteca que não existe. O inventário de origem, com os valores de cada padrão, está em "Componentes e estados"; a biblioteca viva está na aba Components.
- **Nenhum arquivo de fonte.** Alexandria e Inter são hospedadas no Google Fonts e o repositório não guarda `.woff2`. `type.fonts` está vazio de propósito.
- **`Assets/mari-mou-styleguide.md` ficou fora da paleta.** É um guia v1.0 de uma marca anterior, de uma agência de marketing para pequenos negócios, com lima `#B9D440`, magenta `#CE3FD4`, roxo `#6D3FD4`, creme `#F5FAE2` e fundos blush e lilás. A guia v0.2 posterior diz explicitamente que roxo e magenta pertencem aos cases e não são cores institucionais, então esse guia está registrado como histórico e não como fonte de token. Os valores dele continuam vivos em `tailwind.config.js` e em `src/index.css`.
- **O favicon usa o lima antigo.** `public/favicon.svg` desenha o quadrado em `#b9d440`, não no `lime` `#bddb42` do site. A própria guia já registra que a relação entre o favicon com "m" e a assinatura `marimou ✳` é uma decisão pendente do projeto de identidade.
- **Dois SVGs do crachá passaram do limite.** `public/assets/badge/front.svg` tem 5,2 MB e `contact.svg` tem 2,1 MB, acima do teto de 2 MB por SVG. Ficaram fora. `back`, `clip`, `cord` e `cord-lime` entraram.
- **Logos de clientes ficaram fora.** `public/assets/brands/` guarda marcas de Adobe, AIG, Sicredi, Locaweb, LIVO, SIOUX, Smartleader e lwsa, e os ícones de ferramentas são marcas de Claude, Figma, Cursor e Creative Cloud. São marcas de terceiros, não assets da Mari Mou.
- **`whatsapp-qr.svg`, fotos pessoais e PDFs de currículo ficaram fora** por não serem assets de marca.
- **Variáveis de escopo local não viraram token:** `--hero-title`, `--sc-space`, `--lv-space`, `--case-gap`, `--tilt`, `--rx`, `--ry` e as demais variáveis por seção descrevem composição de uma página específica, não estrutura recorrente. A própria guia pede para separar as duas coisas antes de sistematizar.
- **Motion não virou família de token** porque este formato não aceita uma. As durações e curvas estão em "Fundamentos visuais".

## Pendências herdadas da guia

A guia de estilo lista o que falta para isto virar um sistema aprovado, e vale repetir aqui:

1. Resolver a diferença entre os valores globais de `index.css` e as variáveis locais de `portfolio.css`.
2. Transformar a paleta principal e os estados de erro e sucesso em nomes semânticos, depois de validar contraste.
3. Reduzir exceções de tamanho de fonte, raio e espaçamento sem perder a hierarquia expressiva.
4. Formalizar as variantes de ação preenchida, contornada, textual, circular e de seleção.
5. Definir estados mínimos por variante: repouso, hover, foco, pressionado, desabilitado e carregamento.
6. Decidir se o painel local segue a mesma escala ou ganha uma camada de densidade própria.
7. Desenhar e aprovar arquivos vetoriais do logotipo, com área de proteção e tamanho mínimo.
