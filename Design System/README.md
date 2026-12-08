# Design System Mari Mou

Catálogo independente do portfólio, versão 1.0.0. Abra um terminal nesta pasta.

```sh
npm run dev
```

O catálogo abre em **http://localhost:5174**. O portfólio pode rodar em paralelo em **http://localhost:3000**, com o comando habitual na raiz. O projeto usa as dependências já instaladas no repositório.

## Hospedagem estática

```sh
npm run build
npm run preview
```

O build cria `Design System/dist/`. O preview da distribuição usa **http://localhost:4174**. Para hospedar, use o conteúdo de `dist/`, incluindo `assets/`. As rotas usam fragmentos e os caminhos são relativos para permitir hospedagem em subdiretórios. Fontes, imagens e exemplos funcionam localmente.

## Fontes e edição

- `src/tokens.css` define os primitivos de marca e os aliases propostos para os dois temas.
- `src/components.jsx` e `src/components.css` implementam os componentes independentes usados nas prévias.
- `src/examples.jsx` contém as demonstrações React. As fichas extraem o código copiável diretamente dessas funções. Os imports nos exemplos são relativos a `src/`. As classes de disposição das demonstrações vivem em `src/site.css`.
- `src/catalog.js` organiza nomes, grupos e descrições. `src/Foundations.jsx` apresenta tokens, amostras e contexto.
- `Base ref claude/` conserva o material de referência inicial. A paleta e a tipografia também foram verificadas nos cinco documentos de `direcionamentos para IA/`, em `src/portfolio/experience.css` do portfólio e na home pública. Os padrões de seleção e mockup seguem as decisões registradas para o case Sicredi.
- Os seis primitivos de cor e as famílias tipográficas são observados. A nomenclatura semântica, os estados dos campos, a escala de interface e o desenho dos exemplos são propostas para revisão. As cores de imagens de clientes pertencem aos respectivos cases.

As fontes Alexandria e Inter estão em `src/assets/fonts/`, com licenças OFL distribuídas em `public/font-licenses/`. As imagens dos cases e recomendações são cópias reduzidas de assets do próprio portfólio.


## Biblioteca 1.0

O inventário das seis rotas públicas está em `#/fundamentos/inventario`. As escalas de produto estão em `#/fundamentos/escalas`. As páginas de demonstração são independentes do servidor do portfólio.

A galeria em `#/fundamentos/icones` conserva os nomes e as categorias da galeria pública do Nutbook da Smartleader, consultada em 07/12/2026. Os 1.176 registros Single incluem o nome colors em duas categorias. A referência oferece 1.174 registros Duo. Os sprites são carregados localmente; as duas entradas sem variante Duo só aparecem em Single. Os nomes de ícones importados pelo portfólio estão na categoria Portfólio Mari Mou. Para reutilizar o JSX copiado, importe Icon de src/IconGallery.jsx.

Os padrões de portfólio ficam em `src/portfolio-patterns.jsx`, com dados e mídias em `src/portfolio-data.js`. Exemplos complementares estão em `src/new-examples.jsx`. As fotos de projeto e a gravação de navegação vêm dos assets locais; as capas editoriais são ilustrativas.

## Componentes em uso no catálogo

O catálogo usa os mesmos componentes das fichas nos CTAs da abertura, no controle de tema, na troca de prévia e código, nos botões de copiar, e nos campos de busca e seleção. Os estilos essenciais entram pelo módulo principal para acompanhar o catálogo no build e no desenvolvimento local.

As fichas de Motions importam WordPullUp, Reveal e BubbleText diretamente do código do portfólio. A moldura mobile reutiliza AndroidStatus. Para editar ou gerar o build, mantenha a pasta Design System no repositório junto de src/. Depois de gerado, dist/ pode ser servido separadamente.

## Base shadcn/ui

Os componentes do catálogo adaptam os módulos locais de `src/components/ui/`. A folha `src/shadcn.css` liga os tokens semânticos do shadcn aos tokens em `src/tokens.css` para superfícies, bordas, cores de ação, foco, raios e famílias tipográficas. O card de projeto compõe slots de Card e Badge com os mockups e o arranjo editorial da Mari Mou. A rota `#/todos` mostra as fichas do design system.

Execute `npm ci` nesta pasta para instalar as dependências do catálogo. O código compartilhado de movimento e as prévias do portfólio são resolvidos a partir da raiz do repositório.


## Biblioteca local do Nutbook

Com a cópia fornecida em `Base nutbook/sml-ui/` e o histórico Git disponível, execute `node nutbook/build.mjs` a partir desta pasta. O script recupera os pacotes e o manifesto do commit local em uma área temporária, instala as dependências públicas com o lockfile e gera o catálogo em `public/nutbook/`. Use `node nutbook/build.mjs --reuse` ao ajustar somente a interface ou os tokens após o primeiro build.

O catálogo usa os componentes e as variantes do manifesto local. As fontes e as cores são mapeadas em `nutbook/mari-theme.css`. O código fornecido e a saída gerada ficam fora do controle de versão. A aba Nutbook abre a biblioteca em `#/nutbook` e acompanha o tema do Design System. Os links antigos para `#/shadcn` redirecionam para esse endereço.