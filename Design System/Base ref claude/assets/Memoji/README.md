# Memoji

O personagem da marca: um memoji frontal da Mariana, de cabelos bordô, que ocupa o centro da hero. Convive com a fotografia recortada dela em `public/assets/mariana.png`, e a alternância entre presença real e expressão lúdica é parte da marca pessoal.

| Arquivo | Papel |
| --- | --- |
| `memoji.png` | Versão de referência, a mais leve |
| `memoji-neutral.png` | Expressão neutra, estado de repouso na hero |

Tamanho visual na hero: `--head-size`, `clamp(336px, 33.82vw, 450px)` no desktop e `clamp(270px, 70vw, 340px)` no mobile.

## Limites de uso

Duas regras vêm da própria documentação do projeto:

1. **Não usar o avatar ou memoji em materiais fora do site.** Regra explícita em `direcionamentos para IA/03_WEB_DESIGN_SYSTEM.md`. Os dois arquivos estão aqui como referência do personagem, não como liberação para outras peças.
2. Se o memoji funcionar como personagem da marca, precisa manter traços e proporções consistentes entre aplicações, e **não** ser apresentado como se fosse fotografia documental.

A guia lista "definir usos e limites do memoji como personagem da marca" como pendência aberta.

## Estados que ficaram fora

O repositório guarda mais expressões (`memoji-smile`, `memoji-wink`, `memoji-smile-teeth`, `memoji-wink-closed-smile`, `memoji-hover-selected`, `memoji-smile-original-colors`), uma máscara de expressão em SVG e um vídeo interativo em `.webm`. Nada disso compõe a experiência ativa: o memoji da hero está estático neste estado do projeto, e os arquivos de animação foram preservados para estudo. Subi só os dois necessários para documentar o personagem.
