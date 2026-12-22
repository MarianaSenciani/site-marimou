// Public case copy only. See case-sicredi-centro-norte/case.json for the original brief.
export function sicrediContent(t: (pt: string, en: string, es: string) => string) {
  return {
    hero: {
      title: t(
        "Explicar crédito no lugar certo: das redes sociais para uma página própria.",
        "Explaining credit in the right place: from social media to a dedicated page.",
        "Explicar el crédito en el lugar adecuado: de las redes sociales a una página propia.",
      ),
      subtitle: t(
        "Entre fevereiro e setembro de 2025, atuei como Product Designer do projeto, do discovery ao acompanhamento das páginas no ar. As entrevistas mudaram a estratégia: em vez de concentrar tudo nas redes sociais, criamos landing pages dedicadas para cada campanha.",
        "From February to September 2025, I worked as the project’s Product Designer, from discovery to monitoring the live pages. The interviews changed our strategy: instead of relying entirely on social media, we created a dedicated landing page for each campaign.",
        "Entre febrero y septiembre de 2025 trabajé como Product Designer del proyecto, desde el discovery hasta el seguimiento de las páginas publicadas. Las entrevistas cambiaron la estrategia: en lugar de concentrarlo todo en redes sociales, creamos landing pages específicas para cada campaña.",
      ),
      challenge: t(
        "Descobrir qual formato funcionaria melhor para explicar produtos financeiros a um público com hábitos digitais diferentes dos que imaginávamos no início.",
        "Discover which format would work best to explain financial products to an audience with digital habits different from what we imagined at the start.",
        "Descubrir qué formato funcionaría mejor para explicar productos financieros a un público con hábitos digitales distintos de los que imaginábamos al inicio.",
      ),
      contribution: t(
        "Criei o roteiro das entrevistas, fiz a síntese do discovery, as personas e a jornada, e conduzi o produto final: do wireframe à validação dos protótipos e ao handoff, com o design das quatro landing pages. Fiz também o QA no deploy.",
        "I wrote the interview guide, synthesized our discovery findings, and developed the personas and journey map. I led the design of all four landing pages from wireframes through prototype validation and handoff, and handled QA at launch.",
        "Creé el guion de las entrevistas, sinteticé los hallazgos del discovery, elaboré las personas y el mapa de la experiencia y dirigí el diseño de las cuatro landing pages, desde los wireframes hasta la validación de prototipos y la entrega. También hice el control de calidad en el despliegue.",
      ),
      approach: t(
        "A pesquisa mostrou que a rede social funcionava melhor para atrair. A explicação precisava acontecer em uma página própria, com mais contexto e caminhos claros para continuar.",
        "The research showed that social media worked best for attracting people. The explanation needed to happen on a page of its own, with more context and clear paths to continue.",
        "La investigación mostró que la red social funcionaba mejor para atraer. La explicación necesitaba ocurrir en una página propia, con más contexto y caminos claros para continuar.",
      ),
    },
    facts: [
      "Product Designer",
      t(
        "2025 · fevereiro a setembro",
        "2025 · February to September",
        "2025 · febrero a septiembre",
      ),
      "Web / Mobile",
      t(
        "Research, síntese, jornada, UI, otimização e QA no deploy",
        "Research, synthesis, journey mapping, UI, optimization and QA at launch",
        "Investigación, síntesis, recorrido, UI, optimización y QA en el despliegue",
      ),
      t(
        "7 pessoas: 3 de estratégia, 1 dev, 1 mídia, 1 redação e eu em produto",
        "7 people: 3 in strategy, 1 developer, 1 media specialist, 1 copywriter and me in product",
        "7 personas: 3 de estrategia, 1 de desarrollo, 1 de medios, 1 de redacción y yo en producto",
      ),
    ],
    chapters: [
      {label: "Roadmap", id: "roadmap"},
      {label: t("Pesquisa", "Research", "Investigación"), id: "pesquisa"},
      {label: t("Estratégia", "Strategy", "Estrategia"), id: "estrategia"},
      {label: t("Estrutura", "Structure", "Estructura"), id: "estrutura"},
      {label: t("Campanhas", "Campaigns", "Campañas"), id: "campanhas"},
      {label: "Mobile", id: "mobile"},
      {label: t("Ajustes", "Adjustments", "Ajustes"), id: "ajustes"},
      {label: t("Impacto", "Impact", "Impacto"), id: "impacto"},
    ],
    roadmap: {
      title: t("De fevereiro a setembro, três fases.", "Three phases from February to September.", "De febrero a septiembre, tres fases."),
      intro: t(
        "O primeiro mês foi dedicado a entender o comportamento das pessoas. No segundo, transformamos os aprendizados em páginas. A partir de abril, colocamos a solução no ar e acompanhamos o uso até setembro, ajustando o que fosse necessário.",
        "We spent the first month understanding people’s behavior. In the second, we turned those findings into pages. In April, we launched the pages and monitored usage through September, making adjustments as needed.",
        "El primer mes se dedicó a entender el comportamiento de las personas. En el segundo, convertimos los aprendizajes en páginas. En abril lanzamos la solución y seguimos su uso hasta septiembre, haciendo los ajustes necesarios.",
      ),
      phases: [
        {
          when: t("Fevereiro", "February", "Febrero"),
          title: t("Pesquisa e síntese", "Research and synthesis", "Investigación y síntesis"),
          description: t(
            "Coleta, leitura dos padrões e definição do caminho.",
            "Data collection, reading the patterns, and defining the path.",
            "Recolección de datos, lectura de los patrones y definición del camino.",
          ),
          steps: [
            t("Planejamento da pesquisa", "Research planning", "Planificación de la investigación"),
            t("Roteiro de entrevistas", "Interview script", "Guion de entrevistas"),
            t("Entrevistas e pesquisa de campo", "Interviews and field research", "Entrevistas e investigación de campo"),
            t("Síntese dos dados", "Data synthesis", "Síntesis de los datos"),
            t("Personas + jornada", "Personas + journey", "Personas + journey"),
          ],
        },
        {
          when: t("Março", "March", "Marzo"),
          title: t("Estrutura e design", "Structure and design", "Estructura y diseño"),
          description: t(
            "Definição do canal, arquitetura e construção das experiências.",
            "Defining the channel, the architecture, and building the experiences.",
            "Definición del canal, la arquitectura y construcción de las experiencias.",
          ),
          steps: [
            t("Decisão de canal", "Channel decision", "Decisión de canal"),
            t("Arquitetura + storytelling", "Architecture + storytelling", "Arquitectura + storytelling"),
            "UI Design",
            t("Quatro landing pages", "Four landing pages", "Cuatro landing pages"),
            t("Validação dos protótipos e handoff", "Prototype validation and handoff", "Validación de prototipos y entrega"),
          ],
        },
        {
          when: t("Abril a setembro", "April to September", "Abril a septiembre"),
          title: t("Acompanhamento", "Monitoring", "Seguimiento"),
          description: t(
            "Leitura do comportamento e ajustes contínuos.",
            "Reading behavior and making continuous adjustments.",
            "Lectura del comportamiento y ajustes continuos.",
          ),
          steps: [
            t("Lançamento e QA no deploy (abril)", "Launch and QA in April", "Lanzamiento y QA en abril"),
            t("Teste de dois meses com mídia paga", "Two-month paid media test", "Prueba de dos meses con medios de pago"),
            t("Ajuste de ordem e cor com base nos dados", "Data-informed changes to content order and color", "Ajustes de orden y color según los datos"),
            t("Dados consolidados um mês depois", "Consolidated data one month later", "Datos consolidados un mes después"),
            t("No ar até setembro, sem manutenção", "Live until September without maintenance", "En línea hasta septiembre, sin mantenimiento"),
          ],
        },
      ],
    },
    research: {
      title: t(
        "No começo, a aposta era usar as redes sociais como principal canal.",
        "At the beginning, the bet was to use social media as the main channel.",
        "Al principio, la apuesta era usar las redes sociales como canal principal.",
      ),
      intro: t(
        "O projeto começou junto aos times de design e mídia paga. A ideia era usar banners, posts e vídeos curtos para apresentar as ofertas e levar as pessoas direto para o atendimento. Esse mesmo canal também funcionaria para explicar produtos financeiros com mais detalhes?",
        "The project began with the design and paid media teams. We planned to use banners, posts and short videos to introduce offers and send people straight to customer service. Would the same channel work for explaining financial products in more detail?",
        "El proyecto empezó con los equipos de diseño y medios de pago. La idea era usar banners, publicaciones y vídeos cortos para presentar ofertas y llevar a las personas directamente a atención al cliente. ¿Serviría ese mismo canal para explicar los productos financieros con más detalle?",
      ),
      method: t(
        "Pesquisa de campo feita por três pessoas de estratégia em Rio Branco, Macapá, Manaus e Belém, junto com desk research. Eu escrevi o roteiro e fiz a síntese do discovery.",
        "Three strategists conducted field research in Rio Branco, Macapá, Manaus and Belém alongside desk research. I wrote the interview guide and synthesized the findings.",
        "Tres personas de estrategia hicieron la investigación de campo en Rio Branco, Macapá, Manaus y Belém, junto con investigación documental. Escribí el guion y sinteticé los hallazgos del discovery.",
      ),
      participants: t(
        "150 entrevistas: clientes, colaboradores do Sicredi e moradores da região, incluindo comerciantes, freelancers e pequenos empreendedores",
        "150 interviews: customers, Sicredi employees and local residents, including retailers, freelancers and small business owners",
        "150 entrevistas: clientes, colaboradores de Sicredi y habitantes de la región, entre ellos comerciantes, autónomos y pequeños empresarios",
      ),
      validation: t(
        "Dados de campanha de mídia paga, em um teste de dois meses (ver Ajustes).",
        "Paid campaign data from a two-month test (see Adjustments).",
        "Datos de una campaña de pago en una prueba de dos meses (ver Ajustes).",
      ),
      insights: [
        {
          title: t(
            "Redes sociais eram vistas como entretenimento",
            "Social media was seen as entertainment",
            "Las redes sociales se veían como entretenimiento",
          ),
          body: t(
            "Quando o assunto era trabalho ou dinheiro, as pessoas diziam preferir outro tipo de ambiente para buscar informação.",
            "When the subject was work or money, people said they preferred a different kind of environment to look for information.",
            "Cuando el tema era trabajo o dinero, las personas decían preferir otro tipo de entorno para buscar información.",
          ),
        },
        {
          title: t("O conteúdo precisava ser fácil de consultar", "The content needed to be easy to consult", "El contenido tenía que ser fácil de consultar"),
          body: t(
            "Um link podia ser salvo em uma conversa com o gerente, aberto de novo depois e compartilhado com outra pessoa.",
            "A link could be saved in a conversation with the manager, opened again later, and shared with someone else.",
            "Un enlace se podía guardar en una conversación con el gerente, volver a abrirse después y compartirse con otra persona.",
          ),
        },
        {
          title: t("A ordem da informação importava", "The order of the information mattered", "El orden de la información importaba"),
          body: t(
            "Primeiro entender a oferta, depois ver o que era possível fazer e, só então, entrar nos detalhes.",
            "First understand the offer, then see what could be done, and only then get into the details.",
            "Primero entender la oferta, luego ver qué era posible hacer y, solo entonces, entrar en los detalles.",
          ),
        },
      ],
      personasHeading: {
        title: t(
          "Personas que guiaram a experiência.",
          "Personas that guided the experience.",
          "Personas que guiaron la experiencia.",
        ),
        subtitle: t(
          "Sintetizamos as entrevistas de campo em dois perfis completos que representam os públicos prioritários do projeto na região Centro-Norte.",
          "We synthesized the field interviews into two complete profiles representing the project’s priority audiences in Brazil’s North-Central region.",
          "Sintetizamos las entrevistas de campo en dos perfiles completos que representan a los públicos prioritarios del proyecto en la región Centro-Norte.",
        ),
      },
      personas: [
        {
          name: "Janice Souza",
          initials: "JS",
          photo: "persona-janice.jpg",
          profile: t(
            "Proprietária de uma loja de roupas · Centro-Norte do Brasil",
            "Clothing store owner · North-Central Region of Brazil",
            "Propietaria de una tienda de ropa · Centro-Norte de Brasil",
          ),
          quote: t(
            "Escolhi o Sicredi porque preciso de um parceiro que entende minha rotina, oferece taxas justas e soluções reais para minha empresa crescer sem complicação. Aqui, posso contar com atendimento próximo, que me apoia desde o dia a dia até a hora de buscar crédito para investir na minha loja.",
            "I chose Sicredi because I need a partner that understands my routine, offers fair rates and provides real solutions so my business can grow without complications. Here, I can count on personalized support from day-to-day cash flow to investing in my store.",
            "Elegí Sicredi porque necesito un socio que entienda mi rutina, ofrezca tasas justas y soluciones reales para que mi negocio crezca sin complicaciones. Aquí puedo contar con atención cercana desde el día a día hasta el momento de invertir en mi tienda.",
          ),
          background: t(
            "Janice Souza, 42 anos, é dona de uma loja de roupas localizada em uma cidade do Centro-Norte do Brasil. Mora em uma região que cresce junto ao agronegócio e comércio local, e vê nos serviços cooperativos uma forma mais justa e próxima de crescer. Valoriza soluções financeiras digitais, mas busca atendimento humano e especializado, especialmente quando precisa de crédito para investir ou manter o fluxo de caixa em dia.",
            "Janice Souza, 42, owns a clothing store in Brazil’s North-Central region. Living in an area boosted by agribusiness and local commerce, she sees cooperative banking as a fair and accessible way for her and her community to grow. She values digital financial solutions but seeks humanized, expert service when she needs credit or wants to keep cash flow on track.",
            "Janice Souza, de 42 años, es dueña de una tienda de ropa en el Centro-Norte de Brasil. Vive en una región impulsada por el agronegocio y el comercio local, y ve en la cooperativa una forma más justa y cercana de crecer. Valora las soluciones digitales, pero busca atención humana y especializada para invertir y mantener el flujo de caja al día.",
          ),
          demographics: [
            [t("Idade", "Age", "Edad"), "42"],
            [t("Gênero", "Gender", "Género"), t("Mulher", "Woman", "Mujer")],
            [t("Família", "Family Status", "Familia"), t("Casada", "Married", "Casada")],
            [t("Filhos", "Children", "Hijos"), "1"],
            [t("Trabalho", "Job Title", "Trabajo"), t("Empreendedora", "Entrepreneur", "Emprendedora")],
            [t("Ganhos", "Income", "Ingresos"), "R$ 25.000,00"],
          ] as [string, string][],
          goals: [
            t("Facilitar a gestão financeira da empresa com serviços bancários integrados.", "Facilitate the company’s financial management with integrated banking services.", "Facilitar la gestión financiera de la empresa con servicios bancarios integrados."),
            t("Garantir fluxo de caixa saudável, especialmente em períodos sazonais ou de expansão.", "Ensure healthy cash flow, especially during seasonal or expansion periods.", "Garantizar un flujo de caja saludable en períodos estacionales o de expansión."),
            t("Investir em melhorias do negócio (equipamentos, reforma e estoque) com taxas justas e sem burocracia.", "Invest in business improvements (equipment, renovation and inventory) with fair rates and no bureaucracy.", "Invertir en mejoras del negocio (equipos, reformas y stock) con tasas justas y sin burocracia."),
            t("Apoiar e fortalecer a comunidade local por meio de parcerias.", "Support and strengthen the local community through partnerships.", "Apoyar y fortalecer la comunidad local mediante alianzas."),
          ],
          pains: [
            t("Dificuldade de acesso a crédito com condições adequadas nos bancos tradicionais.", "Difficulty accessing credit with suitable conditions at traditional banks.", "Dificultad para acceder a crédito con condiciones adecuadas en bancos tradicionales."),
            t("Processos burocráticos para abertura de conta PJ e aquisição de máquinas de cartão/Pix.", "Bureaucratic processes for opening a business account and getting card/Pix machines.", "Procesos burocráticos para abrir cuentas empresariales y adquirir terminales de tarjeta/Pix."),
            t("Falta de atendimento humanizado e consultoria de negócios nas grandes instituições.", "Lack of personalized service and business consulting at large institutions.", "Falta de atención humanizada y consultoría de negocios en grandes instituciones."),
            t("Instabilidade do fluxo de caixa e necessidade de antecipação de recebíveis.", "Cash flow instability and the need for receivables anticipation.", "Inestabilidad del flujo de caja y necesidad de anticipación de cuentas por cobrar."),
          ],
        },
        {
          name: "João Carlos",
          initials: "JC",
          photo: "persona-joao-carlos.jpg",
          profile: t(
            "Produtor Agro · Centro-Norte do Brasil",
            "Agricultural Producer · North-Central Region of Brazil",
            "Productor Agro · Centro-Norte de Brasil",
          ),
          quote: t(
            "Como produtor rural, meu maior desafio é conciliar a tradição da terra com as demandas da modernidade. Preciso de um parceiro financeiro que entenda meu ciclo produtivo, ofereça crédito justo e soluções que me protejam dos riscos climáticos. Para mim, agilidade e atendimento próximo são tão importantes quanto a tecnologia que uso no campo.",
            "As a farmer, my biggest challenge is reconciling the traditions of the land with the demands of modernity. I need a financial partner who understands my production cycle, offers fair credit, and solutions that protect me from climate risks. For me, speed and personalized service are as important as the technology I use in the field.",
            "Como productor rural, mi mayor desafío es conciliar la tradición de la tierra con las demandas de la modernidad. Necesito un socio financiero que entienda mi ciclo productivo, ofrezca crédito justo y me proteja de los riesgos climáticos. Para mí, la agilidad y la atención cercana son tan importantes como la tecnología que uso en el campo.",
          ),
          background: t(
            "João Carlos é um produtor rural experiente, com cerca de 50 anos, que cresceu em uma família tradicional do agronegócio no Centro-Norte do Brasil. Administra uma propriedade média focada em culturas como soja, milho e pecuária. Com familiaridade moderada com tecnologia agrícola, busca modernizar sua produção e proteger o negócio contra riscos climáticos com atendimento próximo, ágil e flexível.",
            "João Carlos is an experienced rural producer, about 50 years old, who grew up in a traditional agribusiness family in Brazil’s North-Central region. He manages a medium-sized farm focused on soybean, corn and livestock. With moderate familiarity with agricultural technology, he seeks to modernize production and protect against climate risks with close, agile financial service.",
            "João Carlos es un productor rural con experiencia, de unos 50 años, que creció en una familia tradicional del agronegocio en el Centro-Norte de Brasil. Administra una propiedad mediana enfocada en soja, maíz y ganadería. Con familiaridad moderada con la tecnología agrícola, busca modernizar su producción con atención cercana, ágil y flexible.",
          ),
          demographics: [
            [t("Idade", "Age", "Edad"), "50"],
            [t("Gênero", "Gender", "Género"), t("Homem", "Man", "Hombre")],
            [t("Família", "Family Status", "Familia"), t("Casado", "Married", "Casado")],
            [t("Filhos", "Children", "Hijos"), "3"],
            [t("Trabalho", "Job Title", "Trabajo"), t("Produtor Agro", "Agricultural Producer", "Productor Agro")],
            [t("Ganhos", "Income", "Ingresos"), "R$ 10.000,00"],
          ] as [string, string][],
          goals: [
            t("Acessar linhas de crédito com taxas competitivas e condições adaptadas ao ciclo agrícola.", "Access credit lines with competitive rates and conditions adapted to the production cycle.", "Acceder a líneas de crédito con tasas competitivas y condiciones adaptadas al ciclo agrícola."),
            t("Modernizar a propriedade investindo em tecnologia para aumentar produtividade e eficiência.", "Modernize the farm by investing in technology to increase productivity and efficiency.", "Modernizar la propiedad invirtiendo en tecnología para aumentar productividad y eficiencia."),
            t("Proteger a produção contra riscos climáticos e oscilações de mercado com seguros eficazes.", "Protect production against climate risks and market fluctuations with effective insurance.", "Proteger la producción frente a riesgos climáticos y variaciones del mercado con seguros eficaces."),
            t("Simplificar a gestão financeira por meio de soluções digitais ágeis e acessíveis.", "Simplify financial management through agile and accessible digital solutions.", "Simplificar la gestión financiera mediante soluciones digitales ágiles y accesibles."),
          ],
          pains: [
            t("Enfrenta burocracia e lentidão nos processos de crédito e financiamento em bancos tradicionais.", "Faces bureaucracy and slowness in credit and financing processes at traditional banks.", "Enfrenta burocracia y lentitud en los procesos de crédito y financiación en bancos tradicionales."),
            t("Dificuldade em encontrar produtos financeiros flexíveis para o ciclo agrícola local.", "Difficulty finding flexible financial products tailored to the local agricultural cycle.", "Dificultad para encontrar productos financieros flexibles para el ciclo agrícola local."),
            t("Insegurança frente a eventos climáticos adversos e variações bruscas no preço dos produtos.", "Insecurity regarding adverse climate events and sharp shifts in commodity prices.", "Inseguridad frente a eventos climáticos adversos y variaciones bruscas en los precios."),
            t("Falta de suporte e orientação financeira personalizada para decisões estratégicas.", "Lack of personalized financial support and guidance for strategic decisions.", "Falta de soporte y orientación financiera personalizada para decisiones estratégicas."),
          ],
        },
      ],
      callout: t(
        "As entrevistas mudaram o rumo do projeto.",
        "The interviews changed the direction of the project.",
        "Las entrevistas cambiaron el rumbo del proyecto.",
      ),
    },
    quote: t(
      "A rede social continuaria importante para atrair. A explicação, porém, precisava acontecer em outro lugar.",
      "Social media would still attract people. The explanation, however, needed a different setting.",
      "Las redes sociales seguirían siendo importantes para atraer. La explicación, sin embargo, necesitaba otro lugar.",
    ),
    accents: [t("explicação", "explanation", "explicación"), t("outro", "different", "otro"), t("lugar", "setting", "lugar")],
    quoteSegments: [
      { text: t("A rede social continuaria importante para atrair. A ", "Social media would still attract people. The ", "Las redes sociales seguirían siendo importantes para atraer. La ") },
      { text: t("explicação", "explanation", "explicación"), highlight: true },
      { text: t(", porém, precisava acontecer em ", ", however, needed a ", ", sin embargo, necesitaba ") },
      { text: t("outro lugar", "different setting", "otro lugar"), highlight: true },
      { text: "." },
    ],
    strategy: {
      title: t("Landing pages dedicadas para cada campanha.", "A dedicated landing page for each campaign.", "Landing pages específicas para cada campaña."),
      intro: t(
        "Com esse aprendizado, passamos a trabalhar também com o time de tecnologia. A proposta foi criar páginas dedicadas para cada campanha, com contexto suficiente para a pessoa entender a oferta antes de falar com o atendimento.",
        "With this learning, we also began working with the tech team. The proposal was to create dedicated pages for each campaign, with enough context for people to understand the offer before talking to customer service.",
        "Con este aprendizaje, empezamos a trabajar también con el equipo de tecnología. La propuesta fue crear páginas dedicadas para cada campaña, con contexto suficiente para que la persona entendiera la oferta antes de hablar con atención al cliente.",
      ),
      options: [
        {
          title: t("Hipótese inicial", "Initial hypothesis", "Hipótesis inicial"),
          steps: [
            t("Mídia / Social", "Media / Social", "Medios / Social"),
            t("Post ou vídeo", "Post or video", "Post o video"),
            "WhatsApp",
            t("Bot genérico / dúvidas", "Generic bot / questions", "Bot genérico / dudas"),
          ],
          caption: t("Fluxo A: anúncio, WhatsApp, bot, dúvidas.", "Flow A: ad, WhatsApp, bot, questions.", "Flujo A: anuncio, WhatsApp, bot, dudas."),
          pros: [
            t(
              "Dava para medir parte do sucesso da campanha, e o contato no WhatsApp era o objetivo principal.",
              "We could measure part of the campaign’s success, and WhatsApp contact was the main goal.",
              "Se podía medir parte del éxito de la campaña y el objetivo principal era el contacto por WhatsApp.",
            ),
          ],
          cons: [
            t("A explicação não cabia no formato.", "There was no room for the explanation.", "La explicación no cabía en el formato."),
          ],
          selected: false,
        },
        {
          title: t("Direção após o discovery", "Direction after discovery", "Dirección después del discovery"),
          steps: [
            t("Instagram (mídia paga)", "Instagram (paid media)", "Instagram (publicidad de pago)"),
            t("Landing page dedicada", "Dedicated landing page", "Landing page dedicada"),
            t(
              "Benefícios + acordeão de produtos e FAQ",
              "Benefits + product accordion and FAQ",
              "Beneficios + acordeón de productos y preguntas frecuentes",
            ),
            t("Entrar em contato", "Get in touch", "Contactar"),
          ],
          caption: t(
            "Fluxo B: anúncio, landing page, benefícios, acordeão, entrar em contato.",
            "Flow B: ad, landing page, benefits, accordion, contact.",
            "Flujo B: anuncio, landing page, beneficios, acordeón, contacto.",
          ),
          pros: [
            t("Responde as dúvidas antes do WhatsApp.", "Answers questions before WhatsApp.", "Responde a las dudas antes de WhatsApp."),
            t(
              "Hospedagem barata: plano que a Sicredi já usava em todos os sites dela.",
              "Low hosting costs through the plan Sicredi already used for all its sites.",
              "Alojamiento económico con el plan que Sicredi ya usaba en todos sus sitios.",
            ),
            t(
              "Sem manutenção de abril a setembro: nenhum ajuste de texto nem erro de código.",
              "No maintenance from April to September: no copy changes or code errors.",
              "Sin mantenimiento de abril a septiembre: ningún ajuste de texto ni error de código.",
            ),
          ],
          cons: [
            t(
              "Dependia da aprovação do stakeholder para ordem e cor (ver Ajustes).",
              "Required stakeholder approval for order and color (see Adjustments).",
              "El orden y el color dependían de la aprobación del cliente (ver Ajustes).",
            ),
          ],
          selected: true,
        },
      ],
      reason: t(
        "A landing page passou a responder as dúvidas antes do WhatsApp.",
        "The landing page started answering questions before WhatsApp.",
        "La landing page pasó a responder las dudas antes del WhatsApp.",
      ),
      closing: t(
        "Em vez de mandar a pessoa direto para um bot de triagem, a página explicava o produto, respondia dúvidas frequentes e deixava mais claro qual seria o próximo passo. Uma decisão de experiência: responder às dúvidas antes de chegar ao atendimento.",
        "Instead of sending people straight to a screening bot, the page explained the product, answered common questions and clarified the next step. The design decision was to resolve questions before people reached customer service.",
        "En lugar de enviar a la persona directamente a un bot, la página explicaba el producto, respondía a las preguntas frecuentes y aclaraba el siguiente paso. La decisión de diseño fue responder a las dudas antes de llegar a atención al cliente.",
      ),
    },
    architecture: {
      title: t(
        "A estrutura seguia a forma como as pessoas diziam procurar informação.",
        "The structure followed the way people said they looked for information.",
        "La estructura seguía la forma en que las personas decían buscar información.",
      ),
      intro: t(
        "Nas entrevistas, um padrão apareceu com frequência: primeiro entender a proposta, depois descobrir o que era possível fazer e só então aprofundar os detalhes. A ordem do conteúdo faz parte da experiência.",
        "In the interviews, one pattern came up often: first understand the proposal, then find out what could be done, and only then dive into the details. The order of the content is part of the experience.",
        "En las entrevistas, apareció con frecuencia un patrón: primero entender la propuesta, luego descubrir qué era posible hacer y solo entonces profundizar en los detalles. El orden del contenido es parte de la experiencia.",
      ),
      steps: [
        {
          title: t("Atração", "Attraction", "Atracción"),
          body: t(
            "Logo no início, a pessoa precisava entender o que estava sendo oferecido e identificar rapidamente as ações disponíveis.",
            "Right at the start, people needed to understand what was being offered and quickly identify the available actions.",
            "Desde el inicio, la persona necesitaba entender qué se estaba ofreciendo e identificar rápidamente las acciones disponibles.",
          ),
        },
        {
          title: t("Benefícios", "Benefits", "Beneficios"),
          body: t(
            "Os principais diferenciais aparecem em blocos curtos e escaneáveis.",
            "The main differentiators appear in short, scannable blocks.",
            "Los principales diferenciales aparecen en bloques cortos y fáciles de escanear.",
          ),
        },
        {
          title: t("Interatividade", "Interactivity", "Interactividad"),
          body: t(
            "Acordeões e FAQ permitem aprofundar apenas o conteúdo necessário.",
            "Accordions and FAQs let people dive deeper into only the content they need.",
            "Los acordeones y las preguntas frecuentes permiten profundizar solo en el contenido necesario.",
          ),
        },
        {
          title: t("Próximo passo", "Next step", "Próximo paso"),
          body: t(
            "Depois de entender a oferta, a pessoa segue para abertura de conta ou WhatsApp.",
            "After understanding the offer, people move on to opening an account or WhatsApp.",
            "Después de entender la oferta, la persona sigue hacia la apertura de cuenta o WhatsApp.",
          ),
        },
      ],
      note: t(
        "A ordem do conteúdo faz parte da experiência.",
        "The order of the content is part of the experience.",
        "El orden del contenido es parte de la experiencia.",
      ),
    },
    campaigns: {
      title: t(
        "A mesma base, adaptada para três campanhas.",
        "The same foundation, adapted for three campaigns.",
        "La misma base, adaptada para tres campañas.",
      ),
      intro: t(
        "PJ e Agro usaram praticamente a mesma estrutura. Na campanha de Cuiabá, mantivemos a lógica de conteúdo, mas com mais liberdade visual para acompanhar o contexto esportivo.",
        "PJ and Agro used practically the same structure. In the Cuiabá campaign, we kept the content logic, but with more visual freedom to match the sports context.",
        "PJ y Agro usaron prácticamente la misma estructura. En la campaña de Cuiabá, mantuvimos la lógica de contenido, pero con más libertad visual para acompañar el contexto deportivo.",
      ),
      tabs: [
        {
          name: "PJ",
          body: t(
            "Informação financeira para pequenos e médios empreendedores.",
            "Financial information for small and medium business owners.",
            "Información financiera para pequeños y medianos emprendedores.",
          ),
          caption: t("estrutura-base", "base structure", "estructura base"),
          asset: "pj",
        },
        {
          name: "Agro",
          body: t(
            "Para quem quer alugar, comprar ou financiar maquinário, contratar seguro de equipamento e investir.",
            "For people looking to rent, buy or finance machinery, insure equipment and invest.",
            "Para quienes quieren alquilar, comprar o financiar maquinaria, contratar un seguro de equipos e invertir.",
          ),
          caption: t("mesma estrutura da PJ", "same structure as PJ", "misma estructura que PJ"),
          asset: "agro",
        },
        {
          name: "Cuiabá",
          body: t(
            "Conta corrente, cartão de crédito, consórcio e poupança, com foco em pessoa física.",
            "Checking accounts, credit cards, purchasing consortia and savings for individuals.",
            "Cuenta corriente, tarjeta de crédito, consorcio y ahorro para particulares.",
          ),
          caption: t("mais liberdade visual · contexto esportivo", "more visual freedom · sports context", "más libertad visual · contexto deportivo"),
          asset: "cuiaba",
        },
      ],
    },
    mobile: {
      title: t("O celular era o principal ponto de acesso.", "The phone was the main point of access.", "El celular era el principal punto de acceso."),
      intro: t(
        "Nos dados de uso posteriores ao lançamento, cerca de 96% das sessões analisadas vieram de dispositivos móveis. Isso reforça por que a experiência precisava funcionar bem no celular desde o início.",
        "After launch, about 96% of the sessions we analyzed came from mobile devices. That reinforced why the experience needed to work well on a phone from the start.",
        "Tras el lanzamiento, cerca del 96% de las sesiones analizadas provenían de dispositivos móviles. Esto refuerza por qué la experiencia tenía que funcionar bien en el celular desde el principio.",
      ),
      label: t(
        "acessos mobile · dados de uso posteriores ao lançamento",
        "mobile visits · post-launch usage data",
        "accesos móviles · datos de uso posteriores al lanzamiento",
      ),
    },
    adjustments: {
      title: t(
        "Os dados mostraram quando a estrutura precisava mudar.",
        "The data showed when the structure needed to change.",
        "Los datos mostraron cuándo la estructura necesitaba cambiar.",
      ),
      intro: t(
        "O stakeholder queria mudar a ordem do conteúdo e as cores, e colocar a interação antes da informação principal. Ele foi muito resistente, e aplicamos a mudança. Os dados do analytics mostraram que não estava dando certo: as pessoas chegavam pela mídia paga e não permaneciam na página, com evasão grande e queda no tempo de rolagem. Levamos os dados ao stakeholder, ele aprovou o ajuste e, um mês depois, os dados consolidados mostraram uma melhora grande. São os layouts que estão no ar hoje.",
        "The stakeholder wanted to change the colors and order of the content, placing interaction before the main information. They felt strongly about it, so we made the change. Analytics showed that people coming from paid ads left quickly, and time spent scrolling fell. We shared the data with the stakeholder, who approved the adjustment. A month later, the consolidated figures showed a substantial improvement. Those are the layouts live today.",
        "El cliente quería cambiar el orden del contenido y los colores, poniendo la interacción antes que la información principal. Insistió mucho y aplicamos el cambio. Los datos mostraron que las personas que llegaban por publicidad se iban enseguida y el tiempo de desplazamiento bajó. Presentamos los datos al cliente, que aprobó el ajuste. Un mes después, los datos consolidados mostraron una gran mejora. Son los diseños que siguen publicados hoy.",
      ),
      items: [
        {
          label: t("Mudança que piorou o dado", "A change that hurt performance", "Cambio que empeoró los resultados"),
          title: t(
            "Interação antes da informação principal, com outra ordem e outras cores",
            "Interaction before the main information, with a different order and colors",
            "Interacción antes de la información principal, con otro orden y otros colores",
          ),
          signals: [
            t(
              "Evasão alta e queda no tempo de rolagem. Chegavam pela mídia paga e saíam.",
              "High drop-off and less time scrolling. People arrived from paid ads and left.",
              "Mucho abandono y menos tiempo de desplazamiento. Llegaban por publicidad y se iban.",
            ),
            t(
              "Teste de usuário online: as pessoas não liam a página como sendo da Sicredi, mesmo com o logo, e a informação parecia embaralhada.",
              "Online user test: even with the logo, people did not recognize the page as Sicredi’s and found the information disorganized.",
              "Prueba en línea: incluso con el logotipo, las personas no reconocían la página como de Sicredi y la información parecía desordenada.",
            ),
            t(
              "Causa: sem storytelling de landing page, a ordem confundia.",
              "Without a clear narrative, the order was confusing.",
              "Sin un hilo narrativo, el orden resultaba confuso.",
            ),
          ],
          changes: [
            t(
              "Ajuste: voltamos à ordem de informação e levamos os dados ao stakeholder, que aprovou.",
              "Adjustment: we restored the information order and shared the data with the stakeholder, who approved.",
              "Ajuste: recuperamos el orden de la información y presentamos los datos al cliente, que lo aprobó.",
            ),
            t(
              "Validação: depois de um mês, os dados consolidados melhoraram bastante.",
              "Validation: a month later, the consolidated figures improved considerably.",
              "Validación: un mes después, los datos consolidados mejoraron mucho.",
            ),
          ],
          lesson: t(
            "Levar dado para a conversa com o cliente, em vez de discutir opinião.",
            "Bring data to the client conversation instead of debating opinions.",
            "Llevar datos a la conversación con el cliente en lugar de discutir opiniones.",
          ),
        },
        {
          label: t("Hipótese que caiu", "A hypothesis we ruled out", "Hipótesis descartada"),
          title: t(
            "Redes sociais como canal único, inclusive para explicar",
            "Social media as the only channel, including for explanations",
            "Redes sociales como único canal, incluso para explicar",
          ),
          signals: [
            t(
              "As pessoas viam a rede como entretenimento, não como lugar para decidir sobre dinheiro.",
              "People saw social media as entertainment, not as a place to make financial decisions.",
              "Las personas veían las redes como entretenimiento y no como un lugar para tomar decisiones financieras.",
            ),
          ],
          changes: [
            t(
              "A rede continuou valendo para atrair. A explicação mudou de lugar.",
              "Social media still attracted people. The explanation moved elsewhere.",
              "Las redes seguían sirviendo para atraer. La explicación cambió de lugar.",
            ),
          ],
          lesson: "",
        },
      ],
      learnedCard: {
        label: t("O que aprendi", "What I learned", "Lo que aprendí"),
        title: t(
          "A estrutura segue a forma como a pessoa procura informação.",
          "The structure follows how people look for information.",
          "La estructura sigue la forma en que se busca la información.",
        ),
        body: t(
          "Separar atração e explicação respeitou a forma como as pessoas buscavam contexto antes de decidir. O formato precisa acompanhar a necessidade real do usuário.",
          "Separating attraction from explanation respected how people looked for context before deciding. The format needs to follow the user’s real need.",
          "Separar atracción y explicación respetó cómo las personas buscaban contexto antes de decidir. El formato debe acompañar la necesidad real del usuario.",
        ),
      },
    },
    impact: {
      title: t(
        "As páginas continuaram recebendo tráfego depois do projeto.",
        "The pages kept receiving traffic after the project.",
        "Las páginas siguieron recibiendo tráfico después del proyecto.",
      ),
      intro: t(
        "As páginas somaram mais de 260 mil sessões, quase todas no celular, e 5.000 sessões com ação de contato: pessoas que vieram da landing page e clicaram em \"Entrar em contato\". O contato era a métrica de sucesso do projeto.",
        "The pages recorded over 260,000 sessions, nearly all on mobile. In 5,000 sessions someone clicked “Get in touch” on a landing page. Contact was the project’s success metric.",
        "Las páginas sumaron más de 260 mil sesiones, casi todas en móviles. En 5.000 sesiones, las personas hicieron clic en “Contactar” desde la landing page. El contacto era la métrica de éxito del proyecto.",
      ),
      period: t(
        "Abril a setembro de 2025, do lançamento ao fim do acompanhamento.",
        "April to September 2025, from launch to the end of monitoring.",
        "Abril a septiembre de 2025, del lanzamiento al final del seguimiento.",
      ),
      base: t(
        "Páginas novas, sem versão anterior para comparar. A única comparação é a do ajuste de ordem e cor, e a versão antiga não existe mais.",
        "The pages were new, with no previous version to compare against. The only comparison was for the changes to order and color, and the earlier version no longer exists.",
        "Las páginas eran nuevas, sin versión anterior para comparar. La única comparación corresponde al ajuste de orden y color, y la versión antigua ya no existe.",
      ),
      unknown: t(
        "Quantas das 5.000 sessões viraram cliente. Não tenho a conversão em conta aberta.",
        "How many of the 5,000 sessions led to new customers. I don’t have the conversion rate for account openings.",
        "Cuántas de las 5.000 sesiones se convirtieron en clientes. No tengo la conversión a cuentas abiertas.",
      ),
    },
    metrics: [
      {
        value: t("+260 mil", "+260K", "+260 mil"),
        label: t("sessões registradas", "recorded sessions", "sesiones registradas"),
        period: t("Abril a setembro de 2025", "April to September 2025", "Abril a septiembre de 2025"),
      },
      {
        value: "≈96%",
        label: t("acessos mobile", "mobile access", "accesos mobile"),
        period: t("Abril a setembro de 2025", "April to September 2025", "Abril a septiembre de 2025"),
      },
      {
        value: t("5.000", "5,000", "5.000"),
        label: t("sessões com ação de contato", "sessions with a contact action", "sesiones con acción de contacto"),
        period: t("Do lançamento até setembro de 2025", "From launch through September 2025", "Del lanzamiento a septiembre de 2025"),
      },
    ],
    ai: {
      title: t("Como usei IA neste projeto", "How I used AI on this project", "Cómo usé IA en este proyecto"),
      intro: t(
        "Foi aqui que comecei a usar IA no trabalho, para organizar o discovery, planejar as entrevistas e apoiar a síntese. O que ela devolvia era texto.",
        "This is where I first used AI at work to organize discovery, plan interviews and support synthesis. Its output was text.",
        "Aquí empecé a usar IA en el trabajo para organizar el discovery, planificar las entrevistas y apoyar la síntesis. Lo que devolvía era texto.",
      ),
      mistake: t(
        "Nas personas, a IA trouxe traços estereotipados, como gostos e hobbies genéricos para a pessoa de Cuiabá. Fora isso, não lembro de erro.",
        "AI introduced stereotypes into the personas, like generic interests and hobbies for the person from Cuiabá. I don’t recall any other errors.",
        "En las personas, la IA introdujo estereotipos, como gustos y aficiones genéricos para la persona de Cuiabá. No recuerdo otros errores.",
      ),
      correction: t(
        "Removi e ajustei os trechos estereotipados das personas. Revisei cada perfil com base no que ouvimos nas entrevistas, para que hábitos, necessidades e linguagem viessem da pesquisa de campo e não de suposições genéricas.",
        "I removed or revised the stereotypical parts of the personas. I reviewed each profile against what we heard in the interviews, so habits, needs and language came from the field research rather than generic assumptions.",
        "Eliminé y ajusté los fragmentos estereotipados de las personas. Revisé cada perfil a partir de lo que escuchamos en las entrevistas, para que los hábitos, las necesidades y el lenguaje vinieran de la investigación de campo y no de suposiciones genéricas.",
      ),
    },
    reflection: {
      title: t("O que eu levo deste projeto", "What I take away from this project", "Lo que me llevo de este proyecto"),
      lead: t(
        "Product Design pode começar antes da primeira tela.",
        "Product Design can start before the first screen.",
        "El diseño de producto puede empezar antes de la primera pantalla.",
      ),
      items: [
        t(
          "A decisão mais importante foi entender onde a informação deveria estar e como apresentá-la àquele público.",
          "The most important decision was understanding where the information belonged and how to present it to that audience.",
          "La decisión más importante fue entender dónde debía estar la información y cómo presentarla a ese público.",
        ),
        t(
          "Aprendi também a levar dado para a conversa com o cliente. Quando uma mudança afetava a página, eu saía da opinião e discutia o que de fato estava acontecendo.",
          "I also learned to bring data into conversations with the client. When a change affected the page, I moved away from opinion and discussed what was actually happening.",
          "También aprendí a llevar datos a la conversación con el cliente. Cuando un cambio afectaba la página, salía de la opinión y discutía lo que realmente estaba pasando.",
        ),
        t(
          "Se eu refizesse hoje, usaria muito mais microinteração, reduziria um pouco o texto e trabalharia com mais vídeo e ícones animados, para uma página mais dinâmica.",
          "If I were doing it again today, I’d use more microinteractions, trim the copy and add more video and animated icons to make the page more dynamic.",
          "Si lo hiciera de nuevo hoy, usaría más microinteracciones, reduciría el texto y añadiría más vídeo e iconos animados para dar dinamismo a la página.",
        ),
        t(
          "O design system da Sicredi era rígido em cor e fonte, com algumas animações pré-configuradas. Se pudesse, eu proporia animações novas.",
          "Sicredi’s design system had strict color and typography rules and some preset animations. Given the chance, I’d propose new animations.",
          "El sistema de diseño de Sicredi era rígido en colores y tipografías, con algunas animaciones predefinidas. Si pudiera, propondría otras nuevas.",
        ),
      ],
    },
  };
}

export type SicrediContent = ReturnType<typeof sicrediContent>;
