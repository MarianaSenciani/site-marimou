import { ArrowRight } from './ds-icons';
import { Reveal } from '@/components/ui/reveal';
import { useExperience } from './experience-context';
import { LwsaEcosystem } from './LwsaEcosystem';

type Opening = { summary: string; highlights: string[][] };

/** Opening summary and highlights for the curated cases, in the active language. */
export function useCaseOpening(id: string): Opening | undefined {
  const { t } = useExperience();
  const openings: Record<string, Opening> = {
    lwsa: {
      summary: t(
        'Conduzi a direção visual da evolução de Locaweb Company para LWSA e as aprovações com as partes interessadas. Com Relações Públicas, pesquisei o posicionamento desejado e participei do benchmarking que orientou a marca.',
        'I led the visual direction for the evolution from Locaweb Company to LWSA, as well as the approvals with stakeholders. With Public Relations, I researched the desired positioning and took part in the benchmarking that guided the brand.',
        'Conduje la dirección visual de la evolución de Locaweb Company a LWSA y las aprobaciones con las partes interesadas. Con Relaciones Públicas, investigué el posicionamiento deseado y participé en el benchmarking que orientó la marca.'),
      highlights: [
        [t('Pesquisa com RP', 'Research with PR', 'Investigación con RR. PP.'), t('Entendimento do posicionamento desejado para a nova fase.', 'Understanding the desired positioning for the new phase.', 'Comprensión del posicionamiento deseado para la nueva etapa.')],
        [t('Direção visual', 'Visual direction', 'Dirección visual'), t('Desenvolvimento e aprovação com stakeholders.', 'Development and approval with stakeholders.', 'Desarrollo y aprobación con stakeholders.')],
        [t('Repercussão pública', 'Public coverage', 'Repercusión pública'), t('Mudança de marca noticiada por veículos de negócios.', 'Rebrand reported by business media.', 'Cambio de marca difundido por medios de negocios.')],
      ],
    },
    livo: {
      summary: t(
        'Analisei a jornada de compra, participei de testes assistidos e redesenhei telas ligadas aos problemas encontrados. As mudanças envolveram organização das categorias, nomenclatura de cores e clareza até a finalização.',
        'I analyzed the purchase journey, took part in assisted tests, and redesigned screens tied to the problems found. The changes involved organizing categories, naming colors, and improving clarity through to checkout.',
        'Analicé el recorrido de compra, participé en pruebas asistidas y rediseñé pantallas vinculadas a los problemas encontrados. Los cambios incluyeron la organización de las categorías, la nomenclatura de los colores y la claridad hasta la finalización.'),
      highlights: [
        ['42% → 20%', t('Abandono de carrinho: queda de 22 pontos percentuais.', 'Cart abandonment: a drop of 22 percentage points.', 'Abandono de carrito: caída de 22 puntos porcentuales.')],
        [t('2 pontos de saída', '2 exit points', '2 puntos de salida'), t('Após adicionar ao carrinho e durante o checkout.', 'After adding to the cart and during checkout.', 'Después de agregar al carrito y durante el checkout.')],
        [t('Heurística + testes', 'Heuristics + testing', 'Heurística + pruebas'), t('Diagnóstico do fluxo antes das mudanças visuais.', 'Flow diagnosis before the visual changes.', 'Diagnóstico del flujo antes de los cambios visuales.')],
      ],
    },
  };
  return openings[id];
}

function Cards({ items }: { items: string[][] }) {
  return <div className="case-insight-grid">{items.map(([title, body], i) => <Reveal key={i} delay={i * .06}><article className="case-insight-card"><span>0{i + 1}</span><h3>{title}</h3><p>{body}</p></article></Reveal>)}</div>;
}

function Artifact({ title, caption }: { title: string; caption: string }) {
  const { t } = useExperience();
  return <div className="case-artifact-placeholder"><span aria-hidden="true">✳</span><strong>{title}</strong><p>{caption}</p><small>{t('Artefato visual em curadoria', 'Visual artifact being curated', 'Artefacto visual en curaduría')}</small></div>;
}

