import { lwsaContent, brandPath } from '../src/portfolio/lwsa-content.ts';

// Add a readable Portuguese version only on direct requests to the case.
// The normal React entry point and the HTML for other routes stay unchanged.
function renderReadingCopy() {
  const data = lwsaContent(pt => pt);
  const { hero, choice, system, evolution } = data;
  const paragraphs = items => items.filter(Boolean).map(item => `<p>${item}</p>`).join('');
  const pairs = items => items.map(([title, text]) => `<h3>${title}</h3><p>${text}</p>`).join('');
  const image = (src, alt) => `<img loading="lazy" src="${src}" alt="${alt}">`;
  const sections = [
    data.phases.map(phase => `<h3>${phase.when ? phase.when + ' ·' : ''} ${phase.title}</h3>` + paragraphs([phase.description, ...phase.steps])).join(''),
    pairs(data.management),
    image('/assets/cases/lwsa/brand/ecossistema.jpg', 'Marcas do grupo LWSA'),
    pairs(data.criteria) + paragraphs([choice.title, data.badge, choice.steps.join(' → '), choice.caption, ...choice.pros, data.quote.join('')]),
    paragraphs([evolution.title, evolution.description, ...evolution.captions]) + image(brandPath+'trio.svg','Os três W'),
    paragraphs(Object.values(system)) + image(brandPath+'seg.svg',system.logo),
    data.photos.map(p => image(p.image,p.phrase) + paragraphs([p.phrase])).join('') +
      pairs([[data.showcase.title,data.showcase.intro]]) +
      paragraphs(['Reunião on-line', 'Capa do LinkedIn', 'Wallpaper', 'Nas ruas', 'Cadernos e pôsteres', 'Telas e redes']),
    data.press.map(p => `<p>${p.outlet} ${p.date || ''} · <a href="${p.url}" target="_blank" rel="noreferrer">${p.title}</a></p>`).join(''),
  ];
  return `<noscript>
    <style>
      .lw-reading{background:var(--mm-ink,Canvas);color:var(--mm-ivory,CanvasText);padding:5%;font:100%/1.6 Inter,sans-serif;min-height:100vh}
      .lw-reading :is(h1,h2,h3,a){color:var(--mm-lime,LinkText);font-family:Alexandria,sans-serif;margin-block:1em}
      .lw-reading h1{font-size:2em}.lw-reading h2{font-size:1.6em}.lw-reading h3{font-size:1.25em}
      .lw-reading img{display:block;width:min(100%,680px);background:var(--mm-ink,MidnightBlue);margin-block:1em}
    </style>
    <main class="lw-reading"><a href="/projetos">Todos os projetos</a>
      <p>${hero.name}</p><h1>${hero.title}</h1><p>${hero.subtitle}</p>
      ${pairs(hero.highlights)}${image('/assets/cases/lwsa/team.jpg','Uma marca construída em equipe.')}
      ${pairs(data.facts)}${pairs([['Desafio',hero.challenge],['Minha contribuição',hero.contribution],['Caminho escolhido',hero.approach]])}
      ${data.chapters.map((c,i) => `<section id="${c.id}"><p>0${i+1} - ${c.label}</p><h2>${c.title}</h2><p>${c.intro}</p>${sections[i]}</section>`).join('')}
      <h2>O que eu levo deste projeto</h2>${paragraphs([data.lead, ...data.takeaways])}
      <a href="/projetos/livo">Próximo case · LIVO</a>
    </main></noscript>`;
}

export function lwsaFallback() {
  const inject = html => html.replace('</body>', renderReadingCopy() + '</body>');
  return {
    name: 'lwsa-reading-copy',
    enforce: 'post',
    transformIndexHtml(html, context) {
      if (context.originalUrl?.split('?')[0].replace(/\/$/, '') === '/projetos/lwsa') return inject(html);
    },
    generateBundle(_, bundle) {
      this.emitFile({ type: 'asset', fileName: 'lwsa.html', source: inject(bundle['index.html'].source) });
    },
  };
}
