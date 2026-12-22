# Sicredi Centro-Norte

A página em `/projetos/sicredi` usa a estrutura do wireframe e o conteúdo público de `case.json` do pacote `case-sicredi-centro-norte` de dezembro de 2026. Os wireframes anteriores permanecem como histórico.

## Conteúdo

Mariana atuou como Product Designer entre fevereiro e setembro de 2025. As landing pages foram lançadas em abril e acompanhadas até setembro. Os destaques são mais de 260 mil sessões, aproximadamente 96% de acessos em dispositivos móveis e 5.000 sessões com ação de contato. O último número indica cliques em “Entrar em contato”. A conversão em contas abertas não foi medida.

Os oito capítulos são Roadmap, Pesquisa, Estratégia, Estrutura, Campanhas, Mobile, Ajustes e Impacto. A reflexão sobre o uso de IA vem antes de “O que eu levo deste projeto”. O próximo case é LWSA.

## Implementação

- `src/portfolio/sicredi-content.ts` reúne os textos em português, inglês e espanhol. Apenas os campos públicos entram na aplicação.
- `src/portfolio/SicrediCase.tsx` compõe a abertura, a ficha, a navegação e o link para o próximo projeto com os componentes de `CaseLayout.tsx`. A lista de capítulos alimenta os links, atalhos laterais e etiquetas.
- `src/portfolio/SicrediMedia.tsx` controla a galeria e os recortes de tela. Os arquivos originais estão em `public/assets/cases/sicredi/`.
- `Design System/src/components/ui/card.jsx`, `Design System/src/case-components.css` e `Design System/src/device-frames.jsx` são compartilhados pelo catálogo e pelo site. O raio dos cards vem de `--mm-radius-card` em `Design System/src/tokens.css`.
- `src/portfolio/sicredi-case.css` define as composições deste projeto. Os acentos roxo e magenta do roadmap usam as cores do tema Tailwind do site. A página respeita o tema e a preferência de movimento do portfólio.

## Interações e mídias

- A abertura combina a captura PJ no navegador e Agro no Android.
- Estrutura mostra os quatro passos como texto e a gravação de PJ. Campanhas usa abas com setas, Home e End. A altura da galeria é reservada pelo conteúdo mais alto.
- A gravação dentro da moldura é substituída pela captura rolável quando o leitor foca ou rola o conteúdo. Com movimento reduzido, a captura é exibida diretamente.
- Mobile mostra quatro trechos da captura vertical original de PJ. Ao substituir o arquivo, conferir as posições em `mobilePositions`.
- Amazonas mostra “Imagem em atualização”. Quando as mídias estiverem disponíveis, conferir os arquivos de desktop e preencher o campo `asset` dessa campanha.
- Continuam fora da página o tempo de leitura antes e depois, o tamanho da amostra e a ferramenta do teste online, a atribuição dos contatos ao design e as respostas pendentes sobre o uso de IA.

## Verificação local

Com o servidor em `localhost:3000`, execute `node scripts/verify-sicredi.mjs`. O teste usa Chrome e as fontes locais do catálogo. Verifica a entrada pela lista de projetos, os tokens de raio, os capítulos, as abas, os quatro recortes do Android, o movimento reduzido e a saída para LWSA em 1440 e 375 px.
