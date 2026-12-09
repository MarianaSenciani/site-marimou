import { House, LayoutGrid, SwatchBook, MousePointer2, TextCursorInput, Compass, PanelsTopLeft, Layers3, MonitorSmartphone, Sparkles, Box } from 'lucide-react'

import { entries } from './extra-catalog'

export const groups = [
  ['inicio','Início',House], ['todos','Todos',LayoutGrid], ['fundamentos','Fundamentos',SwatchBook],
  ['acoes','Ações',MousePointer2], ['cards','Cards',PanelsTopLeft], ['estrutura','Estrutura',Layers3],
  ['formularios','Formulários',TextCursorInput], ['mockups','Mockups',MonitorSmartphone],
  ['motions','Motions',Sparkles], ['navegacao','Navegação',Compass],
  ['nutbook','Nutbook',Box],
]
export const foundations = [
  ['Escalas de produto','escalas','Tamanhos, tipografia, elevação e escalas de cor.'],
  ['Inventário do portfólio','inventario','Mapa das páginas, origens e padrões extraídos.'],
  ['Cores','cores','Paleta de marca, combinações e papéis semânticos.'],
  ['Tipografia','tipografia','Famílias, pesos e hierarquia de leitura.'],
  ['Espaçamento','espacamento','Escala fixa e respiros fluidos do portfólio.'],
  ['Forma e elevação','forma','Raios, contornos e sombras das superfícies.'],
  ['Ícones e marca','icones','Traços de ação e assinatura tipográfica.'],
  ['Movimento','movimento','Duração, curva e redução de movimento.'],
]
export const components = [
  ['Button','Botão','acoes','Ações primárias, secundárias e discretas em formato pílula.'],
  ['IconButton','Botão de ícone','acoes','Uma ação compacta com nome acessível.'],
  ['Input','Campo de texto','formularios','Entrada de uma linha com rótulo, ajuda e validação.'],
  ['Textarea','Área de texto','formularios','Mensagens longas com limite de caracteres.'],
  ['Select','Seletor','formularios','Uma escolha entre opções conhecidas.'],
  ['Checkbox','Caixa de seleção','formularios','Escolhas independentes em uma mesma lista.'],
  ['Radio','Opção exclusiva','formularios','Uma escolha dentro de um grupo.'],
  ['Switch','Interruptor','formularios','Uma preferência que alterna entre dois estados.'],
  ['FilterPill','Filtro em pílula','navegacao','Recorte de uma coleção de projetos por disciplina.'],
  ['Tabs','Abas de capítulo','navegacao','Seleção de conteúdo no padrão aprovado para os cases.'],
  ['Stepper','Seletor de etapas','navegacao','Percurso numerado entre momentos de um projeto.'],
  ['Badge','Etiqueta','cards','Variações completas do Nutbook (pill, color, modern, dot, ícones, bandeira, avatar e removível) adaptadas à paleta Mari Mou.','Nutbook / Badge'],
  ['Card','Card editorial','cards','Título, contexto e texto de apoio para um capítulo.'],
  ['CaseCard','Card de projeto','cards','Instância completa (Sicredi com capa, mockups e animação) e versão empty stage (wireframe) com diretrizes.','HomeSections.tsx · ProjectHover.tsx · project-covers.css'],
  ['Avatar','Avatar','cards','Imagem de perfil com alternativa em iniciais.'],
  ['SpecBar','Ficha técnica','estrutura','Bloco oficial de metadados do projeto (papel, período, plataforma e escopo) replicado dos cases em produção.','CaseLayout.tsx · SicrediCase.tsx · case-layout.css'],
  ['SiteHeader','Cabeçalho','estrutura','Cabeçalho completo do portfólio com assinatura, navegação, currículo, idioma, tema e pausa de animações.','HeaderMenu.tsx · experience-polish.css'],
  ['SiteHeaderMobile','Cabeçalho mobile','estrutura','Cabeçalho e modal flutuante mobile aprovados para o portfólio Mari Mou, com wordmark oficial, escala equilibrada e controle compacto de animações.','HeaderMenu.tsx · versão mobile aprovada'],
  ['SiteFooter','Rodapé','estrutura','Fechamento editorial em campo verde-lima.'],
  ['AskMari','Pergunte à Mari','estrutura','Assistente interativo do portfólio funcional na prévia (hover expandido + clique para abrir) e documentação completa de estados.','MariChat.tsx · StreamingText'],
  ['Recommendation','Recomendação','cards','Depoimento com autoria e controles de leitura.'],
  ['BrowserFrame','Mockup desktop','mockups','Moldura escura de navegador para telas de projeto.'],
  ...entries,
  ['WordEntrance','Entrada palavra por palavra','motions','O mesmo movimento de entrada dos títulos do portfólio.','word-pull-up.tsx'],
  ['RevealOnScroll','Entrada de blocos','motions','Aparição suave de conteúdo, com deslocamento vertical.','reveal.tsx'],
  ['TextHover','Texto que reage ao ponteiro','motions','O peso das letras muda na proximidade do mouse.','bubble-text.tsx'],
  ['PhoneFrame','Mockup mobile','mockups','Moldura de smartphone para capturas verticais.'],
]
export const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
export const groupName = id => groups.find(g => g[0] === id)?.[1]

