import type { NichePageData } from "@/types/seo";

const sharedInstallHowTo = {
  title: "Cómo elegir e instalar un descalcificador sin sal paso a paso",
  totalTimeIso: "PT3H",
  steps: [
    {
      name: "Medir la dureza real del agua en °fH",
      text: "Comprueba los grados franceses (°fH) con un kit reactivo de gotas o el boletín de tu compañía municipal (Canal de Isabel II, Aigües de Barcelona, EMIVASA, EMASA). Si está entre 15 y 45 °fH, un sistema TAC sin sal es viable.",
      duration: "PT15M",
    },
    {
      name: "Dimensionar caudal por número de baños",
      text: "Calcula el caudal punta de la vivienda: 1,0–1,3 m³/h para 1 baño, 1,5–2,0 m³/h para 2 baños y 2,2–3,0 m³/h para 3 o más baños, evitando caídas de presión al abrir dos duchas.",
      duration: "PT15M",
    },
    {
      name: "Instalar prefiltro de sedimentos (5–20 micras) y bypass",
      text: "Coloca un filtro previo de partículas en la acometida general tras la llave de paso y un bypass con tres válvulas para aislar el equipo TAC o polifosfatos sin cortar el agua de la casa.",
      duration: "PT1H30M",
    },
    {
      name: "Purgado inicial y comprobación de estanqueidad",
      text: "Abre los grifos progresivamente durante 5 minutos para purgar aire y finos del cartucho, verifica la presión estática (máx. 4–5 bar) y revisa juntas sin fugas.",
      duration: "PT30M",
    },
  ],
};

export const homePageData: NichePageData = {
  slug: "",
  title: "Descalcificadores sin Sal en España: Comparativa Real y Dureza °fH (2026)",
  metaDescription:
    "Comparativa técnica independiente de descalcificadores sin sal (TAC, polifosfatos y electromagnéticos) frente a equipos con sal. Precios reales (600–1.500 €), marcas y dureza del agua por provincias en España.",
  kicker: "Comparativa Independiente · Agua y Fontanería en España",
  h1: "Descalcificadores sin sal en España: comparativa técnica, precios y dureza del agua (°fH)",
  keyMetricBadge: "600 € – 1.500 € · 0 € en sal y 0 L de rechazo",
  directAnswer:
    "Un descalcificador sin sal eficaz para vivienda cuesta entre 600 € y 1.500 € en equipo más 180–320 € de instalación profesional, sin gasto en sal ni desagüe. Los sistemas de cristalización asistida (TAC) operan hasta 45 °fH en provincias como Barcelona, Valencia o Málaga; por encima de 45 °fH conviene un equipo con sal para bajar la dureza real a <5 °fH.",
  datePublished: "2026-12-01",
  dateModified: "2026-12-06",
  breadcrumbs: [{ label: "Inicio", href: "/" }],
  showCalculator: true,
  serviceOffer: {
    name: "Asesoramiento e instalación de descalcificadores sin sal en España",
    description:
      "Dimensionamiento por dureza (°fH) y caudal para sistemas TAC, polifosfatos, acondicionadores electromagnéticos y descalcificadores tradicionales con sal.",
    lowPrice: 600,
    highPrice: 1500,
    priceCurrency: "EUR",
    unitText: "equipo instalado",
    areaServed: [
      "Madrid",
      "Barcelona",
      "Valencia",
      "Alicante",
      "Murcia",
      "Málaga",
      "Sevilla",
      "Palma",
      "Zaragoza",
    ],
  },
  comparisonTable: {
    caption:
      "Comparativa real de tecnologías sin sal frente a intercambio iónico con sal en España (2026)",
    headers: [
      "Tecnología / Marcas reales",
      "Precio equipo (€)",
      "Instalación (€)",
      "Dureza máx. (°fH)",
      "Mantenimiento / año",
      "¿Reduce calcio real?",
    ],
    rows: [
      {
        cells: [
          "TAC (Watts OneFlow, ScaleStop)",
          "600 – 1.450 €",
          "180 – 300 €",
          "Hasta 45 °fH",
          "45 – 75 €/año (cartucho 2–3 años)",
          "No (microcristales no incrustantes)",
        ],
        highlighted: true,
      },
      {
        cells: [
          "Ánodo galvánico (Aquabion S15/S20)",
          "850 – 1.480 €",
          "180 – 280 €",
          "Hasta 40 °fH",
          "0 € (vida útil 5–7 años)",
          "No (precipitación en suspensión)",
        ],
      },
      {
        cells: [
          "Electromagnético (Dropson EMI, Vulcan)",
          "220 – 1.100 €",
          "0 – 150 €",
          "Hasta 32–35 °fH",
          "4 – 10 €/año (electricidad)",
          "No (acondicionamiento físico)",
        ],
      },
      {
        cells: [
          "Polifosfatos (Cillit, Dosaphos)",
          "120 – 280 €",
          "90 – 180 €",
          "Hasta 30 °fH",
          "35 – 60 €/año (cargas)",
          "No (protege caldera <60 °C)",
        ],
      },
      {
        cells: [
          "Referencia CON sal (BWT Perla, ATH)",
          "480 – 1.150 €",
          "250 – 450 €",
          "Hasta 80 °fH",
          "95 – 165 €/año + 2.500 L agua",
          "Sí (baja dureza real a 0–5 °fH)",
        ],
      },
    ],
    footnote:
      "Separamos explícitamente los equipos con sal de las tecnologías sin sal. Precios orientativos en Amazon/distribuidor España e instalación con bypass en fontanería.",
  },
  howTo: sharedInstallHowTo,
  sections: [
    {
      heading: "Por qué la mayoría de comparativas en España confunden al comprador",
      paragraphs: [
        "En las búsquedas en español sobre descalcificadores sin sal abundan tres errores graves: fabricantes que publican supuestas comparativas negándose a citar marcas de terceros, webs traducidas automáticamente del francés con términos sin sentido y listados que mezclan descalcificadores volumétricos de sal dentro de tablas 'sin sal'.",
        "Un sistema sin sal no elimina los iones de calcio y magnesio del agua (por tanto, un test de gotas seguirá marcando los mismos °fH), pero los neutraliza físicamente para que no formen incrustaciones duras en resistencias, calderas, grifos ni tuberías. Si necesitas cero manchas secas en mamparas negras o tu agua supera los 45 °fH, la única solución que extrae el calcio sigue siendo la resina de intercambio iónico con sal.",
      ],
      bullets: [
        "Compra online (Amazon / distribuidor): equipos TAC de marca contrastada entre 600 € y 1.500 € según caudal (1 a 3+ baños).",
        "Instalación sin desagüe ni enchufe: ideal en pisos con bajante alejada o cuarto de contadores estrecho.",
        "Ahorro operativo: 0 € en sacos de sal y 0 litros de agua desperdiciada en regeneraciones.",
      ],
    },
    {
      heading: "Qué sistema elegir según tu provincia y número de baños",
      paragraphs: [
        "Para viviendas de 1–2 baños en zonas de dureza media-alta (20–38 °fH como Barcelona, Zaragoza o Málaga), un cartucho TAC de 1,5–2,0 m³/h ofrece el mejor equilibrio entre eficacia antical demostrada y cero mantenimiento diario. En aguas muy duras del arco mediterráneo (Valencia, Alicante o Murcia, entre 35 y 50 °fH), conviene reforzar con prefiltro de 5 micras o valorar intercambio iónico con sal si buscas agua blanda al tacto.",
      ],
    },
  ],
  faqs: [
    {
      question: "¿Cuál es el mejor descalcificador sin sal calidad-precio en España?",
      answer:
        "Para viviendas entre 15 y 45 °fH, la tecnología TAC (Template Assisted Crystallization) como Watts OneFlow o ScaleStop es la más fiable: cuesta entre 600 € y 1.250 € según caudal, no requiere electricidad ni desagüe y mantiene una eficacia superior al 90 % frente a incrustaciones en calderas y tuberías.",
    },
    {
      question: "¿Realmente funcionan los descalcificadores sin sal o es un mito?",
      answer:
        "Depende de la tecnología. Los cartuchos TAC y ánodos galvánicos cuentan con ensayos DVGW/IAPMO que acreditan hasta un 90–96 % de reducción de incrustación en intercambiadores de calor hasta 45 °fH. En cambio, los imanes pasivos baratos (<100 €) carecen de eficacia consistente en aguas duras superiores a 25 °fH.",
    },
    {
      question: "¿Por qué el test de dureza sigue dando alto tras poner un descalcificador sin sal?",
      answer:
        "Porque los sistemas sin sal no realizan intercambio iónico ni sustituyen calcio por sodio. Transforman la cal disuelta en microcristales estables que fluyen sin pegarse. Tu agua sigue teniendo 30–40 °fH minerales saludables para beber, pero deja de obstruir la caldera y los aireadores.",
    },
    {
      question: "¿Cuánto cuesta instalar un descalcificador sin sal en un piso?",
      answer:
        "La mano de obra de un fontanero autorizado oscila entre 180 € y 300 € en España, incluyendo bypass de 3 llaves, racores y filtro previo de sedimentos. Al no necesitar desagüe ni toma eléctrica (salvo modelos electrónicos), se instala en 2 horas junto a la llave de paso general.",
    },
  ],
  relatedSlugs: [
    "comparativa/mejores-descalcificadores-sin-sal",
    "sistemas/tac-vs-electroiman-vs-sal",
    "guias/dureza-del-agua-espana-por-provincia",
    "precios/cuanto-cuesta-instalar-descalcificador-sin-sal",
  ],
};

