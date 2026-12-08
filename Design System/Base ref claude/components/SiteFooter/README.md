# SiteFooter

Footer do site: marca com a chamada, colunas de links e a linha de copyright.

Fica sobre `surface` com `radius-2xl`. A primeira célula traz o wordmark e um "Vamos conversar?" em Alexandria; as colunas seguintes listam seções e redes (links externos ganham a seta). A linha de baixo atravessa a largura toda com o copyright.

## Props

`SiteFooterProps`: `headline`, `columns` (`{title, links:[{label, href, external}]}`), `copyright`, `homeHref`. Os defaults reproduzem o rodapé atual.

## Código no site

Fonte: `src/portfolio/SiteChrome.tsx` (`SiteFooter`):

```tsx
export function SiteFooter() {
  const { t } = useExperience();
  return <footer className="site-footer restored-footer"><div className="wrap footer-wireframe-grid">
    <div className="footer-brand">
      <a href="/" className="wordmark">mari<span>mou</span><i>✳</i></a>
      <h2>{t('Vamos conversar?','Let’s talk?','¿Conversamos?')}</h2>
    </div>
    <nav className="footer-column"><strong>Explorar</strong>
      <a href="/">Home</a><a href="/projetos">Projetos</a><a href="/sobre">Sobre mim</a></nav>
    <nav className="footer-column"><strong>Contato e redes</strong>
      <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn<ArrowUpRight size={15}/></a>
      <a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp<ArrowUpRight size={15}/></a>
      <a href={email} target="_blank" rel="noreferrer">E-mail<ArrowUpRight size={15}/></a></nav>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Mariana Senciani</span></div>
  </div></footer>;
}
```
