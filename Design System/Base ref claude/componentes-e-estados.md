# Componentes e estados

Inventário dos padrões de interface que existem em `MarianaSenciani/site-marimou@e6eaded`, com os valores de cada um.

**Nada aqui foi construído como componente deste sistema.** O repositório é um site, não uma biblioteca: não há entrada que exporte componentes, e os arquivos em `src/components/` são seções de página (`Hero.jsx`, `Portfolio.jsx`, `Servicos.jsx`, `Sobre.jsx`, `Header.jsx`, `Footer.jsx`, `SobreMimTeaser.jsx`) mais primitivas de animação em `src/components/ui/` (`bubble-text`, `word-pull-up`, `reveal`, `progressive-carousel`, `motion-context`) e `src/components/streaming-text/`. Reconstruir isso à mão produziria uma biblioteca que não é a dela, então os padrões estão documentados em vez de reimplementados.

## Ações

O padrão dominante é a cápsula: contorno muito arredondado, texto curto em Inter com peso aproximado de 600 e, muitas vezes, ícone de seta ou download.

| Variante | Valores | Contexto |
| --- | --- | --- |
| `pill primary` | Fundo `lime`, texto escuro. Preenchimento base `15px 23px`, texto `12px`, raio `radius-pill`. A hero recebe ajuste fluido. Na camada experience o texto é `#202718`. | Download do currículo, chamadas de destaque |
| `pill outline` | Fundo transparente, borda oliva clara semitransparente, texto `ivory`. | Contato no cabeçalho, apresentação pessoal |
| `text-link` | Texto sem cápsula, seta ao lado, `13px`, cor `ivory`. Na hero pode receber linha inferior fina. | Navegação editorial, continuidade de leitura |
| `icon-button` | Círculo de `38px`, borda fina, fundo escuro, ícone `lime`. | Menu compacto, controle de movimento |
| Seleção em cápsula | Contorno oliva em repouso. Selecionada: fundo `lime`, texto escuro, `box-shadow: inset 0 0 0 1px var(--lime)`. | Filtros de projetos, abas de processo |

Estados:

- Hover da cápsula desloca o elemento `3px` para cima.
- Hover do preenchimento lima clareia para `lime-light`.
- Hover da cápsula contornada recebe película lima translúcida.
- Hover de link com seta desloca o ícone `3px` para a direita e `2px` para cima.
- Foco: contorno `lime` de 2px com afastamento de 6px.

As interações são curtas e contidas. Nenhuma ação deve depender só da cor para explicar sua função: rótulo, forma e contexto continuam importantes.

No painel local o mesmo vocabulário aparece em `admin-button-primary`, `admin-button-outline` e `admin-button-text`. A base usa Inter 600 em `11px`, preenchimento `12px 17px` e `radius-admin-pill`. Ações desabilitadas caem para opacidade `.45`.

## Outros padrões

| Padrão | Implementação |
| --- | --- |
| Navegação principal | Inter `13px`, vão de `28px` entre itens. Hover e página atual recebem `lime`. |
| Header | Altura `66px`, `position: sticky`. Ao rolar ganha `surface` a 92%, `backdrop-filter: blur(16px)`, `radius-lg` e `shadow-sm`. |
| Painel suspenso do header | Fundo `surface-raised`, `radius-md` aproximado em `12px`, `shadow-md`, largura mínima `165px`. |
| Tarjas e rótulos | Estilo `label`: Inter `10px`, caixa alta, entreletras `0.15em`. |
| Cartão de projeto | Imagem em destaque, `radius-md` no desktop e `radius-sm` no mobile, legenda sobre degradê escuro, seta circular. |
| Arte de case | `aspect-ratio: 4/4.5`, `radius-xl`, paleta própria por case, com um `✳` superdimensionado em baixa opacidade ao fundo. |
| Grade de projetos | Duas colunas com vão de `26px` no desktop, uma coluna no mobile. |
| Área de especialidades | Imagem ao fundo escurecida. Título inativo em oliva esmaecido, ativo em `lime`. |
| Lista de processo | Blocos em `surface`, borda sutil, números pequenos em círculos, expansão com imagem de processo. |
| Etiquetas | Texto pequeno em cápsulas com fundo ou contorno suave. Não competem com o título. |
| Bloco de contato | Fundo `surface`, `radius-2xl`, preenchimento `90px 70px 100px`, centralizado. |
| Campos do painel | Fundo `field-bg`, borda `field-border`, `radius-sm`, texto `ivory`, Inter `11px`. Borda `lime` no foco. |
| Mensagens do painel | Confirmação em verde suave. Erro com `error-bg`, `error-border` e `error-text`. |

## Regras que a Mariana definiu durante o case Sicredi

Registradas em `direcionamentos para IA/03_WEB_DESIGN_SYSTEM.md` com status `approved-by-user`, aplicadas primeiro no Sicredi e depois nos demais cases:

- **Badges seletoras e seletores de conteúdo** (navegação de capítulos, abas de campanha, passos numerados) seguem o mesmo padrão: formato pílula, ou círculo para números, contorno lima a cerca de 58% de opacidade, texto em `muted`. Hover e foco levam texto e contorno a `lime`. O estado ativo é preenchido em `lime` com texto escuro e peso 700.
- **Mockups desktop** usam sempre a mesma moldura escura estilo Safari (`BrowserFrame`), sem variante clara.
- **Títulos e subtítulos de seção** ocupam no máximo a largura do container de texto.
- **Seletores redundantes** devem ser evitados, por exemplo alternar desktop e mobile quando os dois já aparecem.

## Arquitetura de componentes sugerida

Esta lista é uma **formalização proposta** sobre padrões de frame, não uma biblioteca encontrada no Figma: nenhum COMPONENT ou INSTANCE formal foi registrado lá. Vale como ponto de partida se o sistema ganhar componentes:

`SiteHeader`, `SiteFooter`, `PillLink` e `PillButton`, `ProjectCard`, `ProjectGrid`, `CaseStudyHero`, `CaseStudySection`, `CaseStudyMetrics`, `CaseStudyNavigation`, `RecommendationCarousel`, `ThemeToggle`, `MotionToggle`.

Antes de construir qualquer um deles, a guia pede para definir os estados mínimos por variante: repouso, hover, foco, pressionado, desabilitado e carregamento quando aplicável.
