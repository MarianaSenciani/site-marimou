// Public copy from case-lwsa/case.json. Unconfirmed statements are development-only.
export const brandPath = '/assets/cases/lwsa/brand/';

export function lwsaContent(t: <T>(pt: T, en: T, es: T) => T) {
  return {
    hero: {
      name: t("LWSA · Estratégia de marca · 2023 a 2024", "LWSA · Brand strategy · 2023 to 2024", "LWSA · Estrategia de marca · 2023 a 2024"),
      title: t("De Locaweb Company a LWSA: uma marca do tamanho do grupo.", "From Locaweb Company to LWSA: a brand as big as the group.", "De Locaweb Company a LWSA: una marca a la altura del grupo."),
      subtitle: t("De julho de 2023 a janeiro de 2024, desenhei o logotipo, conduzi a direção visual e participei da gestão do projeto da nova marca-matriz. Dos meus trabalhos, é o de maior repercussão, feito com Relações Públicas, Marketing e Diretoria.", "From July 2023 to January 2024, I designed the logo, led the visual direction and helped manage the new parent brand project. It received more press coverage than any of my other projects. I worked with Public Relations, Marketing and the executive team.", "De julio de 2023 a enero de 2024, diseñé el logotipo, dirigí la identidad visual y participé en la gestión de la nueva marca matriz. Es mi trabajo con mayor repercusión, realizado con Relaciones Públicas, Marketing y Dirección."),
      highlights: [[t("Repercussão", "Press coverage", "Repercusión"), t("notícias a partir de novembro de 2023", "in the news since November 2023", "noticias desde noviembre de 2023")],
      [t("Gestão", "Management", "Gestión"), t("várias áreas e alta diretoria", "multiple teams and senior executives", "varias áreas y alta dirección")],
      [t("Logotipo", "Logo", "Logotipo"), t("desenhado por mim", "designed by me", "diseñado por mí")]] as const,
      challenge: t("\"Locaweb Company\" remetia à Locaweb, uma das marcas mais conhecidas do grupo. A matriz precisava de um nome e de uma identidade próprios.", "“Locaweb Company” brought to mind Locaweb, one of the group’s best-known brands. The parent company needed a name and identity of its own.", "«Locaweb Company» remitía a Locaweb, una de las marcas más conocidas del grupo. La matriz necesitaba un nombre y una identidad propios."),
      contribution: t("Desenhei o logotipo, conduzi a direção visual e participei da gestão: reuniões com diferentes áreas, descartes e aprovações com a alta diretoria.", "I designed the logo, led the visual direction and helped manage the project, meeting with teams and working with executives to rule out ideas and approve others.", "Diseñé el logotipo, dirigí la identidad visual y participé en la gestión del proyecto mediante reuniones con distintas áreas, descartes y aprobaciones con la alta dirección."),
      approach: t("Uma sigla curta, a sobriedade herdada da Locaweb Company e distância visual das unidades de negócio.", "A short acronym, the restrained style of Locaweb Company and a clear visual distinction from the business units.", "Una sigla corta, la sobriedad heredada de Locaweb Company y distancia visual de las unidades de negocio."),
    },
    facts: [
      [t('Meu papel', 'My role', 'Mi papel'), t("Logotipo, direção visual e gestão do projeto", "Logo, visual direction and project management", "Logotipo, dirección visual y gestión del proyecto")],
      [t('Período', 'Period', 'Período'), t("Julho de 2023 a janeiro de 2024", "July 2023 to January 2024", "Julio de 2023 a enero de 2024")],
      [t('Plataforma', 'Platform', 'Plataforma'), t("Marca, espaço físico e digital", "Brand, physical and digital spaces", "Marca, espacio físico y digital")],
      [t('Escopo', 'Scope', 'Alcance'), t("Nome, identidade e aplicações", "Naming, identity and applications", "Nombre, identidad y aplicaciones")],
      [t('Time', 'Team', 'Equipo'), t("Relações Públicas, Marketing e Diretoria", "Public Relations, Marketing and the executive team", "Relaciones Públicas, Marketing y Dirección")],
    ] as const,
    chapters: [
      {
        id: 'roadmap', label: t("Roadmap", "Roadmap", "Hoja de ruta"),
        title: t("Do nome ao crachá.", "From the name to the ID badge.", "Del nombre a la credencial."),
        intro: t("Quatro momentos entre a necessidade de uma marca-matriz e a identidade em uso.", "Four stages from the need for a parent brand to putting the identity to work.", "Cuatro momentos entre la necesidad de una marca matriz y la identidad en uso."),
      },
      {
        id: 'gestao', label: t("Gestão", "Management", "Gestión"),
        title: t("Gerir a marca foi tão importante quanto desenhar.", "Managing the brand mattered as much as designing it.", "Gestionar la marca fue tan importante como diseñarla."),
        intro: t("Este é o projeto em que mais exercitei gestão: alinhar áreas, sustentar escolhas diante da diretoria e acertar o momento de estrear.", "This project put my management skills to the test more than any other. I brought teams together, defended our choices before executives and helped time the launch.", "Este es el proyecto en el que más ejercité la gestión al coordinar áreas, defender decisiones ante la dirección y elegir el momento del lanzamiento."),
      },
      {
        id: 'ecossistema', label: t("Ecossistema", "Ecosystem", "Ecosistema"),
        title: t("Um grupo, dez marcas.", "One group, ten brands.", "Un grupo, diez marcas."),
        intro: t("A LWSA é uma holding. O nome precisava representar o conjunto sem se confundir com nenhuma das unidades.", "LWSA is a holding company. Its name had to represent the group without being mistaken for any of its business units.", "LWSA es un holding. El nombre debía representar al conjunto sin confundirse con ninguna de las unidades."),
      },
      {
        id: 'nome', label: t("Nome", "Naming", "Nombre"),
        title: t("Por que LWSA.", "Why LWSA.", "Por qué LWSA."),
        intro: t("Os estudos que o time de Relações Públicas trouxe indicavam que siglas são mais fáceis de decorar. Partimos daí e olhamos também a leitura e a pronúncia em outros idiomas.", "Research shared by the Public Relations team suggested that acronyms are easier to remember. We also considered how people would read and pronounce the name in other languages.", "Los estudios que presentó el equipo de Relaciones Públicas indicaban que las siglas son más fáciles de recordar. También evaluamos la lectura y la pronunciación en otros idiomas."),
      },
      {
        id: 'identidade', label: t("Identidade", "Identity", "Identidad"),
        title: t("Herdar a seriedade, separar o resto.", "Keep the serious tone, set the rest apart.", "Heredar la seriedad, diferenciar el resto."),
        intro: t("A base veio do brandbook da Locaweb Company: azul escuro, cinza, branco e fonte sem serifa. Saíram o vermelho da Locaweb e as cores que remetiam às outras unidades.", "We started with dark blue, gray, white and a sans serif typeface from Locaweb Company’s brand guidelines. We left out Locaweb red and colors associated with the other units.", "Partimos del manual de Locaweb Company con azul oscuro, gris, blanco y tipografía sin serifa. Descartamos el rojo de Locaweb y los colores que recordaban a las otras unidades."),
      },
      {
        id: 'sistema', label: t("Sistema", "System", "Sistema"),
        title: t("Um W que vira sistema.", "A W becomes a system.", "Una W que se convierte en sistema."),
        intro: t("A fita do W segue nos ícones e no padrão. Com a paleta e a RF Dewi, é o que mantém cada peça reconhecível.", "The ribbon in the W carries through to the icons and pattern. Together with the palette and RF Dewi, it makes each piece recognizable.", "La cinta de la W continúa en los iconos y en el patrón. Junto con la paleta y la RF Dewi, permite reconocer cada pieza."),
      },
      {
        id: 'aplicacoes', label: t("Aplicações", "Applications", "Aplicaciones"),
        title: t("A marca no ambiente da LWSA.", "The brand at LWSA’s offices.", "La marca en el entorno de LWSA."),
        intro: t("Os logos e a decoração da empresa foram trocados, e a identidade passou a fazer parte da rotina de quem trabalha lá.", "The company updated its logos and décor, bringing the identity into employees’ daily routines.", "Se renovaron los logotipos y la decoración de la empresa, y la identidad pasó a formar parte de la rutina del equipo."),
      },
      {
        id: 'repercussao', label: t("Repercussão", "Coverage", "Repercusión"),
        title: t("A mudança virou notícia.", "The change made headlines.", "El cambio fue noticia."),
        intro: t("O que mais marcou o time foi ver a nova marca nas reportagens. Por dentro, os funcionários receberam a mudança já no espaço e nos materiais do dia a dia.", "Seeing the new brand in the news meant the most to the team. Employees experienced the change at the office and in the materials they used every day.", "Lo que más marcó al equipo fue ver la nueva marca en las noticias. Los empleados vivieron el cambio en el espacio de trabajo y en los materiales de uso diario."),
      },
    ],
    phases: [
      {
        when: t("Julho de 2023", "July 2023", "Julio de 2023"),
        title: t("Pesquisa e nome", "Research and naming", "Investigación y nombre"),
        description: t("Entender o que a matriz precisava dizer.", "Understand what the parent company needed to convey.", "Entender qué debía transmitir la matriz."),
        steps: [t("Reuniões com diversos times", "Meetings across teams", "Reuniones con varios equipos"), t("Estudo sobre siglas", "Research on acronyms", "Estudio de siglas"), t("Teste de LWSA3 e LWSA", "Testing LWSA3 and LWSA", "Prueba de LWSA3 y LWSA")],
      },
      {
        when: import.meta.env?.DEV ? t("Ago. a out. 2023 [confirmar]", "Aug. to Oct. 2023 [confirm]", "Ago. a oct. 2023 [confirmar]") : '',
        title: t("Identidade", "Identity", "Identidad"),
        description: t("Dar forma à nova marca.", "Give the new brand its form.", "Dar forma a la nueva marca."),
        steps: [t("Logotipo", "Logo", "Logotipo"), t("Paleta azul e fonte RF Dewi", "Blue palette and RF Dewi typeface", "Paleta azul y tipografía RF Dewi"), t("Aprovação com a diretoria", "Executive approval", "Aprobación de la dirección")],
      },
      {
        when: t("Nov. 2023", "Nov. 2023", "Nov. 2023"),
        title: t("Anúncio", "Announcement", "Anuncio"),
        description: t("A mudança chega à imprensa.", "The news reaches the press.", "La noticia llega a la prensa."),
        steps: [t("Primeira matéria em 17/11", "First article on November 17", "Primer artículo el 17/11"), t("Explicação do novo nome", "Explaining the new name", "Explicación del nuevo nombre"), t("Início da repercussão", "First reactions", "Primeras repercusiones")],
      },
      {
        when: t("Janeiro de 2024", "January 2024", "Enero de 2024"),
        title: t("Lançamento", "Launch", "Lanzamiento"),
        description: t("A marca começa o ano no dia a dia.", "The brand enters everyday use in the new year.", "La marca empieza el año en el día a día."),
        steps: [t("Recepção e decoração", "Reception area and décor", "Recepción y decoración"), t("Onboarding e crachá", "Onboarding and ID badges", "Bienvenida y credenciales"), t("Site, redes e documentos", "Website, social media and documents", "Sitio web, redes y documentos")],
      },
    ],
    management: [
      [t("Áreas juntas", "Teams working together", "Áreas unidas"), t("Diversas reuniões com Relações Públicas, Marketing e outros times.", "Several meetings with Public Relations, Marketing and other teams.", "Varias reuniones con Relaciones Públicas, Marketing y otros equipos.")],
      [t("Alta diretoria", "Senior management", "Alta dirección"), t("Apresentação e aprovação com os C-levels.", "Presentation to and approval by C-level executives.", "Presentación y aprobación con los altos ejecutivos.")],
      [t("Descartes", "Ideas we set aside", "Descartes"), t("Ideias caíram pelo caminho até existir um denominador comum.", "We dropped ideas along the way until we found common ground.", "Descartamos ideas hasta encontrar un punto en común.")],
      ...(import.meta.env?.DEV ? [[t("Momento da estreia", "Launch timing", "Momento del lanzamiento"), t("Escolhemos janeiro de 2024: virada de ano, hora natural de começar algo novo. [confirmar]", "We chose January 2024 because the new year felt like a natural time to start something new. [confirm]", "Elegimos enero de 2024 porque el cambio de año era un momento natural para empezar algo nuevo. [confirmar]")]] : []),
    ],
    criteria: [
      [t("Memória", "Recall", "Memoria"), t("Uma sigla curta é mais fácil de lembrar.", "A short acronym is easier to remember.", "Una sigla corta es más fácil de recordar.")],
      [t("Pronúncia", "Pronunciation", "Pronunciación"), t("Leitura rápida em português, inglês e espanhol.", "Quick to read in Portuguese, English and Spanish.", "Lectura rápida en portugués, inglés y español.")],
      [t("Matriz", "Parent company", "Matriz"), t("Sem \"Company\" e sem um nome longo, com distância das unidades de negócio.", "Dropping “Company” kept the name short and distinct from the business units.", "Sin «Company» y sin un nombre largo, con distancia de las unidades de negocio.")],
    ],
    choice: {
      selected: true,
      title: t("O número que ficou de fora", "The number we left out", "El número que quedó fuera"),
      steps: ["LWSA3", t("teste de leitura", "reading test", "prueba de lectura"), t("o número quebrava o raciocínio", "the number broke the flow", "el número interrumpía la lectura"), "LWSA"],
      caption: t("A primeira ideia era usar o mesmo código da bolsa. No teste, a passagem de letras para um número interrompia a leitura, e por isso ficamos com as quatro letras.", "The first idea was to use the stock ticker. When we tested it, switching from letters to a number interrupted the reading flow, so we kept just the four letters.", "La primera idea era usar el mismo código bursátil. En la prueba, pasar de letras a un número interrumpía la lectura, así que nos quedamos con las cuatro letras."),
      pros: [t("Leitura contínua", "Uninterrupted reading", "Lectura continua"), t("E ligação com o código já conhecido no mercado.", "A link to the familiar ticker symbol.", "Y conexión con el código ya conocido en el mercado.")],
      cons: import.meta.env?.DEV ? [t('Custo', 'Trade-off', 'Coste') + ': ' + t("[confirmar] O que se perdeu ao tirar o número ou o nome Locaweb.", "[confirm] What we lost by dropping the number or the Locaweb name.", "[confirmar] Qué se perdió al quitar el número o el nombre Locaweb.")] : [],
    },
    badge: t("Caminho escolhido: LWSA", "Chosen name: LWSA", "Camino elegido: LWSA"),
    quote: t(['Uma holding precisava de um ', 'nome', ' só ', 'dela', '.'],
      ['A holding company needed a ', 'name', ' of its ', 'own', '.'],
      ['Un holding necesitaba un ', 'nombre', ' solo ', 'suyo', '.']),
    evolution: {
      title: t("Os dois traços que vieram da origem", "Two strokes from the original logo", "Los dos trazos que vienen del origen"),
      description: t("Mantive os traços inclinados do W para remeter à Locaweb e à Locaweb Company.", "I kept the slanted strokes of the W as a link to Locaweb and Locaweb Company.", "Conservé los trazos inclinados de la W para recordar a Locaweb y Locaweb Company."),
      labels: ["Locaweb","Locaweb Company","LWSA",t("Os três W", "All three Ws", "Las tres W")],
      captions: [t("A origem: dois traços inclinados.", "It began with two slanted strokes.", "El origen: dos trazos inclinados."),t("A matriz herda o mesmo W.", "The parent company inherits the same W.", "La matriz hereda la misma W."),t("O nome muda, o W continua.", "The name changes, the W stays.", "El nombre cambia, la W sigue."),t("O mesmo gesto nas três marcas.", "The same gesture across three brands.", "El mismo gesto en las tres marcas.")],
    },
    system: {
      ribbon: t("Elemento · a fita do W", "Element · the W ribbon", "Elemento · la cinta de la W"),
      type: t("Tipografia · RF Dewi, com a largura Expanded nos títulos", "Typography · RF Dewi, with Expanded for headings", "Tipografía · RF Dewi, con la variante Expanded en los títulos"),
      logo: t("Logotipo · área de segurança", "Logo · clear space", "Logotipo · área de seguridad"),
      spacing: t("A altura da letra “a” vira X, o respiro mínimo em volta do logo. O W guarda os dois traços inclinados, para remeter às origens.", "The height of the letter “a” defines X, the minimum space around the logo. The W keeps the two slanted strokes as a nod to its origins.", "La altura de la letra «a» define X, el espacio mínimo alrededor del logotipo. La W conserva los dos trazos inclinados para recordar sus orígenes."),
      icons: t("Ícones · a linha que dobra e continua", "Icons · a continuous folding line", "Iconos · la línea que se dobla y continúa"),
      pattern: t("Padrão", "Pattern", "Patrón"),
    },
    photos: [
      { id: 'recepcao', phrase: t("A recepção com a nova marca.", "Reception with the new brand.", "La recepción con la nueva marca."), image: brandPath + 'recepcao.jpg' },
      { id: 'fachada', phrase: t("A fachada.", "The façade.", "La fachada."), image: brandPath + 'fachada.jpg' },
      { id: 'letreiro', phrase: t("A marca no contexto institucional.", "The brand in a corporate setting.", "La marca en el contexto institucional."), image: brandPath + 'letreiro.jpg' },
      { id: 'institucional', phrase: t("A evolução da identidade.", "The evolution of the identity.", "La evolución de la identidad."), image: brandPath + 'institucional.jpg' },
      { id: 'uso', phrase: t("A identidade acompanha o trabalho.", "The identity at work.", "La identidad acompaña el trabajo."), image: brandPath + 'uso.jpg' },
    ],
    showcase: {
      title: t("Cada material com a mesma assinatura", "The same signature on every piece", "Cada material con la misma firma"),
      intro: t("Tudo o que a marca virou, em um lugar só: o que o time usa no dia a dia e a linguagem prevista no brandbook.", "Everything the brand became, from the tools the team uses every day to the visual language in the brand guidelines.", "Todo lo que llegó a ser la marca, desde lo que el equipo usa a diario hasta el lenguaje previsto en el manual de marca."),
    },
    press: [
      {
        outlet: 'InvestNews', date: t('17 nov. 2023', 'Nov 17, 2023', '17 nov. 2023'),
        title: t("Locaweb muda nome para LWSA e mira aquisições para expansão", "Locaweb changes its name to LWSA and eyes acquisitions for growth", "Locaweb cambia su nombre a LWSA y apunta a adquisiciones para expandirse"),
        url: 'https://investnews.com.br/negocios/locaweb-muda-nome-para-lwsa-e-mira-aquisicoes-para-expansao/',
      },
      {
        outlet: 'BPMoney', date: t('4 jan. 2024', 'Jan 4, 2024', '4 ene. 2024'),
        title: t("Locaweb (LWSA3) muda nome para LWSA", "Locaweb (LWSA3) changes its name to LWSA", "Locaweb (LWSA3) cambia su nombre a LWSA"),
        url: 'https://bpmoney.com.br/negocios/locaweb-lwsa3-anuncia-mudanca-de-nome-passa-a-ser-lwsa/',
      },
      {
        outlet: 'Estadão E-Investidor', date: null,
        title: t("Cobertura do anúncio da mudança de nome", "Coverage of the name change announcement", "Cobertura del anuncio del cambio de nombre"),
        url: 'https://www.estadao.com.br/einvestidor/cenarios-e-mercado/locaweb-lwsa3-anuncia-mudanca-nome/',
      },
    ],
    lead: t("Marca se aprova em conjunto, e isso leva tempo.", "Approving a brand takes teamwork and time.", "Aprobar una marca requiere trabajo en equipo y tiempo."),
    takeaways: [
      t("Trabalhei com várias áreas e de perto com a alta diretoria, incluindo os C-levels.", "I worked across teams and closely with senior management, including C-level executives.", "Trabajé con varias áreas y de cerca con la alta dirección, incluidos los altos ejecutivos."),
      t("Entendi que muitas ideias são descartadas até surgir um denominador comum que todos aprovem.", "I learned how many ideas get set aside before everyone can agree on a direction.", "Entendí que se descartan muchas ideas hasta encontrar un punto en común que todos aprueben."),
      t("Hoje eu abriria mais espaço para personalizar os materiais. Ficamos presos ao brandbook da Locaweb Company, com componentes e cores já herdados.", "Today I would leave more room to customize the materials. We were tied to the components and colors we inherited from Locaweb Company’s brand guidelines.", "Hoy daría más espacio a la personalización de los materiales. Nos limitamos al manual de Locaweb Company, con componentes y colores heredados."),
    ],
  };
}
export type LwsaContent = ReturnType<typeof lwsaContent>;