export const nichePages: NichePageData[] = [
  {
    slug: "comparativa/mejores-descalcificadores-sin-sal",
    title: "Mejores Descalcificadores sin Sal 2026: Comparativa de Marcas Reales",
    metaDescription:
      "Análisis objetivo de marcas de descalcificadores sin sal disponibles en España y Amazon: Watts OneFlow, Aquabion, Dropson, ScaleStop y Cillit. Precios 120–1.480 € y °fH soportados.",
    kicker: "Comparativa de Marcas · Sin Tablas Trucadas",
    h1: "Mejores descalcificadores sin sal en 2026: comparativa real de marcas y modelos",
    keyMetricBadge: "600 € – 1.480 € · 5 marcas analizadas",
    directAnswer:
      "Entre los mejores descalcificadores sin sal en España destacan Watts OneFlow OFTWH-R (750–1.150 €, TAC hasta 45 °fH) para toda la vivienda, Aquabion S20 (950–1.480 €, ánodo de zinc sin recambios) y Dropson EMI 2500 (650–980 €, compacto para pisos). Para proteger solo caldera hasta 30 °fH basta un dosificador de polifosfatos Cillit desde 140 €.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-06",
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Comparativa mejores marcas", href: "/comparativa/mejores-descalcificadores-sin-sal/" },
    ],
    showCalculator: true,
    serviceOffer: {
      name: "Instalación y comparativa de descalcificadores sin sal multimarca",
      description:
        "Suministro e instalación profesional en España de equipos TAC, galvánicos y electromagnéticos sin sal.",
      lowPrice: 140,
      highPrice: 1480,
      priceCurrency: "EUR",
      unitText: "equipo",
      areaServed: [
        "Madrid",
        "Barcelona",
        "Valencia",
        "Alicante",
        "Murcia",
        "Málaga",
        "Zaragoza",
      ],
    },
    comparisonTable: {
      caption: "Comparativa técnica de marcas reales sin sal disponibles en España (Amazon y distribuidores)",
      headers: [
        "Marca y modelo",
        "Tecnología",
        "Caudal / Baños",
        "Precio equipo (€)",
        "Dureza límite (°fH)",
        "Recambio / coste anual",
      ],
      rows: [
        {
          cells: [
            "Watts OneFlow OFTWH-R",
            "TAC (cristalización)",
            "1,8 m³/h (1–2 baños)",
            "750 – 1.150 €",
            "45 °fH",
            "Cartucho cada 2–3 años (~65 €/año)",
          ],
          highlighted: true,
        },
        {
          cells: [
            "NextScaleStop / ScaleStop 10\"",
            "TAC (media cerámica)",
            "1,5 – 2,2 m³/h (1–3 baños)",
            "620 – 1.050 €",
            "42 °fH",
            "Cartucho cada 2–3 años (~55 €/año)",
          ],
        },
        {
          cells: [
            "Aquabion S15 / S20",
            "Galvánico (ánodo Zn)",
            "1,5 – 2,5 m³/h (1–3 baños)",
            "850 – 1.480 €",
            "40 °fH",
            "0 €/año (sustitución unidad 6–7 años)",
          ],
        },
        {
          cells: [
            "Dropson EMI 2500 / 4000",
            "Impacto electromagnético",
            "1,5 – 2,5 m³/h (1–3 baños)",
            "580 – 1.100 €",
            "35 °fH",
            "6 €/año (consumo 10–15 W)",
          ],
        },
        {
          cells: [
            "Cillit Immuno / Dosaphos",
            "Polifosfatos alimentarios",
            "Entrada caldera / piso",
            "130 – 280 €",
            "30 °fH",
            "Cargas cada 6 meses (~45 €/año)",
          ],
        },
      ],
      footnote:
        "Ningún modelo de esta tabla utiliza sal sódica ni necesita desagüe (salvo purga manual ocasional). Precios medios verificados en distribuidores españoles y Amazon ES.",
    },
    howTo: sharedInstallHowTo,
    sections: [
      {
        heading: "Criterios para elegir marca sin caer en publicidad engañosa",
        paragraphs: [
          "Muchas marcas venden simples bobinas de cable o imanes de neodimio a 400–800 € prometiendo 'agua blanda como la lluvia'. Antes de comprar en Amazon o contratar a un instalador, exige siempre tres datos técnicos: caudal nominal real en m³/h a 1 bar de pérdida de carga, límite máximo de dureza en °fH y si cuenta con certificación alimentaria (WRAS, NSF/ANSI 61 o DVGW).",
          "Si vives en una zona de agua dura de 25 a 42 °fH y buscas protección real para toda la vivienda sin espacio para un depósito de sal, la relación rendimiento/precio más sólida está en cartuchos TAC de flujo ascendente (600–1.200 €).",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Qué diferencia hay entre Watts OneFlow y Dropson?",
        answer:
          "Watts OneFlow utiliza media catalítica TAC (sin electricidad) con recambio de cartucho cada 2–3 años (~160–200 €), muy estable hasta 45 °fH. Dropson usa un módulo electrónico de impacto electromagnético (requiere enchufe, 0 recambios) con buena eficacia hasta 30–35 °fH.",
      },
      {
        question: "¿Merece la pena comprar un descalcificador sin sal en Amazon e instalarlo aparte?",
        answer:
          "Sí, suele ahorrar entre 150 € y 350 €. Comprar el equipo certificado online (600–1.150 €) y contratar un fontanero local para montar bypass y filtro de sedimentos (180–280 €) te permite controlar la marca exacta instalada.",
      },
      {
        question: "¿Cuánto duran las cargas de un sistema TAC frente a polifosfatos?",
        answer:
          "Un cartucho TAC bien prefiltrado dura entre 24 y 36 meses (unos 250.000 litros en una familia media). Los dosificadores de polifosfatos requieren recarga cada 6 meses y no deben usarse en agua destinada a cocción intensiva por encima de 60–70 °C.",
      },
      {
        question: "¿Qué marcas evitar al buscar un descalcificador sin sal?",
        answer:
          "Desconfía de equipos que no indiquen el caudal máximo en m³/h, que aseguren bajar los °fH en un test de gotas sin usar resinas ni ósmosis, o que mezclen modelos de sal en sus comparativas sin avisarlo.",
      },
    ],
    relatedSlugs: [
      "sistemas/tac-vs-electroiman-vs-sal",
      "precios/cuanto-cuesta-instalar-descalcificador-sin-sal",
      "guias/dureza-del-agua-espana-por-provincia",
    ],
  },
  {
    slug: "sistemas/tac-vs-electroiman-vs-sal",
    title: "TAC vs Electromagnético vs Sal: Qué Sistema Elegir según los °fH",
    metaDescription:
      "Diferencias técnicas entre cristalización asistida (TAC), acondicionadores electromagnéticos, polifosfatos e intercambio iónico con sal. Tabla de decisión por dureza °fH y costes a 5 años.",
    kicker: "Análisis Técnico de Tecnologías",
    h1: "TAC vs electromagnético vs polifosfatos vs sal: comparativa por °fH y coste a 5 años",
    keyMetricBadge: "Coste a 5 años: 890 € – 1.750 € según tecnología",
    directAnswer:
      "Hasta 45 °fH, el sistema TAC (800–1.450 € instalado) supera en eficacia al electromagnético (220–740 €, fiable hasta 32 °fH) y a los polifosfatos (210–440 €, solo calderas). Aunque un descalcificador con sal cuesta parecido de entrada (730–1.330 €), suma 475–825 € en sal y 12.000 L de agua en 5 años, siendo necesario solo por encima de 45 °fH.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-06",
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "TAC vs Electromagnético vs Sal", href: "/sistemas/tac-vs-electroiman-vs-sal/" },
    ],
    showCalculator: true,
    serviceOffer: {
      name: "Comparativa técnica e instalación de sistemas antical TAC y sal",
      description:
        "Evaluación técnica entre cristalización asistida TAC, acondicionamiento electromagnético y descalcificación iónica con sal.",
      lowPrice: 210,
      highPrice: 1450,
      priceCurrency: "EUR",
      unitText: "sistema instalado",
      areaServed: ["Madrid", "Barcelona", "Valencia", "Alicante", "Murcia", "Málaga", "Zaragoza"],
    },
    comparisonTable: {
      caption: "Coste total de propiedad (TCO) a 5 años para vivienda de 2 baños y 35 °fH",
      headers: [
        "Parámetro técnico",
        "TAC sin sal",
        "Electromagnético",
        "Polifosfatos",
        "Resinas CON sal",
      ],
      rows: [
        {
          cells: [
            "Inversión inicial (equipo + montaje)",
            "850 – 1.350 €",
            "250 – 750 €",
            "210 – 440 €",
            "730 – 1.330 €",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Gasto acumulado en 5 años",
            "225 – 375 € (cartuchos)",
            "20 – 50 € (luz)",
            "175 – 300 € (cargas)",
            "475 – 825 € (sal + agua)",
          ],
        },
        {
          cells: [
            "Rechazo de agua en 5 años",
            "0 litros",
            "0 litros",
            "0 litros",
            "9.000 – 20.000 litros",
          ],
        },
        {
          cells: [
            "¿Necesita desagüe y enchufe?",
            "No / No",
            "No / Sí (enchufe)",
            "No / No",
            "Sí / Sí (ambos)",
          ],
        },
        {
          cells: [
            "Eficacia en caldera y tuberías",
            "Muy alta (hasta 45 °fH)",
            "Media (baja si >32 °fH)",
            "Alta solo en ACS (<60 °C)",
            "Máxima (0–5 °fH reales)",
          ],
        },
      ],
      footnote:
        "Estimación a 5 años para un consumo medio de 120 m³/año en España (3–4 personas).",
    },
    howTo: sharedInstallHowTo,
    sections: [
      {
        heading: "Cuándo elegir sin sal (TAC) y cuándo no te queda más remedio que usar sal",
        paragraphs: [
          "Elige TAC sin sal si vives en un piso sin desagüe en el punto de entrada, quieres conservar el calcio y magnesio en el agua potable sin añadir sodio, o tu dureza está entre 15 y 42 °fH. La cal dejará un residuo polvoriento fácil de limpiar con un paño seco en lugar de costra calcárea dura.",
          "Elige intercambio iónico con sal si tu agua supera los 45–50 °fH (frecuente en pozos de Murcia, Alicante o Mallorca), tienes mamparas de cristal oscuro sin tratamiento antical o buscas sensación de agua blanda jabonosa en la ducha.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿El agua tratada con TAC es apta para personas hipertensas?",
        answer:
          "Sí. A diferencia de un descalcificador con sal —que intercambia cada ion de calcio por dos de sodio elevando ligeramente la salinidad del agua—, el TAC no añade sodio ni altera la composición mineral.",
      },
      {
        question: "¿Se pueden combinar polifosfatos con un sistema TAC?",
        answer:
          "No es necesario en la acometida general. Si ya instalas un equipo TAC bien dimensionado en la entrada de la vivienda, la caldera queda protegida; añadir polifosfatos solo tiene sentido como protección individual barata (120–250 €) cuando la comunidad no permite tocar la entrada general.",
      },
      {
        question: "¿Por qué fallan algunos descalcificadores electromagnéticos en pisos?",
        answer:
          "Las bobinas inductivas necesitan un tramo recto de tubería (normalmente 30–50 cm de cobre o multicapa) alejado de interferencias y funcionan peor cuando el agua permanece estancada muchas horas o supera los 35 °fH.",
      },
      {
        question: "¿Un equipo sin sal protege las placas de ósmosis inversa?",
        answer:
          "El TAC reduce la incrustación en la membrana de ósmosis respecto al agua sin tratar, aunque como no baja el TDS total, en zonas de >40 °fH conviene mantener la limpieza periódica de prefiltros.",
      },
    ],
    relatedSlugs: [
      "comparativa/mejores-descalcificadores-sin-sal",
      "guias/dureza-del-agua-espana-por-provincia",
      "precios/cuanto-cuesta-instalar-descalcificador-sin-sal",
    ],
  },
  {
    slug: "guias/dureza-del-agua-espana-por-provincia",
    title: "Dureza del Agua en España por Provincia (°fH) y Equipo Recomendado",
    metaDescription:
      "Mapa de dureza del agua en España en grados franceses (°fH): Madrid, Barcelona, Valencia, Alicante, Murcia, Málaga, Sevilla, Palma y Zaragoza. Qué sistema sin sal elegir según tu ciudad.",
    kicker: "Datos Hidrográficos · Grados Franceses (°fH)",
    h1: "Dureza del agua en España por provincia (°fH): tabla real y sistema recomendado",
    keyMetricBadge: "4 °fH (Madrid) a 50 °fH (Murcia / Levante)",
    directAnswer:
      "La dureza del agua en España oscila entre 4–12 °fH en Madrid capital y 30–50 °fH en Valencia, Alicante, Murcia y Baleares. Entre 15 y 42 °fH un descalcificador sin sal TAC (750–1.250 € instalado) protege calderas y grifería sin desperdiciar agua; por debajo de 15 °fH no necesitas descalcificador y por encima de 45 °fH conviene valorar sal.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-06",
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Dureza del agua por provincia", href: "/guias/dureza-del-agua-espana-por-provincia/" },
    ],
    showCalculator: true,
    serviceOffer: {
      name: "Diagnóstico de dureza (°fH) e instalación de descalcificador en España",
      description:
        "Medición de dureza del agua en grados franceses y recomendación técnica por provincia en España.",
      lowPrice: 600,
      highPrice: 1450,
      priceCurrency: "EUR",
      unitText: "equipo instalado",
      areaServed: [
        "Madrid",
        "Barcelona",
        "Valencia",
        "Alicante",
        "Murcia",
        "Málaga",
        "Sevilla",
        "Palma",
        "Zaragoza",
      ],
    },
    comparisonTable: {
      caption: "Dureza media en grados franceses (°fH) por principales áreas metropolitanas de España",
      headers: [
        "Provincia / Ciudad",
        "Dureza típica (°fH)",
        "Clasificación",
        "Sistema sin sal recomendado",
        "Presupuesto estimado (€)",
      ],
      rows: [
        {
          cells: [
            "Madrid (centro / sierra)",
            "4 – 10 °fH (12–18 °fH sur/pozos)",
            "Blanda (salvo sur/pozos)",
            "No necesario / Polifosfatos en pozos",
            "0 – 350 €",
          ],
        },
        {
          cells: [
            "Sevilla",
            "12 – 22 °fH",
            "Blanda a media",
            "Polifosfatos o TAC compacto",
            "240 – 950 €",
          ],
        },
        {
          cells: [
            "Barcelona (AMB)",
            "22 – 38 °fH",
            "Dura",
            "TAC (Watts OneFlow / ScaleStop)",
            "850 – 1.300 €",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Zaragoza",
            "26 – 38 °fH",
            "Dura (sulfatos)",
            "TAC + prefiltro 5 micras",
            "880 – 1.320 €",
          ],
        },
        {
          cells: [
            "Málaga y Costa del Sol",
            "24 – 42 °fH",
            "Dura a muy dura",
            "TAC alta capacidad",
            "900 – 1.400 €",
          ],
        },
        {
          cells: [
            "Valencia y área metropolitana",
            "32 – 46 °fH",
            "Muy dura",
            "TAC doble etapa (o sal si >45 °fH)",
            "950 – 1.500 €",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Alicante y Palma de Mallorca",
            "30 – 48 °fH",
            "Muy dura",
            "TAC 2,0 m³/h (o sal si >45 °fH)",
            "950 – 1.500 €",
          ],
        },
        {
          cells: [
            "Murcia y Campo de Cartagena",
            "34 – 50 °fH",
            "Extrema",
            "TAC >2 m³/h o Resinas con sal",
            "980 – 1.550 €",
          ],
        },
      ],
      footnote:
        "1 °fH equivale a 10 mg/L de CaCO3 (1 °dH alemán = 1,78 °fH). Los valores varían según mezcla de embalses, desalinizadora o pozo local.",
    },
    howTo: sharedInstallHowTo,
    sections: [
      {
        heading: "Cómo convertir grados alemanes (°dH) y ppm a grados franceses (°fH)",
        paragraphs: [
          "Muchos test vendidos en Amazon muestran la dureza en ppm (mg/L de CaCO3) o en grados alemanes (°dH). Para no equivocar el dimensionamiento de tu equipo: divide los ppm entre 10 para obtener °fH (por ejemplo, 350 ppm = 35 °fH), o multiplica los °dH por 1,78 (20 °dH = 35,6 °fH).",
          "A partir de 20 °fH el sarro empieza a obstruir intercambiadores de calderas de condensación en 2–3 años; a partir de 30 °fH afecta visiblemente a mamparas, lavavajillas y cabezales de ducha.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿A partir de cuántos °fH merece la pena instalar un descalcificador sin sal?",
        answer:
          "Se recomienda a partir de 20 °fH (agua media-dura). Por debajo de 15 °fH (como el centro de Madrid, Galicia o País Vasco interior), la inversión en un equipo de entrada general rara vez se amortiza frente al mantenimiento normal de electrodomésticos.",
      },
      {
        question: "¿Por qué varía tanto la dureza del agua en Barcelona o Málaga según el mes?",
        answer:
          "En periodos de sequía las compañías aumentan el aporte de agua desalinizada o de pozos subterráneos respecto a los embalses, elevando la dureza de 22 °fH hasta 38–42 °fH en pocas semanas.",
      },
      {
        question: "¿Un descalcificador sin sal sirve si mi agua supera los 45 °fH?",
        answer:
          "Un equipo TAC sigue protegiendo tuberías y calderas frente a la incrustación dura, pero en aguas extremas (>45 °fH) seguirás viendo polvillo blanco residual al evaporarse las gotas. En ese umbral conviene valorar un equipo con sal o mayor tiempo de contacto.",
      },
      {
        question: "¿Dónde consultar la dureza exacta de mi código postal?",
        answer:
          "Puedes consultarla en el Sistema de Información Nacional de Agua de Consumo (SINAC) del Ministerio de Sanidad buscando tu zona de abastecimiento, o con un test colorimétrico de gotas de 12 €.",
      },
    ],
    relatedSlugs: [
      "zonas/valencia",
      "zonas/barcelona",
      "zonas/murcia",
      "comparativa/mejores-descalcificadores-sin-sal",
    ],
  },
  {
    slug: "precios/cuanto-cuesta-instalar-descalcificador-sin-sal",
    title: "Cuánto Cuesta Instalar un Descalcificador sin Sal en España (2026)",
    metaDescription:
      "Desglose real de precios para comprar e instalar un descalcificador sin sal en España: equipo (120–1.480 €), mano de obra de fontanero (180–320 €), bypass, prefiltro y coste de mantenimiento anual.",
    kicker: "Presupuestos Reales · Mano de Obra y Recambios",
    h1: "Cuánto cuesta instalar un descalcificador sin sal en España: desglose completo",
    keyMetricBadge: "780 € – 1.750 € llave en mano (TAC) · 210–440 € polifosfatos",
    directAnswer:
      "Instalar un descalcificador sin sal en España cuesta entre 780 € y 1.750 € llave en mano para un sistema TAC de vivienda completa hasta 45 °fH (600–1.450 € el equipo y 180–300 € el fontanero). Los dosificadores de polifosfatos (<30 °fH) cuestan 210–440 € instalados y los electromagnéticos entre 220 € y 850 € según caudal.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-06",
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Precios de instalación", href: "/precios/cuanto-cuesta-instalar-descalcificador-sin-sal/" },
    ],
    showCalculator: true,
    serviceOffer: {
      name: "Instalación profesional de descalcificador sin sal en vivienda",
      description:
        "Montaje en acometida general con filtro de sedimentos, bypass de 3 llaves y puesta en marcha en España.",
      lowPrice: 210,
      highPrice: 1750,
      priceCurrency: "EUR",
      unitText: "instalación completa",
      areaServed: [
        "Madrid",
        "Barcelona",
        "Valencia",
        "Alicante",
        "Murcia",
        "Málaga",
        "Sevilla",
        "Palma",
        "Zaragoza",
      ],
    },
    comparisonTable: {
      caption: "Desglose de partidas en la instalación de un descalcificador sin sal (IVA incluido orientativo)",
      headers: [
        "Concepto / Partida",
        "Sistema TAC (vivienda)",
        "Electromagnético",
        "Polifosfatos (caldera)",
        "Referencia CON sal",
      ],
      rows: [
        {
          cells: [
            "Equipo principal",
            "600 – 1.450 €",
            "220 – 650 €",
            "120 – 260 €",
            "480 – 890 €",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Prefiltro sedimentos + bypass 3 llaves",
            "65 – 110 €",
            "No obligatorio (recomendado)",
            "Incluido o +45 €",
            "75 – 120 €",
          ],
        },
        {
          cells: [
            "Mano de obra fontanero",
            "150 – 260 € (2 h)",
            "0 – 120 €",
            "80 – 150 € (1 h)",
            "220 – 380 € (+ desagüe)",
          ],
        },
        {
          cells: [
            "Coste total llave en mano",
            "815 – 1.820 €",
            "220 – 770 €",
            "200 – 455 €",
            "775 – 1.390 €",
          ],
          highlighted: true,
        },
      ],
      footnote:
        "La mano de obra varía según accesibilidad de la montante (multicapa/PEX vs cobre o acero galvanizado antiguo) y provincia.",
    },
    howTo: sharedInstallHowTo,
    sections: [
      {
        heading: "Factores que encarecen o abaratan el presupuesto del fontanero",
        paragraphs: [
          "Si tu vivienda tiene la llave de paso general en galería o garaje con tubería vista en multicapa o PEX, un instalador tarda menos de 2 horas y cobra entre 160 € y 220 € por montaje completo con bypass. El precio sube a 280–340 € si hay que abrir registro en pladur, adaptar roscas de hierro galvanizado antiguo o instalar válvula reductora de presión.",
          "Frente a un descalcificador de sal, te ahorras la obra de llevar tubo hasta un desagüe con sifón sanitario y el tendido de un enchufe cercano —que en pisos ya terminados suele añadir 150–300 € extra.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Puedo instalar un descalcificador sin sal yo mismo?",
        answer:
          "Los modelos electromagnéticos de bobina exterior se colocan sin cortar tubería en 20 minutos. Para equipos TAC y polifosfatos que cortan la acometida general (18–25 mm), es muy recomendable contar con un fontanero para montar el bypass y garantizar la estanqueidad de la vivienda.",
      },
      {
        question: "¿Qué incluye exactamente un presupuesto serio de instalación?",
        answer:
          "Debe incluir desplazamiento, corte de acometida, racores/latiguillos reforzados, bypass de tres llaves para mantenimiento, filtro previo de sedimentos de 5–20 micras y prueba de presión sin fugas.",
      },
      {
        question: "¿Cuánto cuesta el recambio de un cartucho TAC como Watts OneFlow?",
        answer:
          "Un cartucho de recambio oficial cuesta entre 140 € y 230 € según el modelo (10\" o 20\") y se sustituye cada 2 a 3 años, lo que equivale a 50–75 € anuales sin compra mensual de sacos de sal.",
      },
      {
        question: "¿Es obligatorio poner reductor de presión antes del equipo?",
        answer:
          "Si la presión de red en tu edificio supera los 5 bar (habitual en plantas bajas o zonas con grupo de presión), es imprescindible instalar una válvula reductora (45–80 €) para proteger los vasos filtrantes y evitar golpes de ariete.",
      },
    ],
    relatedSlugs: [
      "comparativa/mejores-descalcificadores-sin-sal",
      "sistemas/tac-vs-electroiman-vs-sal",
      "guias/dureza-del-agua-espana-por-provincia",
    ],
  },
  // 7 páginas programáticas /zonas/{ciudad}/
  {
    slug: "zonas/madrid",
    title: "Descalcificadores sin Sal en Madrid: Dureza (°fH) y Precios (2026)",
    metaDescription:
      "¿Necesitas descalcificador sin sal en Madrid? Dureza real del agua del Canal de Isabel II (4–10 °fH) frente a pozos y sur de la provincia (12–18 °fH) y precios de instalación.",
    kicker: "Guía Local · Comunidad de Madrid",
    h1: "Descalcificadores sin sal en Madrid: cuándo merece la pena según tu zona (°fH)",
    keyMetricBadge: "4–10 °fH (Capital) · 12–18 °fH (Sur / Pozos)",
    directAnswer:
      "En Madrid capital y el norte (Canal de Isabel II), el agua es muy blanda (4–10 °fH) y no necesitas descalcificador. En municipios del sur-este o chalets con pozo privado (12–18 °fH), un dosificador de polifosfatos (210–390 € instalado) o un equipo TAC compacto (780–1.150 €) protege la caldera sin desperdiciar agua ni añadir sal.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-06",
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Madrid", href: "/zonas/madrid/" },
    ],
    showCalculator: true,
    serviceOffer: {
      name: "Asesoramiento e instalación antical sin sal en Madrid",
      description:
        "Evaluación de dureza en Madrid centro, sierra, corredor del Henares y zona sur con instalación en vivienda.",
      lowPrice: 210,
      highPrice: 1150,
      priceCurrency: "EUR",
      unitText: "equipo instalado",
      areaServed: ["Madrid", "Getafe", "Alcalá de Henares", "Móstoles", "Pozuelo de Alarcón"],
    },
    comparisonTable: {
      caption: "Opciones antical en la Comunidad de Madrid según origen del suministro",
      headers: ["Zona de Madrid", "Dureza (°fH)", "Recomendación técnica", "Presupuesto instalado (€)"],
      rows: [
        {
          cells: ["Madrid centro / Norte / Sierra", "4 – 10 °fH", "No instalar descalcificador (agua blanda)", "0 €"],
          highlighted: true,
        },
        {
          cells: ["Corredor del Henares / Sur", "10 – 16 °fH", "Polifosfatos en caldera si hay cal puntual", "210 – 380 €"],
        },
        {
          cells: ["Urbanizaciones con pozo propio", "18 – 30 °fH", "TAC compacto + filtro de sedimentos", "780 – 1.250 €"],
        },
      ],
      footnote: "Basado en analíticas del Canal de Isabel II y acuíferos terciarios del sur de Madrid.",
    },
    howTo: sharedInstallHowTo,
    sections: [
      {
        heading: "Evita compras innecesarias si estás conectado al Canal de Isabel II",
        paragraphs: [
          "Muchos portales venden descalcificadores en toda España sin distinguir que Madrid capital tiene una de las aguas más blandas de Europa (4 a 10 °fH). Instalar un equipo caro en una vivienda conectada a embalses de granito de la sierra no aporta beneficio perceptible.",
          "Solo en captaciones de pozo del acuífero detrítico o en trasvases estacionales del sur-este (15–28 °fH) tiene sentido proteger termos y calderas de condensación con polifosfatos o un cartucho TAC.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Hace falta poner descalcificador sin sal en Madrid capital?",
        answer:
          "En el 95 % de Madrid capital no hace falta: el agua del Canal de Isabel II ronda los 4–8 °fH. Solo si tienes pozo propio o notas incrustación en zonas del sur-este (>15 °fH) conviene proteger la caldera.",
      },
      {
        question: "¿Cuánto cuesta instalar un sistema TAC en un chalet con pozo en Madrid?",
        answer:
          "Un equipo TAC de 1,8–2,5 m³/h más filtro previo de sedimentos y mano de obra de fontanero en la Comunidad de Madrid oscila entre 820 € y 1.300 €.",
      },
      {
        question: "¿Un filtro de sedimentos sirve para la cal de Madrid?",
        answer:
          "No, un filtro de 5–20 micras retiene arena y óxidos en suspensión (muy útil en pozos), pero no actúa sobre el calcio disuelto.",
      },
      {
        question: "¿Qué mantenimiento exige en Madrid un equipo de polifosfatos?",
        answer:
          "Recarga de cristales cada 6–9 meses (unos 30–45 €/año) y revisión visual del vaso transparente junto a la caldera.",
      },
    ],
    relatedSlugs: [
      "guias/dureza-del-agua-espana-por-provincia",
      "comparativa/mejores-descalcificadores-sin-sal",
      "zonas/zaragoza",
    ],
  },
  {
    slug: "zonas/barcelona",
    title: "Descalcificadores sin Sal en Barcelona: Dureza (22–38 °fH) y Precios",
    metaDescription:
      "Guía para elegir descalcificador sin sal en Barcelona y Área Metropolitana (22–38 °fH). Comparativa de sistemas TAC sin desagüe para pisos y precios instalados (850–1.350 €).",
    kicker: "Guía Local · Barcelona y Área Metropolitana",
    h1: "Descalcificadores sin sal en Barcelona: sistemas para pisos (22–38 °fH) y precios",
    keyMetricBadge: "22–38 °fH · 850 € – 1.350 € instalado",
    directAnswer:
      "En Barcelona y su Área Metropolitana la dureza del agua oscila entre 22 y 38 °fH según el aporte del Llobregat, Ter y la desalinizadora. Para pisos sin espacio ni desagüe en el cuarto de entrada, un sistema TAC sin sal cuesta 850–1.350 € instalado y frena la cal en calderas y grifería con 0 € en sal y 0 L de rechazo.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-06",
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Barcelona", href: "/zonas/barcelona/" },
    ],
    showCalculator: true,
    serviceOffer: {
      name: "Instalación de descalcificadores sin sal TAC en Barcelona",
      description:
        "Equipos antical sin sal ni desagüe para pisos y casas en Barcelona, Badalona, Hospitalet, Sabadell y Terrassa.",
      lowPrice: 850,
      highPrice: 1350,
      priceCurrency: "EUR",
      unitText: "equipo instalado",
      areaServed: ["Barcelona", "L'Hospitalet de Llobregat", "Badalona", "Sabadell", "Terrassa"],
    },
    comparisonTable: {
      caption: "Comparativa de opciones para pisos y casas en Barcelona (22–38 °fH)",
      headers: ["Solución", "Adecuado para piso sin desagüe", "Coste instalado (€)", "Eficacia en Barcelona"],
      rows: [
        {
          cells: ["TAC (Watts OneFlow / ScaleStop)", "Sí (compacto en galería/armario)", "850 – 1.350 €", "Alta (22–38 °fH)"],
          highlighted: true,
        },
        {
          cells: ["Electromagnético (Dropson EMI)", "Sí (requiere enchufe)", "620 – 1.050 €", "Media-Alta hasta 35 °fH"],
        },
        {
          cells: ["Referencia CON sal (15–25 L)", "Difícil (exige desagüe + sal)", "780 – 1.380 €", "Máxima (<5 °fH)"],
        },
      ],
      footnote: "En el Vallès Occidental y Baix Llobregat la dureza suele situarse en la franja alta (30–38 °fH).",
    },
    howTo: sharedInstallHowTo,
    sections: [
      {
        heading: "Por qué el sistema TAC triunfa en pisos del Eixample, Gràcia y el AMB",
        paragraphs: [
          "La mayoría de pisos en Barcelona tienen la llave de paso en el falso techo del recibidor, en la galería o bajo el fregadero, sin desagüe cercano para evacuar los 2.500 litros anuales de salmuera de un equipo tradicional. Además, subir sacos de 25 kg de sal en fincas sin montacargas resulta incómodo.",
          "Con una dureza habitual de 26–36 °fH en gran parte del área metropolitana, un cartucho TAC de 1,8 m³/h con filtro previo de 5 micras protege la caldera de condensación y evita incrustaciones sin tocar el sabor mineral tras una ósmosis o filtro de carbón.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Qué dureza tiene el agua en Barcelona ciudad?",
        answer:
          "Oscila entre 22 °fH en zonas alimentadas mayoritariamente por el río Ter y 34–38 °fH en distritos con mayor proporción de agua del Llobregat y pozos.",
      },
      {
        question: "¿Cabe un descalcificador sin sal bajo el fregadero o en la galería?",
        answer:
          "Sí. Un equipo TAC doméstico mide unos 35–60 cm de alto y 12–15 cm de diámetro, por lo que cabe en armarios de cocina o junto a la caldera sin necesitar desagüe.",
      },
      {
        question: "¿Cuánto cuesta instalarlo en Barcelona?",
        answer:
          "Entre 850 € y 1.350 € todo incluido (equipo TAC certificado + filtro de sedimentos + bypass + mano de obra de fontanero en Barcelona).",
      },
      {
        question: "¿Funciona también en Sabadell, Terrassa y Sant Cugat?",
        answer:
          "Sí; en el Vallès la dureza suele rondar los 28–38 °fH, dentro del rango óptimo de trabajo del TAC (hasta 45 °fH).",
      },
    ],
    relatedSlugs: [
      "comparativa/mejores-descalcificadores-sin-sal",
      "sistemas/tac-vs-electroiman-vs-sal",
      "zonas/valencia",
    ],
  },
  {
    slug: "zonas/valencia",
    title: "Descalcificadores sin Sal en Valencia: Agua Muy Dura (32–46 °fH) y Precios",
    metaDescription:
      "Descalcificadores sin sal en Valencia y l'Horta para aguas de 32–46 °fH. Comparativa honesta entre TAC alta capacidad y equipos con sal, con precios reales instalados (920–1.500 €).",
    kicker: "Guía Local · Valencia y l'Horta",
    h1: "Descalcificadores sin sal en Valencia: soluciones para agua muy dura (32–46 °fH)",
    keyMetricBadge: "32–46 °fH · 920 € – 1.500 € instalado",
    directAnswer:
      "El agua en Valencia y su área metropolitana registra entre 32 y 46 °fH de dureza por el aporte del Júcar, Túria y acuíferos calcáreos. Un descalcificador TAC sin sal de alta capacidad cuesta entre 920 € y 1.500 € instalado y protege calderas y grifería; si tu zona supera los 45 °fH y buscas cero marcas en mamparas, valora un equipo con sal.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-06",
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Valencia", href: "/zonas/valencia/" },
    ],
    showCalculator: true,
    serviceOffer: {
      name: "Instalación de descalcificadores sin sal en Valencia",
      description:
        "Sistemas TAC de alto caudal y asesoramiento técnico para agua muy dura en Valencia, Paterna, Torrent y Gandía.",
      lowPrice: 920,
      highPrice: 1500,
      priceCurrency: "EUR",
      unitText: "equipo instalado",
      areaServed: ["Valencia", "Torrent", "Paterna", "Sagunto", "Gandía"],
    },
    comparisonTable: {
      caption: "Rendimiento real de sistemas en Valencia con 35–45 °fH",
      headers: ["Tecnología", "Límite en Valencia", "Precio instalado (€)", "Resultado en mamparas y caldera"],
      rows: [
        {
          cells: ["TAC 20\" alta capacidad + 5 µm", "Hasta 45 °fH", "920 – 1.500 €", "Caldera limpia · polvo seco fácil de limpiar"],
          highlighted: true,
        },
        {
          cells: ["Electromagnético básico", "Pierde eficacia >35 °fH", "450 – 950 €", "Insuficiente en picos de 42–46 °fH"],
        },
        {
          cells: ["Intercambio iónico CON sal", "Hasta 80 °fH", "800 – 1.450 €", "0–5 °fH reales · sin marcas de gotas"],
        },
      ],
      footnote: "En l'Horta Sud y Camp de Túria es habitual alcanzar 40–46 °fH.",
    },
    howTo: sharedInstallHowTo,
    sections: [
      {
        heading: "Qué tener en cuenta con la dureza de Valencia (EMIVASA y l'Horta)",
        paragraphs: [
          "Valencia es una de las capitales con mayor concentración de calcio y bicarbonatos de España. Un equipo pequeño de polifosfatos o un imán de 150 € se queda corto en pocos meses y deja que la resistencia del termo acumule costra calcárea.",
          "Si optas por no usar sal (por falta de desagüe o para no aumentar el sodio ni gastar agua), elige un cartucho TAC sobredimensionado (tamaño 20 pulgadas o ≥2,0 m³/h) precedido de un filtro de sedimentos de 5 micras para maximizar el tiempo de contacto del agua con la media cerámica.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Cuántos grados franceses tiene el agua de Valencia?",
        answer:
          "Entre 32 y 42 °fH en Valencia ciudad y hasta 45–46 °fH en varios municipios de l'Horta y Camp de Túria.",
      },
      {
        question: "¿Basta un descalcificador sin sal TAC en Valencia?",
        answer:
          "Sí para proteger la caldera, electrodomésticos y tuberías si se dimensiona bien (≥1,8–2,0 m³/h). No obstante, al secarse el agua sobre cristal oscuro quedará algo de polvo mineral blanco no incrustante.",
      },
      {
        question: "¿Cada cuánto hay que cambiar el cartucho TAC en Valencia?",
        answer:
          "Debido a la alta dureza (35–45 °fH), conviene sustituir la carga cada 24 meses (frente a los 36 meses en zonas de 20 °fH), con un coste aproximado de 170–220 € cada dos años.",
      },
      {
        question: "¿Se puede instalar en un piso de Valencia sin obras?",
        answer:
          "Sí, el montaje se realiza en 2 horas en la galería o sobre el falso techo de entrada sin necesidad de desagüe ni toma de corriente.",
      },
    ],
    relatedSlugs: [
      "zonas/alicante",
      "zonas/murcia",
      "sistemas/tac-vs-electroiman-vs-sal",
    ],
  },
  {
    slug: "zonas/alicante",
    title: "Descalcificadores sin Sal en Alicante: Dureza (30–48 °fH) y Precios",
    metaDescription:
      "Comparativa de descalcificadores sin sal en Alicante, Elche, Benidorm y Torrevieja (30–48 °fH). Precios reales instalados (950–1.520 €) y cuándo conviene TAC vs sal.",
    kicker: "Guía Local · Provincia de Alicante",
    h1: "Descalcificadores sin sal en Alicante: opciones para 30–48 °fH y precios reales",
    keyMetricBadge: "30–48 °fH · 950 € – 1.520 € instalado",
    directAnswer:
      "La provincia de Alicante presenta aguas muy duras de entre 30 y 48 °fH (capital, Elche, Marina Baixa y Vega Baja). Un sistema TAC sin sal dimensionado para alto caudal cuesta 950–1.520 € instalado y protege termos y tuberías sin derrochar agua; en viviendas con >45 °fH o piscinas interiores se recomienda comparar con equipos de sal.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-06",
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Alicante", href: "/zonas/alicante/" },
    ],
    showCalculator: true,
    serviceOffer: {
      name: "Instalación de descalcificadores sin sal en Alicante",
      description:
        "Sistemas antical sin sal TAC y comparativa técnica para viviendas y chalets en Alicante, Elche, Benidorm y Torrevieja.",
      lowPrice: 950,
      highPrice: 1520,
      priceCurrency: "EUR",
      unitText: "equipo instalado",
      areaServed: ["Alicante", "Elche", "Benidorm", "Torrevieja", "Orihuela"],
    },
    comparisonTable: {
      caption: "Comparativa de opciones en la provincia de Alicante (30–48 °fH)",
      headers: ["Sistema", "Rango recomendado en Alicante", "Coste instalado (€)", "Consumo de agua extra"],
      rows: [
        {
          cells: ["TAC alta capacidad (20\")", "30 – 45 °fH (pisos y segundas residencias)", "950 – 1.520 €", "0 litros/año"],
          highlighted: true,
        },
        {
          cells: ["Ánodo galvánico (Aquabion S20)", "30 – 40 °fH", "1.050 – 1.650 €", "0 litros/año"],
        },
        {
          cells: ["Descalcificador CON sal", ">45 °fH o chalets de uso intensivo", "820 – 1.480 €", "2.200 – 4.000 L/año"],
        },
      ],
      footnote: "Ideal en segundas residencias de costa al no requerir vigilancia ni recarga de sal durante ausencias.",
    },
    howTo: sharedInstallHowTo,
    sections: [
      {
        heading: "Ventaja clave en segundas residencias de la Costa Blanca",
        paragraphs: [
          "En apartamentos turísticos o segundas viviendas de Benidorm, Denia, Altea o Torrevieja, los descalcificadores con sal suelen apelmazar la pastilla de sal en el depósito tras meses cerrados o activar regeneraciones por tiempo gastando agua innecesariamente.",
          "Un equipo TAC sin sal queda completamente inactivo cuando no hay flujo de agua y vuelve a proteger la instalación al instante cuando abres el grifo, sin riesgo de desbordamientos en el desagüe.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Qué sistema sin sal aguanta mejor el agua de Alicante y Elche?",
        answer:
          "Un cartucho TAC de 20 pulgadas con prefiltro de sedimentos de 5 micras (como Watts OneFlow OFTWH o ScaleStop equivalente) soporta hasta 45 °fH manteniendo el caudal de 2–3 baños.",
      },
      {
        question: "¿Si mi vivienda está en Torrevieja con agua muy salina/dura, sirve el TAC?",
        answer:
          "El TAC evita que la cal se incruste en calentadores y grifos, pero no elimina el sabor salino ni los cloruros; para beber necesitarás siempre ósmosis inversa bajo fregadero.",
      },
      {
        question: "¿Cuánto cuesta instalarlo en Alicante provincia?",
        answer:
          "Entre 950 € y 1.520 € llave en mano incluyendo equipo de alto caudal, filtro de sedimentos, bypass y mano de obra.",
      },
      {
        question: "¿Cuánto se ahorra en agua frente a un descalcificador de sal en Alicante?",
        answer:
          "Evitas entre 2.200 y 4.000 litros anuales de agua de regeneración y unos 100–150 € al año en sacos de sal.",
      },
    ],
    relatedSlugs: [
      "zonas/murcia",
      "zonas/valencia",
      "precios/cuanto-cuesta-instalar-descalcificador-sin-sal",
    ],
  },
  {
    slug: "zonas/malaga",
    title: "Descalcificadores sin Sal en Málaga y Costa del Sol (24–42 °fH)",
    metaDescription:
      "Precios y comparativa de descalcificadores sin sal en Málaga, Marbella y Costa del Sol (24–42 °fH). Equipos TAC sin desagüe desde 880 € instalados.",
    kicker: "Guía Local · Málaga y Costa del Sol",
    h1: "Descalcificadores sin sal en Málaga y Costa del Sol: dureza (°fH) y precios",
    keyMetricBadge: "24–42 °fH · 880 € – 1.420 € instalado",
    directAnswer:
      "La dureza del agua en Málaga y la Costa del Sol oscila entre 24 y 42 °fH según la mezcla de embalses, pozos y desaladora de Marbella. Un descalcificador sin sal TAC cuesta entre 880 € y 1.420 € instalado, protege termos eléctricos y aerotermia sin necesitar desagüe y ahorra 100–150 €/año frente a la sal.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-06",
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Málaga", href: "/zonas/malaga/" },
    ],
    showCalculator: true,
    serviceOffer: {
      name: "Instalación de descalcificadores sin sal en Málaga y Costa del Sol",
      description:
        "Sistemas antical sin sal TAC para pisos, chalets y aerotermia en Málaga, Marbella, Mijas, Fuengirola y Estepona.",
      lowPrice: 880,
      highPrice: 1420,
      priceCurrency: "EUR",
      unitText: "equipo instalado",
      areaServed: ["Málaga", "Marbella", "Mijas", "Fuengirola", "Estepona", "Vélez-Málaga"],
    },
    comparisonTable: {
      caption: "Opciones recomendadas en Málaga y Costa del Sol (24–42 °fH)",
      headers: ["Sistema", "Dureza ideal", "Precio instalado (€)", "Uso en aerotermia / termo"],
      rows: [
        {
          cells: ["TAC (Watts OneFlow / ScaleStop)", "20 – 45 °fH", "880 – 1.420 €", "Protección óptima sin perder caudal"],
          highlighted: true,
        },
        {
          cells: ["Electromagnético (Dropson)", "20 – 35 °fH", "620 – 1.080 €", "Buena opción en pisos <35 °fH"],
        },
        {
          cells: ["Resinas CON sal", "35 – 60 °fH", "790 – 1.450 €", "Solo si buscas agua blanda al tacto"],
        },
      ],
      footnote: "En la Axarquía y zonas con aporte de pozos en verano la dureza suele subir hacia 36–42 °fH.",
    },
    howTo: sharedInstallHowTo,
    sections: [
      {
        heading: "Protección de equipos de aerotermia y termos en Málaga",
        paragraphs: [
          "En viviendas de obra nueva en Málaga, Teatinos, Rincón de la Victoria o Marbella es habitual contar con sistemas de aerotermia y suelos radiantes cuyo intercambiador sufre obstrucciones rápidas con aguas de 30–40 °fH.",
          "Instalar un cartucho TAC en la acometida general antes de la bomba de calor mantiene el intercambio térmico eficiente sin aportar sodio corrosivo al circuito ni precisar desagüe en cuartos de máquinas.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Cuántos grados franceses (°fH) tiene el agua de Málaga?",
        answer:
          "Entre 24 y 34 °fH en Málaga capital (EMASA) y hasta 36–42 °fH en zonas de la Costa del Sol occidental y Axarquía en épocas de estiaje.",
      },
      {
        question: "¿Un equipo TAC protege los equipos de aerotermia?",
        answer:
          "Sí. Evita la cristalización incrustante de carbonato cálcico en el intercambiador de placas de la aerotermia y prolonga la vida de válvulas mezcladoras.",
      },
      {
        question: "¿Cuánto cuesta instalar un descalcificador sin sal en Marbella o Málaga?",
        answer:
          "Entre 880 € y 1.420 € llave en mano según el caudal necesario (1 a 3+ baños) y accesibilidad de la llave de paso.",
      },
      {
        question: "¿Qué ocurre si dejo el piso cerrado varios meses?",
        answer:
          "A diferencia de un equipo con sal, el sistema TAC no forma puentes de sal ni requiere regeneraciones automáticas durante tu ausencia.",
      },
    ],
    relatedSlugs: [
      "comparativa/mejores-descalcificadores-sin-sal",
      "precios/cuanto-cuesta-instalar-descalcificador-sin-sal",
      "zonas/barcelona",
    ],
  },
  {
    slug: "zonas/murcia",
    title: "Descalcificadores sin Sal en Murcia: Agua Extrema (34–50 °fH) y Precios",
    metaDescription:
      "Análisis honesto para Murcia y Cartagena (34–50 °fH): cuándo funciona un descalcificador sin sal TAC (980–1.550 €) y cuándo debes elegir intercambio iónico con sal.",
    kicker: "Guía Local · Región de Murcia",
    h1: "Descalcificadores sin sal en Murcia: guía técnica para aguas de 34–50 °fH",
    keyMetricBadge: "34–50 °fH · 980 € – 1.550 € instalado",
    directAnswer:
      "La Región de Murcia tiene una de las aguas más duras de España (34–50 °fH). Un sistema TAC sin sal cuesta 980–1.550 € instalado y frena la incrustación dura en calderas hasta 45 °fH; sin embargo, si tu medición supera los 45 °fH o quieres cero marcas blancas en grifos, un equipo con sal (800–1.450 €) ofrece mayor margen.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-06",
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Murcia", href: "/zonas/murcia/" },
    ],
    showCalculator: true,
    serviceOffer: {
      name: "Asesoramiento e instalación antical en Murcia y Cartagena",
      description:
        "Instalación de sistemas TAC de doble etapa y descalcificadores de alto rendimiento para dureza extrema en Murcia.",
      lowPrice: 980,
      highPrice: 1550,
      priceCurrency: "EUR",
      unitText: "equipo instalado",
      areaServed: ["Murcia", "Cartagena", "Lorca", "Molina de Segura", "San Javier"],
    },
    comparisonTable: {
      caption: "Decisión técnica para dureza extrema en la Región de Murcia (34–50 °fH)",
      headers: ["Medición en tu vivienda", "Tecnología recomendada", "Presupuesto instalado (€)", "Nota técnica"],
      rows: [
        {
          cells: ["34 – 44 °fH (sin desagüe)", "TAC 20\" + prefiltro 5 µm", "980 – 1.550 €", "Protege caldera/tubería; polvo seco superficial"],
          highlighted: true,
        },
        {
          cells: ["45 – 55 °fH (con desagüe)", "Intercambio iónico CON sal (30 L)", "820 – 1.480 €", "Reduce dureza real a <5 °fH"],
        },
        {
          cells: ["Cualquier dureza en Murcia", "Imanes / electromagnético barato", "No recomendado", "Superado por la alta carga mineral"],
        },
      ],
      footnote: "Mide primero tus °fH exactos con test de gotas antes de decidir entre TAC y sal en Murcia.",
    },
    howTo: sharedInstallHowTo,
    sections: [
      {
        heading: "Transparencia técnica: por qué no vendemos humo en Murcia",
        paragraphs: [
          "Muchas webs prometen que cualquier equipo sin sal elimina las manchas de cal en Cartagena, Lorca o Murcia capital. Con 45–50 °fH, la concentración de calcio es tan elevada que al secarse una gota en el fregadero siempre quedará un residuo mineral blanco.",
          "Lo que sí logra un cartucho TAC de alto tiempo de contacto es que ese calcio forme microcristales inertes que no se sueldan a la resistencia de la caldera ni taponan las tuberías, evitando averías costosas en pisos donde no es viable instalar un equipo con sal.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Funciona un descalcificador sin sal en Murcia capital o Cartagena?",
        answer:
          "Hasta 42–45 °fH un sistema TAC de tamaño 20\" protege tuberías y calentadores sin incrustación dura. Por encima de 45 °fH recomendamos medir el agua y valorar resinas con sal si dispones de desagüe.",
      },
      {
        question: "¿Por qué no recomiendan polifosfatos como equipo único en Murcia?",
        answer:
          "Porque por encima de 30–35 °fH los polifosfatos se saturan rápido y no ofrecen protección en toda la red de agua caliente.",
      },
      {
        question: "¿Cuánto cuesta un equipo TAC bien dimensionado para Murcia?",
        answer:
          "Entre 980 € y 1.550 € instalado, dado que en esta zona se precisa cartucho de gran volumen (20\") y prefiltrado de 5 micras.",
      },
      {
        question: "¿Cada cuánto se cambia la carga TAC con agua de 42 °fH?",
        answer:
          "Cada 18–24 meses en familias de 3–4 personas, con un coste aproximado de 180–220 € por recambio.",
      },
    ],
    relatedSlugs: [
      "sistemas/tac-vs-electroiman-vs-sal",
      "zonas/alicante",
      "guias/dureza-del-agua-espana-por-provincia",
    ],
  },
  {
    slug: "zonas/zaragoza",
    title: "Descalcificadores sin Sal en Zaragoza: Dureza (26–38 °fH) y Precios",
    metaDescription:
      "Descalcificadores sin sal en Zaragoza para aguas duras del Ebro y Canal Imperial (26–38 °fH). Comparativa TAC vs electromagnético y precios instalados (860–1.340 €).",
    kicker: "Guía Local · Zaragoza y Valle del Ebro",
    h1: "Descalcificadores sin sal en Zaragoza: dureza del agua (26–38 °fH) y precios",
    keyMetricBadge: "26–38 °fH · 860 € – 1.340 € instalado",
    directAnswer:
      "El agua de Zaragoza presenta una dureza media-alta de 26 a 38 °fH con notable presencia de sulfatos y carbonato cálcico. Un descalcificador sin sal TAC cuesta entre 860 € y 1.340 € instalado, evita incrustaciones en calderas de condensación sin consumo de sal (0 €/año) y se monta en 2 horas en pisos sin desagüe.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-06",
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Zaragoza", href: "/zonas/zaragoza/" },
    ],
    showCalculator: true,
    serviceOffer: {
      name: "Instalación de descalcificadores sin sal en Zaragoza",
      description:
        "Sistemas TAC y protección antical sin sal para viviendas en Zaragoza capital, Cuarte, Utebo y alrededores.",
      lowPrice: 860,
      highPrice: 1340,
      priceCurrency: "EUR",
      unitText: "equipo instalado",
      areaServed: ["Zaragoza", "Utebo", "Cuarte de Huerva", "La Muela", "Calatayud"],
    },
    comparisonTable: {
      caption: "Comparativa de sistemas para aguas del Ebro / Yesos en Zaragoza (26–38 °fH)",
      headers: ["Tecnología", "Apto para 26–38 °fH", "Precio instalado (€)", "Mantenimiento anual"],
      rows: [
        {
          cells: ["TAC (Watts OneFlow / ScaleStop)", "Óptimo (hasta 45 °fH)", "860 – 1.340 €", "50 – 75 €/año (cartucho 2–3 años)"],
          highlighted: true,
        },
        {
          cells: ["Electromagnético (Dropson EMI)", "Apto hasta 35 °fH", "600 – 1.050 €", "6 €/año (electricidad)"],
        },
        {
          cells: ["Polifosfatos (caldera)", "Solo apoyo térmico", "210 – 410 €", "40 – 55 €/año"],
        },
      ],
      footnote: "En viviendas con agua mixta de Ebro y Canal Imperial la dureza oscila entre 26 y 36 °fH según época del año.",
    },
    howTo: sharedInstallHowTo,
    sections: [
      {
        heading: "Protección de calderas frente a la dureza del valle del Ebro",
        paragraphs: [
          "Desde la conexión con Yesa la dureza en Zaragoza capital bajó respecto a décadas pasadas, pero sigue situándose entre 26 y 38 °fH con picos en barrios periféricos y urbanizaciones del corredor del Ebro.",
          "Un equipo TAC con prefiltro de sedimentos instalado en la entrada de agua fría de la vivienda protege tanto la caldera de gas como lavadoras y lavavajillas sin alterar la mineralización del agua potable ni necesitar desagüe.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Sigue haciendo falta descalcificador en Zaragoza tras la llegada del agua de Yesa?",
        answer:
          "Con 26–38 °fH el agua sigue clasificándose como dura. Aunque mejora frente a los >45 °fH históricos, conviene proteger calderas de condensación y electrodomésticos con un equipo TAC o polifosfatos.",
      },
      {
        question: "¿Qué precio tiene instalar un descalcificador sin sal en Zaragoza?",
        answer:
          "Un sistema TAC certificado de 1,5–2,0 m³/h cuesta entre 860 € y 1.340 € llave en mano con bypass y filtro de partículas.",
      },
      {
        question: "¿El sistema TAC elimina los sulfatos del agua de Zaragoza?",
        answer:
          "No; ningún descalcificador sin sal (ni uno de sal) elimina sulfatos. Para reducir sulfatos y sabor en agua de beber se combina con un equipo de ósmosis inversa bajo fregadero.",
      },
      {
        question: "¿Cuánto tarda un fontanero en instalarlo en un piso de Zaragoza?",
        answer:
          "Alrededor de 2 horas en la galería o bajo el fregadero, sin obra de albañilería ni conexión a desagüe.",
      },
    ],
    relatedSlugs: [
      "guias/dureza-del-agua-espana-por-provincia",
      "comparativa/mejores-descalcificadores-sin-sal",
      "zonas/madrid",
    ],
  },
];

export function getPageBySlug(slug: string): NichePageData | undefined {
  const normalized = slug.replace(/^\/+|\/+$/g, "");
  return nichePages.find((p) => p.slug === normalized);
}