export function CaseSectionDetails({ id, chapter }: { id: string; chapter: number }) {
  const { t } = useExperience();
  if (id === 'lwsa') return <div className="case-section-details">
    {chapter === 0 && <LwsaEcosystem />}
    {chapter === 1 && <Cards items={[
      [t('O que comunicar', 'What to communicate', 'Qué comunicar'), t('Entender o posicionamento desejado no contexto de expansão.', 'Understanding the desired positioning in the context of expansion.', 'Entender el posicionamiento deseado en el contexto de expansión.')],
      [t('O que comparar', 'What to compare', 'Qué comparar'), t('Pesquisa de benchmarking realizada em conjunto com Relações Públicas.', 'Benchmarking research carried out together with Public Relations.', 'Investigación de benchmarking realizada en conjunto con Relaciones Públicas.')],
      [t('O que aprovar', 'What to approve', 'Qué aprobar'), t('Alinhamento com as partes interessadas ao longo da direção visual.', 'Alignment with stakeholders throughout the visual direction.', 'Alineación con las partes interesadas a lo largo de la dirección visual.')],
    ]}/>}
    {chapter === 2 && <><Cards items={[
      [t('Critério de marca', 'Brand criterion', 'Criterio de marca'), t('Conectar o posicionamento desejado às escolhas de identidade.', 'Connecting the desired positioning to identity choices.', 'Conectar el posicionamiento deseado con las decisiones de identidad.')],
      [t('Alinhamento', 'Alignment', 'Alineación'), t('Conduzir a direção visual e as aprovações com stakeholders.', 'Leading the visual direction and approvals with stakeholders.', 'Conducir la dirección visual y las aprobaciones con stakeholders.')],
      [t('Aplicações', 'Applications', 'Aplicaciones'), t('Materiais corporativos e pontos de contato digitais. Exemplos autorizados em seleção.', 'Corporate materials and digital touchpoints. Authorized examples being selected.', 'Materiales corporativos y puntos de contacto digitales. Ejemplos autorizados en selección.')],
    ]}/></>}
    {chapter === 3 && <Cards items={[
      [t('Lançamento', 'Launch', 'Lanzamiento'), t('A marca passou a representar publicamente o grupo em sua nova fase.', 'The brand began publicly representing the group in its new phase.', 'La marca pasó a representar públicamente al grupo en su nueva etapa.')],
      [t('Repercussão', 'Coverage', 'Repercusión'), t('A mudança foi noticiada em veículos de negócios, incluindo o InvestNews.', 'The change was reported by business media, including InvestNews.', 'El cambio fue difundido por medios de negocios, incluido InvestNews.')],
      [t('Leitura do resultado', 'Reading the result', 'Lectura del resultado'), t('A repercussão da marca não implica atribuir resultados financeiros ao design.', 'Coverage of the brand does not imply attributing financial results to design.', 'La repercusión de la marca no implica atribuir resultados financieros al diseño.')],
    ]}/>}
  </div>;
  return <div className="case-section-details">
    {chapter === 0 && <div className="purchase-flow">{[
      ['Home', t('Entrada e navegação', 'Entry and navigation', 'Entrada y navegación')],
      [t('Coleções', 'Collections', 'Colecciones'), t('Encontrar o item', 'Find the item', 'Encontrar el artículo')],
      [t('Produto', 'Product', 'Producto'), t('Escolher variação', 'Choose a variant', 'Elegir variante')],
      [t('Carrinho', 'Cart', 'Carrito'), t('Primeiro ponto de saída', 'First exit point', 'Primer punto de salida')],
      ['Checkout', t('Segundo ponto de saída', 'Second exit point', 'Segundo punto de salida')],
      [t('Compra', 'Purchase', 'Compra'), t('Objetivo da jornada', 'Goal of the journey', 'Objetivo del recorrido')],
    ].map(([title, body], i) => <article className={i === 3 || i === 4 ? 'friction-step' : ''} key={i}><span>0{i + 1}</span><h3>{title}</h3><p>{body}</p><ArrowRight aria-hidden="true"/></article>)}</div>}
    {chapter === 1 && <><Cards items={[
      [t('Seções misturadas', 'Mixed sections', 'Secciones mezcladas'), t('Óculos de grau, sol, campanhas e outlet sem separação suficiente.', 'Prescription glasses, sunglasses, campaigns, and outlet without enough separation.', 'Anteojos recetados, de sol, campañas y outlet sin suficiente separación.')],
      [t('Cores e SKUs', 'Colors and SKUs', 'Colores y SKU'), t('Nomes inconsistentes e variações que nem sempre correspondiam à escolha.', 'Inconsistent names and variants that did not always match the selection.', 'Nombres inconsistentes y variantes que no siempre correspondían a la elección.')],
      [t('Compra interrompida', 'Interrupted purchase', 'Compra interrumpida'), t('Pontos da jornada em que compreensão e confiança caíam antes da conclusão.', 'Points in the journey where understanding and trust dropped before completion.', 'Puntos del recorrido en los que la comprensión y la confianza caían antes de la conclusión.')],
    ]}/><Artifact title={t('Auditoria heurística anotada', 'Annotated heuristic audit', 'Auditoría heurística anotada')} caption={t('Problema → evidência observada → prioridade → tela afetada. Registros publicáveis em curadoria.', 'Problem → observed evidence → priority → affected screen. Publishable records being curated.', 'Problema → evidencia observada → prioridad → pantalla afectada. Registros publicables en curaduría.')}/></>}
    {chapter === 2 && <div className="case-comparison">{[
      [t('Antes / fricções', 'Before / friction', 'Antes / fricciones'), [
        t('Produtos e campanhas misturados.', 'Products and campaigns mixed together.', 'Productos y campañas mezclados.'),
        t('Rótulos de cores sem consistência.', 'Inconsistent color labels.', 'Etiquetas de colores sin consistencia.'),
        t('Seleção que podia exibir outra cor.', 'A selection that could show another color.', 'Una selección que podía mostrar otro color.')]],
      [t('Depois / decisões', 'After / decisions', 'Después / decisiones'), [
        t('Seções de produto e campanha separadas.', 'Product and campaign sections separated.', 'Secciones de producto y campaña separadas.'),
        t('Famílias de cor e labels organizados.', 'Color families and labels organized.', 'Familias de color y etiquetas organizadas.'),
        t('Interface e conteúdo ajustados à oferta.', 'Interface and content adjusted to the offer.', 'Interfaz y contenido ajustados a la oferta.')]],
    ].map(([title, items], i) => <article key={i}><h3>{title as string}</h3><ul>{(items as string[]).map((text, j) => <li key={j}>{text}</li>)}</ul></article>)}</div>}
    {chapter === 3 && <Cards items={[
      [t('O indicador', 'The metric', 'El indicador'), t('Pessoas que adicionaram itens ao carrinho e não concluíram a compra.', 'People who added items to the cart and did not complete the purchase.', 'Personas que agregaron artículos al carrito y no concluyeron la compra.')],
      [t('A variação', 'The change', 'La variación'), t('De 42% para 20%, uma queda de 22 pontos percentuais no abandono.', 'From 42% to 20%, a drop of 22 percentage points in abandonment.', 'De 42% a 20%, una caída de 22 puntos porcentuales en el abandono.')],
      [t('O que o case explica', 'What the case explains', 'Qué explica el caso'), t('Como auditoria e testes orientaram mudanças no caminho até a compra.', 'How audit and testing guided changes along the path to purchase.', 'Cómo la auditoría y las pruebas orientaron cambios en el camino hasta la compra.')],
    ]}/>}
  </div>;
}
