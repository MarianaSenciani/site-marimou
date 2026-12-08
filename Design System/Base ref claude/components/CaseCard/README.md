# CaseCard

Card de projeto da home: arte com os mockups atrás, descrição breve em cima, título, métrica em destaque e "Conhecer o projeto".

É sempre a mesma estrutura. A arte tem `aspect-ratio 4/4.5`, `radius-xl`, um `✳` superdimensionado ao fundo (opacidade .1) e, por cima, os mockups do projeto (passados em `media`: um BrowserMockup com um PhoneMockup na frente). No hover o `✳` gira e cresce, o título sobe e a seta do CTA desloca. Abaixo da arte: o eyebrow (`focus`) com o índice ao lado, o título em Alexandria, a métrica em destaque com a legenda e o CTA em lima.

## Props

`CaseCardProps`: `href`, `focus`, `index`, `title`, `metric`, `metricLabel`, `cta` (padrão "Conhecer o projeto"), `media` (os mockups), `artBg` / `artInk` (paleta da arte por case).

## Montagem

Para a arte "imagem atrás com os mockups", passe em `media` um BrowserMockup (desktop 16:9) e um PhoneMockup sobrepostos, como no preview. A animação de hover já está no CSS; as paletas de case (`#dce7bd`, `#ddd3ee`, `#f0d5cf`) são por projeto, não tokens da marca.

## Código no site

Fonte: `src/portfolio/HomeSections.tsx` (`CaseCard`):

```tsx
export function CaseCard({ project: base }) {
  const project = localizeCase(base, lang);
  return <a className={`curated-case curated-case-editorial case-${project.color}`} href={`/projetos/${project.id}`}>
    <div className="curated-case-art">
      <img src={`/assets/project-covers/${project.id}-editorial.png`} alt="" loading="lazy"/>
      <ProjectHover id={project.id}/>
    </div>
    <div className="curated-case-copy">
      <div className="case-editorial-meta">
        <p className="case-focus">{project.category}</p>
        <span>{String(caseStudies.findIndex(i => i.id === project.id) + 1).padStart(2,'0')}</span>
      </div>
      <h3>{project.titleLines.map(line => <span className="case-title-line" key={line}>{line}</span>)}</h3>
      <div className="case-outcome"><strong>{project.metric}</strong><span>{project.metricLabel}</span></div>
      <span className="case-card-cta">Conhecer o projeto<ArrowUpRight size={16}/></span>
    </div>
  </a>;
}
```

Os mockups atrás vêm de `ProjectHover.tsx`, que posiciona um `hover-tablet` e um `hover-phone` (com `AndroidStatus` e vídeo) por case.
