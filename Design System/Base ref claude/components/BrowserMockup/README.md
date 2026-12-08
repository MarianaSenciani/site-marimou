# BrowserMockup

Mockup de navegador Mac/Safari escuro, com a tela sempre em 16:9, para não divergir.

É o frame único de desktop do case. Fundo `#14160f`, raio no token (`radius-lg`, ≈ os 14px do site), barra de `34px` com os três controles coloridos (vermelho/amarelo/verde do macOS), as setas de navegação, a barra de endereço (com o `label`) e as ações. A tela entra por `src` (imagem) ou `children` e trava em `aspect-ratio 16/9`.

Sempre que você pedir "um desktop" ou "um navegador", é este.

## Props

`BrowserMockupProps`: `label` (barra de endereço), `src` + `alt`, ou `children`.

## Código no site

Fonte: `src/portfolio/SicrediCase.tsx` (`BrowserFrame`):

```tsx
function BrowserFrame({ children, className = '', label = 'Sicredi · landing page' }) {
  return <div className={`sc-browser ${className}`}>
    <div className="sc-browser-bar" aria-hidden="true">
      <span className="sc-safari-controls"><i/><i/><i/></span>
      <span className="sc-safari-navigation">‹　›</span>
      <span className="sc-safari-address">{label}</span>
      <span className="sc-safari-actions">↗　＋</span>
    </div>
    {children}
  </div>;
}
```

```css
.sc-browser { background: #14160f; border-radius: 14px; overflow: hidden;
  box-shadow: 0 25px 55px #0006; border: 1px solid #ffffff1f; }
.sc-browser-bar { height: 34px; display: grid;
  grid-template-columns: auto auto minmax(110px,1fr) auto; align-items: center; gap: 11px;
  padding-inline: 12px; background: linear-gradient(#2d3024,#23261c); color: #b9bcae;
  border-bottom: 1px solid #ffffff17; font: 9px Inter,sans-serif; }
.sc-safari-controls i { width: 9px; height: 9px; border-radius: 50%; }
.sc-safari-controls i:nth-child(1){background:#ff5f57} /* fechar */
.sc-safari-controls i:nth-child(2){background:#febc2e} /* minimizar */
.sc-safari-controls i:nth-child(3){background:#28c840} /* maximizar */
.sc-media-desktop { aspect-ratio: 16 / 9; }
```
