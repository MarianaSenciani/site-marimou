# SiteHeader

Header do site com dois estados de comportamento e uma versão mobile.

O header é `sticky` no topo (`z-index: 40`) e troca de estado conforme a rolagem. O gatilho real é `scrollY > 48`.

## Estados

- **Flutuante** (topo): largura total, fundo transparente, sem sombra, cantos retos. É o repouso, encostado na borda superior.
- **Fixado** (`pinned`, ao rolar): a barra descola 12px do topo e vira uma cápsula, com `surface` a 92% + `backdrop-filter: blur(16px)`, `radius 16px` e sombra `0 8px 28px #0002`. Transição de `.25s` em fundo, sombra e posição.
- **Mobile** (`compact`): abaixo de 800px o nav some e dá lugar a um gatilho (menu/X) que abre um painel em `surface`, `radius 16px`, com os links (seta ao lado) e as ações. Abaixo de 600px o header cresce para duas linhas.

## Props

`SiteHeaderProps`: `pinned`, `compact`, `open`, `onToggle`, `items` (`{label, href, current}`), `cta`, `homeHref`. Sem `cta`, usa o botão "Baixar currículo".

## Código no site

Fonte: `src/portfolio/HeaderMenu.tsx`. O estado vem de um listener de scroll:

```tsx
const [scrolled, setScrolled] = useState(false);
useEffect(() => {
  const scroll = () => setScrolled(scrollY > 48);
  scroll();
  window.addEventListener('scroll', scroll, { passive: true });
  return () => window.removeEventListener('scroll', scroll);
}, []);

return <header ref={ref} className={`experience-header wrap ${scrolled ? 'is-scrolled' : ''}`}>
  <div className="header-full">
    <a href="/" className="wordmark">mari<span>mou</span><i>✳</i></a>
    <nav className="experience-nav">
      <a href="/projetos" aria-current={path.startsWith('/projetos') ? 'page' : undefined}>Projetos</a>
      <a href="/sobre" aria-current={path === '/sobre' ? 'page' : undefined}>Sobre mim</a>
      <a href="/#contato" onClick={handleContactClick}>Contato</a>
    </nav>
    <div className="experience-header-actions">{controls(false)}</div>
  </div>
  <div className={`compact-menu ${menu ? 'is-open' : ''}`}>
    <button className="compact-menu-trigger" aria-expanded={menu} onClick={() => setMenu(!menu)}>
      {menu ? <X size={21}/> : <Menu size={21}/>}
    </button>
    <div id="compact-navigation" className="compact-menu-panel" {...(!menu ? { inert: '' } : {})}>
      {/* links + controls */}
    </div>
  </div>
</header>;
```

CSS dos dois estados (`experience.css`):

```css
.experience-header { height: 66px; position: sticky; top: 0; z-index: 40;
  display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 25px;
  transition: background .25s, box-shadow .25s, top .25s, padding .25s; }
.experience-header.is-scrolled { top: 12px; border-radius: 16px; padding: 0 22px;
  background: color-mix(in srgb, var(--surface) 92%, transparent);
  backdrop-filter: blur(16px); box-shadow: 0 8px 28px #0002; }
```
