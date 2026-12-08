# PhoneMockup

Mockup de celular Android único, o mesmo em todo o site, para não divergir.

É o shell que o site chama de "One Android shell across project previews". Moldura `aspect-ratio 9/19.5`, borda `3px #20241a`, raio ligado ao token (`radius-lg`, ≈ os 14px do site) e fundo `#10130e`. No topo, a status bar: `9:41` com sino à esquerda, furo de câmera central, sinal + wifi + bateria à direita. A tela entra por `src` (imagem) ou por `children`.

Sempre que você pedir "um celular", é este. O raio segue o token para bater com o resto do sistema.

## Props

`PhoneMockupProps`: `src` + `alt`, ou `children` (conteúdo próprio da tela).

## Código no site

Fonte: `src/portfolio/AndroidStatus.tsx` + `src/portfolio/android-device.css`.

```tsx
export function AndroidStatus() {
  return <div className="android-status" aria-hidden="true">
    <span>9:41 <Bell /></span><i /><span><Signal /><Wifi /><BatteryFull /></span>
  </div>;
}
```

```css
/* One Android shell across project previews and the contact conversation. */
.sc-phone, .hover-phone, .lv-android-screen {
  aspect-ratio: 9/19.5; box-sizing: border-box;
  border: 3px solid #20241a; border-radius: 14px; padding: 1px;
  background: #10130e; box-shadow: 0 0 0 1px #ffffff24, 0 16px 32px #0005;
  overflow: hidden; display: flex; flex-direction: column;
}
.android-status {
  display: flex; align-items: center; justify-content: space-between;
  width: 100%; height: 22px; padding: 0 8px; background: #1b1d15; color: #f2f1e8;
  border-radius: 10px 10px 0 0; font: 600 9px/1 Inter, sans-serif; z-index: 3;
}
.android-status > i { /* furo da câmera */
  position: absolute; left: 50%; top: 50%; transform: translate(-50%,-50%);
  width: 6px; height: 6px; border-radius: 50%; background: #090b08; box-shadow: 0 0 0 1px #58604a;
}
```
