# Badge

O crachá físico da seção "beyond" do portfólio, montado em 3D com cordão, presilha e carta que vira. Desenho da Mariana, fonte em `public/assets/badge/`.

| Arquivo | Papel |
| --- | --- |
| `badge-back.svg` | Verso da carta |
| `badge-clip.svg` | Presilha, posicionada acima da carta |
| `badge-cord.svg` | Cordão em repouso |
| `badge-cord-lime.svg` | Faixa do cordão em lima, com o `✳` repetido |

Tintas de `badge-cord-lime.svg`, fixas no arquivo: fundo `#bddb42`, filetes `#8aab28`, traço das estrelas `#26321c`.

## O que ficou fora

`front.svg` (5,2 MB) e `contact.svg` (2,1 MB) passam do teto de 2 MB por SVG e não subiram. Eles seguem no repositório, em `public/assets/badge/`.

`whatsapp-qr.svg` ficou fora por carregar contato pessoal, não desenho de marca.

## Medidas de montagem

Valores de `src/portfolio/experience.css`, úteis se o crachá for remontado em outro lugar:

- Área total: `400 × 580px`, com `perspective: 1000px`.
- Carta: `270 × 337.5px`, posicionada em `top: 150px`, centralizada.
- Presilha: `68 × 86px`, em `top: -52px`.
- Verso: fundo `#35442c`, texto `#e4efcf`, `radius` de `18px`.
- Recorte da frente: `inset(0% 3% 0% 3% round 18px)`. Recorte do contato: `inset(0% 10% 0% 10% round 20px)` com `scaleX(1.12) rotate(-4deg)`.
