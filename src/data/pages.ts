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
  {
    slug: "blog/descalcificador-sin-sal-opiniones-reales-funciona",
    title: "Descalcificador sin sal: ¿funciona realmente? Opiniones y pruebas (2026)",
    metaDescription:
      "Análisis técnico de opiniones reales sobre descalcificadores sin sal (TAC, electromagnéticos y polifosfatos). Por qué el test de gotas sigue marcando °fH, límite real hasta 45 °fH y costes (600–1.500 €).",
    kicker: "Blog Técnico · Pruebas y Opiniones Reales",
    h1: "Descalcificador sin sal: ¿funciona realmente? Opiniones técnicas y pruebas",
    keyMetricBadge: "Eficacia DVGW hasta 45 °fH · 600 € – 1.500 € equipo",
    directAnswer:
      "Un descalcificador sin sal basado en cristalización asistida (TAC, 600–1.500 € más 180–300 € de montaje) sí funciona para proteger tuberías, calderas y electrodomésticos hasta 40–45 °fH. Sin embargo, no reduce la dureza química en un test de gotas ni deja sensación jabonosa, y los imanes baratos (<200 €) pierden eficacia por encima de 25–30 °fH.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Blog", href: "/blog/" },
      { label: "¿Funciona el descalcificador sin sal?", href: "/blog/descalcificador-sin-sal-opiniones-reales-funciona/" },
    ],
    showCalculator: true,
    serviceOffer: {
      name: "Asesoramiento e instalación de sistemas TAC sin sal certificados",
      description:
        "Evaluación técnica de caudal y dureza °fH para instalar descalcificadores sin sal de eficacia probada en viviendas españolas.",
      lowPrice: 600,
      highPrice: 1500,
      priceCurrency: "EUR",
      unitText: "equipo",
      areaServed: ["Madrid", "Barcelona", "Valencia", "Alicante", "Murcia", "Málaga", "Zaragoza"],
    },
    comparisonTable: {
      caption: "Qué esperar realmente según tecnología sin sal frente a opiniones habituales",
      headers: [
        "Tecnología",
        "Incrustación en caldera",
        "Test de gotas (°fH)",
        "Manchas en mampara",
        "Límite fiable",
      ],
      rows: [
        {
          cells: [
            "TAC (Watts OneFlow / ScaleStop)",
            "Evita sarro duro (>90 % reducción DVGW W512)",
            "Sin cambios (mantiene Ca y Mg)",
            "Polvo blanco fino fácil de limpiar",
            "Hasta 45 °fH",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Electromagnético profesional (Dropson)",
            "Protección media-alta en flujo continuo",
            "Sin cambios",
            "Residuo blando variable",
            "Hasta 32–35 °fH",
          ],
        },
        {
          cells: [
            "Imanes pasivos económicos (<180 €)",
            "Eficacia muy errática con agua parada",
            "Sin cambios",
            "Mantiene costra calcárea en >25 °fH",
            "Máx. 20–25 °fH",
          ],
        },
        {
          cells: [
            "Polifosfatos / Silifosfatos",
            "Alta por debajo de 60 °C",
            "Sin cambios",
            "No evita manchas en sanitarios",
            "Hasta 30 °fH",
          ],
        },
      ],
      footnote:
        "Las opiniones negativas suelen deberse a esperar agua químicamente blanda (<5 °fH) o usar imanes pasivos en aguas >35 °fH.",
    },
    sections: [
      {
        heading: "Por qué el test de gotas sigue marcando los mismos °fH tras instalar TAC",
        paragraphs: [
          "La fuente número uno de reseñas negativas en internet es medir el agua del grifo con un reactivo colorimétrico o un medidor TDS tras instalar un equipo sin sal y comprobar que sigue marcando 32 °fH o 380 ppm.",
          "Un acondicionador TAC no elimina los iones de calcio ni de magnesio: los nuclea sobre perlas cerámicas poliméricas para convertir el bicarbonato disuelto en microcristales estables de aragonito. Esos cristales viajan en suspensión sin adherirse al cobre o al acero inoxidable, pero siguen contabilizando como dureza total en cualquier test químico.",
        ],
        bullets: [
          "No añade sodio al agua de boca (a diferencia del intercambio iónico con sal).",
          "Los microcristales atraviesan la caldera de condensación sin formar costra aislante.",
          "El residuo al evaporarse en encimeras negras o mamparas es polvo seco no incrustante.",
        ],
      },
      {
        heading: "Qué dicen las pruebas independientes (DVGW W512) y los fontaneros",
        paragraphs: [
          "Los sistemas TAC de gama profesional (como Watts OneFlow o NextScaleStop) superan el protocolo alemán DVGW W512 / IAPMO, que mide la reducción de precipitación calcárea en intercambiadores térmicos a 80 °C con eficiencias superiores al 90 % frente a tuberías sin tratar.",
          "En contraste, los collarines magnéticos económicos de 60–150 € muestran resultados inconsistentes en viviendas reales porque el agua permanece estancada 6–10 horas cada noche y el campo magnético pierde efecto antes de llegar a la caldera.",
        ],
        bullets: [
          "Exige un tiempo de contacto adecuado: cartucho de 10\" hasta 1,8 m³/h y 20\" por encima de 2,0 m³/h.",
          "Imprescindible prefiltro de sedimentos de 5–20 micras para que el lodo o hierro no sature la resina TAC.",
          "Vida útil del medio filtrante: 2 a 3 años (45–75 €/año prorrateados).",
        ],
      },
      {
        heading: "Cuándo las opiniones negativas tienen razón: los 3 límites físicos",
        paragraphs: [
          "Ningún sistema sin sal ofrece sensación jabonosa extrema en la ducha ni deja la mampara de cristal transparente sin secarla tras cada uso en ciudades como Valencia (40 °fH) o Alicante (45 °fH).",
          "Además, por encima de 45–50 °fH o en aguas de pozo con hierro (>0,3 mg/L) o sílice elevada, el rendimiento del TAC cae y un descalcificador tradicional de resinas con sal sigue siendo la única vía para bajar la dureza real por debajo de 5 °fH.",
        ],
        bullets: [
          "No usar sin desferrización previa si el agua supera 0,3 mg/L de hierro o 0,05 mg/L de manganeso.",
          "Si tienes mamparas oscuras sin tratamiento antical y >42 °fH, valora un equipo con sal.",
          "Presupuesto realista instalado en vivienda habitual: 780–1.550 € llave en mano.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Por qué hay opiniones tan opuestas sobre los descalcificadores sin sal?",
        answer:
          "Porque bajo el término 'sin sal' se venden desde imanes de 70 € sin certificación hasta equipos TAC con protocolo DVGW W512 de 900 €. Además, quien espera jabón más espumoso o 0 marcas al secarse el agua se siente decepcionado porque el calcio sigue presente en forma de microcristal.",
      },
      {
        question: "¿Sirve un descalcificador sin sal si el agua tiene 40 °fH?",
        answer:
          "Sí, un equipo TAC dimensionado con cartucho 20\" y prefiltro protege la caldera y la grifería hasta 45 °fH. Por encima de 45 °fH es recomendable pasar a intercambio iónico con sal si tienes espacio y desagüe.",
      },
      {
        question: "¿Cuánto dura el cartucho de un equipo TAC antes de perder eficacia?",
        answer:
          "Entre 24 y 36 meses según el volumen de agua consumido y la dureza de entrada. El recambio cuesta entre 130 € y 220 € cada 2–3 años, unos 45–75 € al año sin manipular sacos de sal.",
      },
      {
        question: "¿Puedo probar si mi instalación ya mejora en las primeras semanas?",
        answer:
          "Sí: en 2–4 semanas notarás que los aireadores de los grifos dejan de obstruirse con piedra dura y que las gotas secas en acero inoxidable se retiran pasando un paño sin usar productos ácidos.",
      },
    ],
    relatedSlugs: [
      "comparativa/mejores-descalcificadores-sin-sal",
      "sistemas/tac-vs-electroiman-vs-sal",
      "zonas/valencia",
      "precios/cuanto-cuesta-instalar-descalcificador-sin-sal",
    ],
  },
  {
    slug: "blog/como-proteger-caldera-y-aerotermia-de-la-cal",
    title: "Cómo proteger caldera y aerotermia de la cal sin sal (Guía 2026)",
    metaDescription:
      "Protege el intercambiador de placas de tu caldera de condensación o aerotermia frente a la cal sin instalar descalcificador de sal: TAC, polifosfatos <60 °C, temperatura ACS y costes (120–1.450 €).",
    kicker: "Blog Técnico · Calderas y Aerotermia",
    h1: "Cómo proteger tu caldera y aerotermia de la cal sin instalar descalcificador de sal",
    keyMetricBadge: "Ahorra 350–650 € en intercambiador · Límite ACS 55 °C",
    directAnswer:
      "Para proteger una caldera de condensación o equipo de aerotermia sin usar sal, instala un sistema TAC en la acometida (780–1.450 € instalado, válido hasta 45 °fH) o un dosificador de polifosfatos alimentarios en la entrada de agua fría de la caldera (210–440 €, válido hasta 30 °fH y 60 °C), ajustando el ACS a 50–55 °C.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Blog", href: "/blog/" },
      { label: "Proteger caldera y aerotermia", href: "/blog/como-proteger-caldera-y-aerotermia-de-la-cal/" },
    ],
    showCalculator: false,
    serviceOffer: {
      name: "Protección antical sin sal para calderas y aerotermia",
      description:
        "Instalación de equipos TAC y dosificadores de polifosfatos para proteger intercambiadores de placas y acumuladores de aerotermia sin rechazo de agua.",
      lowPrice: 210,
      highPrice: 1450,
      priceCurrency: "EUR",
      unitText: "instalación completa",
      areaServed: ["Madrid", "Barcelona", "Valencia", "Alicante", "Murcia", "Málaga", "Zaragoza"],
    },
    comparisonTable: {
      caption: "Opciones sin sal para proteger calderas y aerotermia según dureza (°fH)",
      headers: [
        "Solución",
        "Punto de montaje",
        "Dureza y temperatura límite",
        "Precio instalado (€)",
        "Cobertura",
      ],
      rows: [
        {
          cells: [
            "Cristalización TAC + prefiltro 5 µm",
            "Entrada general vivienda",
            "Hasta 45 °fH · Resiste 75–80 °C en placas",
            "780 – 1.450 €",
            "Caldera/aerotermia + toda la casa",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Dosificador polifosfatos / silifosfatos",
            "Entrada agua fría de la caldera",
            "Hasta 30 °fH · Máx. 60 °C (pierde efecto >65 °C)",
            "210 – 440 €",
            "Solo circuito ACS de caldera",
          ],
        },
        {
          cells: [
            "Filtro magnético de lodos (circuito cerrado)",
            "Retorno de calefacción / aerotermia",
            "Independiente de °fH (protege bomba)",
            "160 – 290 €",
            "Solo circuito cerrado de radiadores/suelo",
          ],
        },
      ],
      footnote:
        "No confundir el agua sanitaria (ACS), donde entra agua nueva con cal cada día, con el circuito cerrado de calefacción.",
    },
    howTo: {
      title: "Protocolo técnico para proteger caldera o aerotermia sin sal",
      totalTimeIso: "PT2H",
      steps: [
        {
          name: "Diferenciar circuito de ACS y circuito cerrado de calefacción",
          text: "El aporte diario de cal entra por el agua fría sanitaria (ACS) que pasa por el intercambiador de placas o el acumulador de aerotermia. El circuito cerrado solo requiere inhibidor y filtro magnético de lodos en el retorno.",
          duration: "PT15M",
        },
        {
          name: "Elegir TAC o polifosfatos según los °fH de tu zona",
          text: "Si tu agua tiene entre 15 y 30 °fH y solo quieres proteger la caldera en piso sin espacio, instala un dosificador de polifosfatos en la entrada fría de la caldera. Entre 25 y 45 °fH (o con aerotermia con interacumulador), opta por TAC en la acometida general.",
          duration: "PT20M",
        },
        {
          name: "Limitar la temperatura de consigna ACS a 50–55 °C",
          text: "La velocidad de precipitación del carbonato cálcico se dispara por encima de 55–60 °C. Ajustar la caldera a 48–52 °C (o la aerotermia a 50–55 °C con ciclo antilegionela semanal) reduce drásticamente el sarro y mejora el COP.",
          duration: "PT10M",
        },
        {
          name: "Añadir prefiltro de 5–20 micras y válvula de corte",
          text: "Coloca un cartucho de sedimentos antes del equipo antical para retener arenilla de red y evitar que obstruya los microcanales del intercambiador de placas.",
          duration: "PT1H15M",
        },
      ],
    },
    sections: [
      {
        heading: "Por qué la cal destruye los intercambiadores de placas y reduce el COP",
        paragraphs: [
          "Las calderas de condensación modernas y las bombas de calor aerotérmicas utilizan intercambiadores de placas de acero inoxidable con canales de apenas 1,5–2,5 mm de paso. Cuando el agua dura (>20 °fH) supera los 55 °C, el bicarbonato cálcico pierde CO2 y precipita como calcita sólida sobre las placas.",
          "Cada milímetro de incrustación actúa como aislante térmico: reduce la transferencia de calor entre un 8 % y un 15 %, dispara la factura de gas o electricidad y termina provocando golpes de ariete, error de caudal o perforación del intercambiador (reparación de 350–650 €).",
        ],
        bullets: [
          "Los fabricantes de calderas y aerotermia suelen exigir tratamiento antical a partir de 20–25 °fH para mantener la garantía del intercambiador.",
          "En aerotermia con depósito ACS de 150–300 L el agua permanece caliente horas: la estabilidad térmica del TAC supera ampliamente a los polifosfatos.",
        ],
      },
      {
        heading: "Polifosfatos vs TAC en calderas y termos eléctricos",
        paragraphs: [
          "Un dosificador de polifosfatos de grado alimentario cuesta entre 120 € y 260 € más montaje y libera trazas (<5 ppm) que mantienen el calcio en suspensión mientras el agua no supere los 60 °C. Es la solución más barata para una caldera instantánea en pisos con dureza moderada (15–30 °fH).",
          "Sin embargo, en termos eléctricos con resistencia sumergida a 70–80 °C o en acumuladores de aerotermia con ciclo antilegionela semanal a 65 °C, los polifosfatos pierden su capacidad secuestrante y se degradan. En esos escenarios o por encima de 30 °fH es obligatorio subir a cristalización TAC.",
        ],
        bullets: [
          "Polifosfatos: recarga de cristales cada 6–12 meses (35–60 €/año).",
          "TAC: resiste picos de temperatura hasta 80 °C sin liberar el calcio cristalizado.",
          "Nunca uses agua osmotizada o descalcificada por debajo de 4–5 °fH en el llenado del circuito de aluminio-silicio sin consultar el manual de la caldera.",
        ],
      },
      {
        heading: "Cuidado con el circuito cerrado: qué necesita realmente tu aerotermia",
        paragraphs: [
          "Muchos propietarios instalan un descalcificador pensando en el suelo radiante o los radiadores. El circuito primario es cerrado: tras el llenado inicial, esa agua no se renueva y su calcio inicial se agota en semanas sin causar nuevas incrustaciones, salvo que haya fugas con rellenado constante.",
          "El enemigo real del circuito de calefacción o aerotermia son los lodos de magnetita y óxido. Para proteger el circulador modulante y las válvulas de tres vías debes instalar un filtro desfangador magnético en el retorno y mantener el pH entre 7,0 y 8,5 con inhibidor anticorrosivo.",
        ],
        bullets: [
          "Desfangador magnético en retorno: 160–290 € instalado, limpieza en 5 minutos al año.",
          "Si la presión de la caldera cae cada mes, repara la microfuga antes de seguir metiendo agua nueva cargada de cal.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Un descalcificador de polifosfatos invalida el agua para cocinar o ducharse?",
        answer:
          "No si utiliza cargas certificadas de polifosfato/silifosfato de grado alimentario (norma EN 1208). Aun así, como dosifica directamente en la línea protegida, suele montarse exclusivamente en la entrada de agua fría de la caldera o termo.",
      },
      {
        question: "¿Qué temperatura pongo en mi caldera o aerotermia para generar menos cal?",
        answer:
          "Fija el agua caliente sanitaria (ACS) entre 48 °C y 52 °C en calderas instantáneas para no mezclar tanto con agua fría, y entre 50 °C y 55 °C en depósitos de aerotermia (activando el choque térmico antilegionela solo una vez por semana).",
      },
      {
        question: "¿Sirve el sistema TAC para proteger la resistencia de un termo eléctrico?",
        answer:
          "Sí. Como los microcristales de aragonito formados por el medio TAC no se adhieren ni siquiera sobre resistencias blindadas a 75 °C, evita la típica capa blanca que quema el ánodo de magnesio y dispara el consumo eléctrico.",
      },
      {
        question: "¿El agua descalcificada con sal puede corroer el intercambiador de aluminio de mi caldera?",
        answer:
          "Un agua con sal llevada a 0 °fH y conductividad alta puede acelerar la corrosión en ciertos intercambiadores de aluminio-silicio si se usa para llenar el circuito cerrado de calefacción. El sistema TAC mantiene la química equilibrada (pH y dureza) sin ese riesgo.",
      },
    ],
    relatedSlugs: [
      "sistemas/tac-vs-electroiman-vs-sal",
      "comparativa/mejores-descalcificadores-sin-sal",
      "zonas/barcelona",
      "zonas/zaragoza",
    ],
  },
  {
    slug: "blog/agua-dura-espana-mapa-cuando-necesitas-descalcificador",
    title: "Agua dura en España: a partir de cuántos °fH necesitas descalcificador",
    metaDescription:
      "Mapa técnico de dureza del agua en España (°fH) y umbral exacto para instalar descalcificador: qué hacer por debajo de 15 °fH, entre 15–45 °fH (TAC sin sal) y por encima de 45 °fH.",
    kicker: "Blog Técnico · Dureza del Agua en España",
    h1: "Agua dura en España: a partir de cuántos °fH necesitas descalcificador",
    keyMetricBadge: "Umbral clave: >20 °fH protección · >25 °fH TAC sin sal",
    directAnswer:
      "Necesitas proteger caldera y electrodomésticos a partir de 20 °fH (200 ppm) y un descalcificador general desde 25 °fH. Entre 25 y 45 °fH (Barcelona, Zaragoza, Málaga o Valencia) un sistema TAC sin sal (780–1.450 € instalado) resuelve las incrustaciones; por encima de 45–50 °fH (Alicante, Murcia, Baleares) suele requerirse equipo con sal.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Blog", href: "/blog/" },
      { label: "A partir de cuántos °fH necesitas descalcificador", href: "/blog/agua-dura-espana-mapa-cuando-necesitas-descalcificador/" },
    ],
    showCalculator: true,
    serviceOffer: {
      name: "Estudio de dureza °fH y selección de equipo antical en España",
      description:
        "Recomendación técnica y presupuesto según los grados franceses (°fH) exactos de tu municipio o código postal en España.",
      lowPrice: 210,
      highPrice: 1550,
      priceCurrency: "EUR",
      unitText: "solución instalada",
      areaServed: ["Madrid", "Barcelona", "Valencia", "Alicante", "Murcia", "Málaga", "Sevilla", "Palma", "Zaragoza"],
    },
    comparisonTable: {
      caption: "Escala de decisión técnica según dureza del agua (°fH) en España",
      headers: [
        "Rango de dureza (°fH)",
        "Clasificación y ppm",
        "Ciudades ejemplo en España",
        "Decisión recomendada",
        "Presupuesto orientativo",
      ],
      rows: [
        {
          cells: [
            "< 15 °fH",
            "Muy blanda / Blanda (<150 ppm)",
            "Madrid centro (4–8 °fH), Vigo, Bilbao, Oviedo",
            "No necesitas descalcificador (solo filtro sedimentos opcional)",
            "0 – 90 €",
          ],
        },
        {
          cells: [
            "15 – 25 °fH",
            "Media / Ligeramente dura (150–250 ppm)",
            "Sevilla (16–22 °fH), Córdoba, sur de Madrid (15–22 °fH)",
            "Polifosfatos en caldera o TAC compacto si hay termo/aerotermia",
            "210 – 950 €",
          ],
        },
        {
          cells: [
            "25 – 45 °fH",
            "Dura / Muy dura (250–450 ppm)",
            "Barcelona (28–38 °fH), Zaragoza (26–38 °fH), Málaga (25–40 °fH), Valencia (35–42 °fH)",
            "TAC sin sal en acometida general (0 L rechazo, sin sal)",
            "780 – 1.450 €",
          ],
          highlighted: true,
        },
        {
          cells: [
            "> 45 °fH",
            "Extrema (>450 ppm)",
            "Alicante sur (40–52 °fH), Murcia (40–55 °fH), Palma (40–60 °fH)",
            "Resinas con sal (si hay desagüe) o TAC 20\" sobredimensionado",
            "980 – 1.550 €",
          ],
        },
      ],
      footnote:
        "Conversión rápida: 1 °fH = 10 mg/L CaCO3 (ppm). 1 °dH alemán = 1,78 °fH.",
    },
    sections: [
      {
        heading: "La frontera geológica de la cal en España: silícea vs calcárea",
        paragraphs: [
          "España está dividida en dos grandes bloques hidrogeológicos. El cuadrante noroeste y el sistema central (Galicia, Asturias, Cantabria, gran parte del País Vasco, Extremadura y Madrid abastecida por el Canal de Isabel II) cuentan con aguas blandas de 3 a 12 °fH procedentes de granito y pizarra.",
          "En cambio, todo el arco mediterráneo, Baleares, el valle del Ebro y buena parte de Andalucía oriental discurren sobre macizos calizos y yesíferos, superando habitualmente los 28 °fH y alcanzando picos de 45–60 °fH en zonas con aportación de pozos o desalinizadoras.",
        ],
        bullets: [
          "Madrid norte/centro (4–8 °fH): instalar descalcificador aquí es un gasto innecesario.",
          "Sur de Madrid (Getafe, Pinto, Aranjuez) con mezcla del Tajo: picos de 18–26 °fH.",
          "Costa mediterránea (Barcelona a Murcia): agua dura todo el año, agravada en verano por mezcla de pozos.",
        ],
      },
      {
        heading: "Qué daño real produce cada tramo de °fH en tu vivienda",
        paragraphs: [
          "Por debajo de 15 °fH la cantidad de calcio disuelto es tan baja que apenas forma incrustación en 10 años de uso de la caldera. Entre 15 y 25 °fH empiezan a aparecer marcas blancas en grifos negros y la cal va cerrando el intercambiador de la caldera al cabo de 4–6 años.",
          "A partir de 25–30 °fH el deterioro se acelera: las boquillas de ducha se taponan cada 6 meses, la resistencia de la lavadora acumula costra térmica que sube el gasto eléctrico un 12–18 % y las válvulas de cisterna pierden estanqueidad.",
        ],
        bullets: [
          "De 20 a 30 °fH: amortización típica de protección antical en 3–4 años solo evitando averías en caldera.",
          "Más de 35 °fH: obligatorio proteger toda la entrada de la vivienda para evitar sustituir grifería termostática y electrodomésticos antes de tiempo.",
        ],
      },
      {
        heading: "Cómo medir los °fH reales de tu grifo antes de comprar nada",
        paragraphs: [
          "Antes de encargar un equipo nunca te fíes solo de la media provincial, ya que dos barrios de la misma ciudad (por ejemplo en Barcelona, Málaga o Valencia) pueden variar en 12 °fH según el depósito o arteria que los suministre.",
          "Compra un kit de titulación por gotas (10–15 € en ferretería o internet) o consulta el último boletín de tu código postal en el portal SINAC del Ministerio de Sanidad. Nunca uses un medidor electrónico de TDS para calcular °fH, ya que mide sólidos totales (sodio, sulfatos, cloruros) y no distingue la dureza cálcica.",
        ],
        bullets: [
          "Test de gotas (titulación EDTA): precisión de ±1 °fH en 2 minutos.",
          "Tiras reactivas: útiles solo como orientación gruesa (±5 °fH).",
          "Medidor TDS (ppm): útil para comprobar ósmosis, no válido para medir cal.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Si mi agua tiene 22 °fH ya necesito un descalcificador para toda la casa?",
        answer:
          "Con 22 °fH estás en zona de dureza media. Si buscas gastar lo mínimo (210–440 €), basta un dosificador de polifosfatos para proteger la caldera; si quieres proteger también grifería, lavadora y lavavajillas sin sal, un TAC compacto de 10\" (650–950 €) es la opción equilibrada.",
      },
      {
        question: "¿Por qué el agua de Alicante o Palma supera a veces los 50 °fH?",
        answer:
          "Por la combinación de acuíferos kársticos muy mineralizados y mezclas de caudales en épocas de baja pluviometría. En viviendas por encima de 45–50 °fH conviene comparar un equipo TAC de alto volumen frente a uno de resinas con sal.",
      },
      {
        question: "¿Cómo paso de grados alemanes (°dH) a grados franceses (°fH)?",
        answer:
          "Multiplica los grados alemanes (°dH) por 1,78. Por ejemplo, si un manual indica un límite de 25 °dH, equivale a 44,5 °fH.",
      },
      {
        question: "¿Si ya tengo una ósmosis inversa bajo el fregadero sigo necesitando descalcificador?",
        answer:
          "Sí, si superas los 25 °fH: la ósmosis solo filtra el agua del grifo de beber en la cocina, pero no protege la caldera, las duchas, el lavavajillas ni la lavadora; además, en aguas muy duras la membrana de ósmosis dura más si entra agua tratada.",
      },
    ],
    relatedSlugs: [
      "guias/dureza-del-agua-espana-por-provincia",
      "zonas/madrid",
      "zonas/malaga",
      "zonas/alicante",
    ],
  },
  {
    slug: "blog/descalcificador-sin-sal-piso-pequeno-sin-desague",
    title: "Descalcificador sin sal para piso pequeño sin desagüe ni enchufe (2026)",
    metaDescription:
      "Cómo instalar un descalcificador sin sal en un piso pequeño sin desagüe ni toma eléctrica: equipos compactos TAC 10\" (600–1.150 €) y polifosfatos para galería, bajo fregadero o armario de llaves.",
    kicker: "Blog Técnico · Pisos sin Obra ni Desagüe",
    h1: "Descalcificador sin sal para piso pequeño sin desagüe ni enchufe",
    keyMetricBadge: "Ocupa 18×45 cm · 0 W electricidad y 0 L desagüe",
    directAnswer:
      "En un piso sin desagüe ni enchufe junto a la llave de paso general, un descalcificador TAC compacto de 10\"×4,5\" (18×45 cm, 600–1.150 € instalado) protege 1–2 baños hasta 45 °fH sin electricidad ni vertido de agua. Si solo quieres proteger la caldera de gas en la galería, un dosificador de polifosfatos cabe en 15 cm por 210–380 €.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Blog", href: "/blog/" },
      { label: "Piso pequeño sin desagüe ni enchufe", href: "/blog/descalcificador-sin-sal-piso-pequeno-sin-desague/" },
    ],
    showCalculator: true,
    serviceOffer: {
      name: "Instalación compacta de descalcificador sin sal en pisos",
      description:
        "Montaje en galería, bajo fregadero o armario técnico de equipos TAC compactos sin toma eléctrica ni conexión a desagüe.",
      lowPrice: 210,
      highPrice: 1150,
      priceCurrency: "EUR",
      unitText: "equipo compacto instalado",
      areaServed: ["Madrid", "Barcelona", "Valencia", "Alicante", "Málaga", "Zaragoza"],
    },
    howTo: {
      title: "Cómo instalar un descalcificador sin sal en un piso pequeño en 2 horas",
      totalTimeIso: "PT2H",
      steps: [
        {
          name: "Localizar la llave de paso general y medir el hueco libre",
          text: "Comprueba si la acometida entra por el falso techo del recibidor, bajo el fregadero o en la galería de la caldera. Un vaso TAC compacto Big Blue 10\" necesita unos 22 cm de ancho por 45 cm de alto (con 8 cm libres abajo para desenroscar el vaso).",
          duration: "PT15M",
        },
        {
          name: "Verificar presión estática y diámetro de tubería",
          text: "Las instalaciones de piso suelen usar cobre o multicapa de 20 mm (3/4\"). Si la presión de la comunidad supera los 4,5–5 bar, añade una válvula reductora de presión antes del prefiltro.",
          duration: "PT15M",
        },
        {
          name: "Montar prefiltro de sedimentos y equipo TAC con bypass en línea",
          text: "Instala el porta-filtros de 5–20 micras seguido del cartucho TAC en posición estrictamente vertical y un bypass de 3 llaves para permitir mantenimiento sin dejar el piso sin agua.",
          duration: "PT1H15M",
        },
        {
          name: "Purgar el aire y comprobar latiguillos y juntas",
          text: "Abre el paso lentamente dejando correr el grifo más alejado durante 5 minutos para evacuar bolsas de aire y verifica estanqueidad bajo presión.",
          duration: "PT15M",
        },
      ],
    },
    sections: [
      {
        heading: "Por qué un equipo con sal suele ser inviable en un piso estándar",
        paragraphs: [
          "Un descalcificador tradicional de resinas incluso en formato compacto ('cabinets' de 20–25 L) exige tres condiciones que rara vez coinciden junto a la llave de paso de un piso en España: una toma eléctrica a 230 V, un desagüe sifónico de al menos 32–40 mm con rebosadero de seguridad y 40×55 cm de suelo libre.",
          "Además, obliga a subir sacos de 25 kg de sal en pastillas por el ascensor cada dos meses y provoca descargas ruidosas de regeneración nocturna de 120–180 litros.",
        ],
        bullets: [
          "TAC compacto 10\": pesa ~5–7 kg en carga y se cuelga en pared con escuadra metálica.",
          "Sin electroválvulas ni programador electrónico que puedan averiarse por humedad en la galería.",
          "Cero riesgo de inundación por fallo de boya o atasco del tubo de desagüe.",
        ],
      },
      {
        heading: "Los 3 ubicaciones reales donde cabe un TAC compacto en piso",
        paragraphs: [
          "La ubicación más habitual es la galería cerrada junto a la caldera y la lavadora, donde suele pasar la derivación general o al menos el ramal de agua fría de cocina y baños. En edificios modernos también suele quedar un registro accesible sobre la puerta de entrada o en el mueble bajo el fregadero.",
          "Si la entrada general está empotrada en un patinillo comunitario sin acceso, puedes proteger de forma local la caldera y la línea de agua caliente instalando el equipo justo antes de la caldera (el 70 % de los problemas graves de cal se producen en el agua caliente).",
        ],
        bullets: [
          "Bajo fregadero: vaso 10\"×4,5\" (18 cm fondo × 36 cm alto) + prefiltro Slimline 10\".",
          "Galería / lavadero: montaje en pared sobre la lavadora sin ocupar suelo.",
          "Registro de llaves: requiere derivación con multicapa de 20 mm y 3 llaves de bola.",
        ],
      },
      {
        heading: "Caudal necesario para 1 o 2 baños sin perder presión en la ducha",
        paragraphs: [
          "El error más frecuente al comprar equipos ultrabaratos para piso es montar vasos estándar de 10\"×2,5\" pensados para ósmosis (caudal máx. 0,6–0,8 m³/h). Al abrir la ducha y el lavabo a la vez, la presión cae en picado.",
          "Para un piso de 1–2 baños (1 a 4 personas) necesitas un cuerpo ancho tipo Big Blue 10\"×4,5\" con conexiones de 3/4\" o 1\" capaz de entregar 1,5–1,8 m³/h nominales con pérdida de carga inferior a 0,2 bar.",
        ],
        bullets: [
          "1 baño (1–2 personas): caudal mínimo 1,0–1,3 m³/h -> TAC 10\"×4,5\" (600–950 €).",
          "2 baños (3–4 personas): caudal mínimo 1,5–1,8 m³/h -> TAC 10\"×4,5\" de alto flujo o 20\" (850–1.150 €).",
          "Recuerda dejar 8–10 cm libres debajo del vaso para cambiar el cartucho cada 2–3 años.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Necesito permiso de la comunidad de vecinos para instalarlo en mi piso?",
        answer:
          "No, siempre que el montaje se realice dentro de tu vivienda después de tu contador individual y llave de paso privativa. Solo requeriría permiso si quisieras colocarlo en el cuarto de contadores comunitario.",
      },
      {
        question: "¿Un equipo electromagnético cabe mejor si no tengo ni 20 cm de hueco?",
        answer:
          "Sí ocupa menos en tubería (solo una bobina o cuerpo compacto), pero requiere obligatoriamente un enchufe cercano de 230 V, un tramo recto de tubería libre y su eficacia cae en aguas por encima de 32–35 °fH.",
      },
      {
        question: "¿Puedo instalar un TAC en horizontal si tengo poco alto bajo el fregadero?",
        answer:
          "No es recomendable. Los lechos fluidizados TAC necesitan montaje vertical con flujo ascendente para que las perlas cerámicas se expandan de forma uniforme; en horizontal el agua crea caminos preferentes y pierde eficacia.",
      },
      {
        question: "¿Qué mantenimiento requiere en un piso de alquiler o vivienda habitual?",
        answer:
          "Solo cambiar el cartucho previo de sedimentos cada 6–12 meses (12–18 €) y el cartucho TAC cada 24–36 meses (140–190 €). Si te mudas de un piso de alquiler, al llevar bypass de rosca puedes desmontarlo y llevártelo.",
      },
    ],
    relatedSlugs: [
      "precios/cuanto-cuesta-instalar-descalcificador-sin-sal",
      "comparativa/mejores-descalcificadores-sin-sal",
      "zonas/madrid",
      "zonas/barcelona",
    ],
  },
  {
    slug: "blog/descalcificador-sin-sal-ocu-analisis-tecnico",
    title: "Descalcificador sin sal según criterios OCU: ¿funciona o es mejor con sal?",
    metaDescription:
      "Análisis técnico independiente sobre descalcificadores sin sal (criterios OCU y ensayos DVGW-W512): por qué fallan los imanes, cómo rinde el TAC/NAC y cuándo elegir equipo con sal.",
    kicker: "Blog Técnico · Análisis Independiente",
    h1: "Descalcificador sin sal según criterios OCU: qué funciona y qué es mejor",
    keyMetricBadge: "TAC: 90–99 % anti-incrustación (DVGW-W512) · Imanes: baja fiabilidad",
    directAnswer:
      "Los análisis técnicos y comparativas tipo OCU distinguen claramente entre tecnologías sin sal: los imanes pasivos muestran eficacia muy limitada en agua dura, mientras los acondicionadores TAC certificados (norma DVGW-W512) previenen entre un 90 % y un 99 % de la incrustación en tuberías hasta 45 °fH. Frente a un equipo con sal, el TAC cuesta 780–1.450 € instalado y no altera la dureza medida (°fH) ni la potabilidad.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Blog", href: "/blog/" },
      { label: "Descalcificador sin sal OCU y eficacia real", href: "/blog/descalcificador-sin-sal-ocu-analisis-tecnico/" },
    ],
    showCalculator: true,
    serviceOffer: {
      name: "Asesoramiento técnico TAC sin sal vs intercambio iónico con sal",
      description:
        "Evaluación objetiva según dureza en °fH, espacio en vivienda y normativa DVGW-W512 para elegir entre sistema sin sal o con sal.",
      lowPrice: 780,
      highPrice: 1550,
      priceCurrency: "EUR",
      unitText: "equipo instalado",
      areaServed: ["Madrid", "Barcelona", "Valencia", "Alicante", "Murcia", "Málaga", "Zaragoza"],
    },
    comparisonTable: {
      caption: "Evaluación de ingeniería: qué miden los ensayos en cada tecnología",
      headers: [
        "Tecnología evaluada",
        "¿Reduce los °fH en el test?",
        "Prevención de costra en caldera",
        "Sensibilidad a temperatura / reposo",
        "Veredicto técnico",
      ],
      rows: [
        {
          cells: [
            "TAC / NAC (cristalización asistida)",
            "No (mantiene Ca y Mg disueltos)",
            "90 – 99 % bajo norma DVGW-W512 hasta 45 °fH",
            "Efecto estable 48–72 h; eficaz hasta ~80 °C",
            "Mejor opción sin sal ni desagüe",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Magnético / Electromagnético",
            "No",
            "Errática (20–55 % en laboratorio; cae >30 °fH)",
            "Se pierde rápido si el agua estanca o calienta",
            "No recomendado en aguas muy duras",
          ],
        },
        {
          cells: [
            "Intercambio iónico con sal",
            "Sí (baja a 0–5 °fH reales)",
            "99 % (elimina calcio por intercambio con sodio)",
            "Independiente de caudal o temperatura",
            "Mejor si >45 °fH o se busca agua blanda al tacto",
          ],
        },
        {
          cells: [
            "Ánodo electrolítico (zinc)",
            "No",
            "65 – 80 % en tramos cortos",
            "Requiere pH estable y renovación de ánodo",
            "Válido como protección puntual",
          ],
        },
      ],
      footnote:
        "Nota de laboratorio: un test de gotas EDTA siempre seguirá marcando la dureza original tras un equipo TAC porque no elimina calcio; la eficacia se mide por peso de incrustación en intercambiador (DVGW-W512).",
    },
    sections: [
      {
        heading: "Qué evalúan exactamente los estudios independientes y tipo OCU",
        paragraphs: [
          "Cuando una organización de consumidores o un laboratorio de fontanería analiza si un descalcificador sin sal funciona, la confusión habitual viene de medir la dureza del agua a la salida con un kit de gotas EDTA. Todos los equipos sin sal (TAC, magnéticos, electrónicos o electrolíticos) devuelven exactamente los mismos °fH que a la entrada porque no extraen el calcio del agua.",
          "Los protocolos de ingeniería serios (como la norma alemana DVGW-W512 o las pruebas en banco de calentadores) miden la masa de carbonato cálcico incrustada sobre una resistencia a 60–80 °C tras hacer circular varios metros cúbicos de agua dura, comparando un circuito sin tratar frente al circuito protegido.",
        ],
        bullets: [
          "Los imanes permanentes y muchas bobinas de bajo voltaje no superan de forma consistente el corte del 80 % exigido por la DVGW-W512.",
          "Los medios catalíticos TAC (Template Assisted Crystallization) convierten los iones en microcristales estables que no se adhieren a cobre, acero inoxidable ni placas de caldera.",
          "Las resinas con sal eliminan físicamente calcio y magnesio intercambiándolos por sodio, reduciendo los °fH medidos.",
        ],
      },
      {
        heading: "Por qué tantos usuarios dicen que los sin sal no funcionan",
        paragraphs: [
          "La mayoría de las opiniones negativas en España proceden de tres errores: comprar inhibidores magnéticos de 40–120 € creyendo que ablandan el agua, instalar equipos sin sal en zonas extremas de 50–60 °fH (como sur de Alicante o Murcia) o esperar que desaparezcan por completo las gotas secas blancas sobre mamparas negras.",
          "En un sistema TAC, el agua evaporada sobre un cristal oscuro sigue dejando un polvo fino de microcristales, pero la diferencia crítica es que se limpia con un paño seco sin rascar y que la caldera, el termo y las tuberías quedan libres de piedra caliza.",
        ],
        bullets: [
          "Dureza <15 °fH: no compres nada; no amortizas el equipo.",
          "Dureza 20–45 °fH: un TAC certificado protege la instalación con 0 L de rechazo.",
          "Dureza >45 °fH: valora intercambio iónico con sal si dispones de desagüe.",
        ],
      },
      {
        heading: "Qué es mejor en tu caso: descalcificador con sal o sin sal",
        paragraphs: [
          "La elección óptima depende de cuatro variables medibles: tus °fH reales, si tienes desagüe y enchufe en la acometida, si alguien en casa tiene dieta estricta baja en sodio y qué priorizas entre proteger tuberías o notar el agua jabonosa.",
          "Si vives en un piso sin desagüe en el registro de llaves (Madrid sur, Barcelona, Valencia, Málaga o Zaragoza), el TAC es la única alternativa técnicamente solvente. En un chalet con cuarto técnico, desagüe y más de 45 °fH, el equipo de resinas con sal ofrece tacto sedoso y cero marcas en mamparas.",
        ],
        bullets: [
          "Gasto anual sin sal (TAC): 15–18 € en prefiltro + ~160 € de cartucho cada 2–3 años (~70 €/año).",
          "Gasto anual con sal: 70–120 € en sacos de sal + 3.000–6.000 L de agua de lavado + electricidad.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿La OCU recomienda un descalcificador sin sal frente a uno con sal?",
        answer:
          "Los análisis comparativos de consumo señalan que los equipos magnéticos simples carecen de respaldo sólido, que los de intercambio iónico con sal son los únicos que reducen la dureza medida (°fH), y que los sistemas de cristalización asistida (TAC) certificados son la opción sin sal válida para proteger instalaciones sin añadir sodio ni verter salmuera.",
      },
      {
        question: "¿Cómo sé si un descalcificador sin sal funciona si el test de gotas da igual?",
        answer:
          "Comprobando la diferencia en los puntos críticos: ausencia de costra dura en aireadores y resistencias de hervidor tras 4–8 semanas, limpieza fácil de gotas en grifería sin antical ácido y estabilidad del salto térmico en caldera o aerotermia.",
      },
      {
        question: "¿El descalcificador sin sal reduce el gasto de detergente y jabón?",
        answer:
          "Solo ligeramente (alrededor de un 10–15 %), porque el calcio sigue disuelto en el agua. Si tu prioridad absoluta es cortar el jabón a la mitad y evitar cualquier residuo al secar en mamparas, necesitas resinas con sal.",
      },
      {
        question: "¿Qué pasa si supero los 45 °fH con un equipo TAC sin sal?",
        answer:
          "Por encima de 45 °fH el tiempo de contacto dentro de un cartucho estándar de 10 pulgadas puede quedarse corto en caudales altos. En ese rango hace falta sobredimensionar a formato 20\" de alto volumen o instalar intercambio iónico con sal.",
      },
    ],
    relatedSlugs: [
      "sistemas/tac-vs-electroiman-vs-sal",
      "blog/descalcificador-sin-sal-opiniones-reales-funciona",
      "comparativa/mejores-descalcificadores-sin-sal",
      "guias/dureza-del-agua-espana-por-provincia",
    ],
  },
  {
    slug: "blog/descalcificador-sin-sal-leroy-merlin-vs-profesional-tac",
    title: "Descalcificador sin sal Leroy Merlin, Rotek y bricolaje vs TAC profesional (precios)",
    metaDescription:
      "Comparativa de precios y rendimiento entre descalcificadores sin sal de Leroy Merlin, Amazon/Rotek y equipos profesionales TAC para toda la casa (60 € vs 780–1.450 €).",
    kicker: "Blog Técnico · Precios y Retail vs Profesional",
    h1: "Descalcificador sin sal Leroy Merlin y Rotek vs TAC profesional para toda la casa",
    keyMetricBadge: "Retail DIY: 60–450 € · TAC toda la casa: 780–1.450 € instalado",
    directAnswer:
      "Un descalcificador sin sal de gran superficie (Leroy Merlin, Bricodepot o marcas online tipo Rotek) cuesta entre 60 y 450 € y suele usar imanes, bobinas inductivas o cartuchos de polifosfatos para un caudal limitado. Frente a ellos, un sistema TAC profesional para toda la casa (780–1.450 € instalado) entrega 1,5–2,5 m³/h certificados, mantiene presión en duchas simultáneas y protege calderas de hasta 45 °fH sin electricidad.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Blog", href: "/blog/" },
      { label: "Leroy Merlin y Rotek vs TAC profesional", href: "/blog/descalcificador-sin-sal-leroy-merlin-vs-profesional-tac/" },
    ],
    showCalculator: true,
    serviceOffer: {
      name: "Instalación de descalcificador TAC certificado para toda la casa",
      description:
        "Sustitución o montaje completo con prefiltro de sedimentos, bypass de 3 llaves y cartucho TAC de alto caudal frente a soluciones DIY.",
      lowPrice: 780,
      highPrice: 1450,
      priceCurrency: "EUR",
      unitText: "sistema completo instalado",
      areaServed: ["Madrid", "Barcelona", "Valencia", "Alicante", "Málaga", "Zaragoza"],
    },
    comparisonTable: {
      caption: "Comparativa de compra y rendimiento: gran superficie / online vs TAC profesional",
      headers: [
        "Tipo de equipo",
        "Precio solo equipo",
        "Precio con instalación",
        "Caudal real sin pérdida de presión",
        "Cobertura recomendada",
      ],
      rows: [
        {
          cells: [
            "Imán / abrazadera DIY (Leroy Merlin, Amazon)",
            "35 – 120 €",
            "35 – 120 € (autoclocación)",
            "No restringe paso (sin filtro)",
            "Efecto muy limitado; no protege toda la casa >25 °fH",
          ],
        },
        {
          cells: [
            "Inhibidor electrónico / Rotek o bobina enchufable",
            "140 – 450 €",
            "200 – 580 €",
            "Sin caída (externo) o paso 3/4\"",
            "Vivienda pequeña si <30 °fH y hay enchufe",
          ],
        },
        {
          cells: [
            "Vaso de polifosfatos en línea (gran superficie)",
            "45 – 110 €",
            "210 – 420 €",
            "0,8 – 1,2 m³/h (solo 1 punto)",
            "Solo entrada fría de caldera o termo (no toda la casa)",
          ],
        },
        {
          cells: [
            "TAC profesional Big Blue 10\" / 20\" + prefiltro + bypass",
            "540 – 1.100 €",
            "780 – 1.450 €",
            "1,5 – 2,5 m³/h (2–4 baños simultáneos)",
            "Toda la casa hasta 45 °fH con recambio cada 2–3 años",
          ],
          highlighted: true,
        },
      ],
      footnote:
        "Precios orientativos en España con IVA incluido. Un montaje profesional incluye válvulas de corte, bypass de 3 llaves, prefiltro de 5–20 micras y prueba de estanqueidad.",
    },
    sections: [
      {
        heading: "Qué venden realmente en Leroy Merlin, Bricomart o tiendas tipo Rotek",
        paragraphs: [
          "Al buscar descalcificador sin sal en grandes superficies de bricolaje o marketplaces aparecen tres familias muy distintas bajo el mismo reclamo comercial: pinzas magnéticas de neodimio de 40–90 €, equipos electrónicos inductivos o capacitivos de 150–450 € (como modelos tipo Rotek o Hydroflow domésticos) y vasos dosificadores de silicofosfatos/polifosfatos de 50–100 €.",
          "Ninguno de los dos primeros modifica la estructura cristalina con la tasa repetible de un lecho fluidizado TAC, y los vasos de polifosfatos económicos están pensados únicamente para proteger el ramal de entrada de una caldera (agua no destinada a consumo en grandes caudales continuos, con reposición de cargas cada 4–6 meses).",
        ],
        bullets: [
          "Pinza magnética (40–90 €): 0 mantenimiento, pero sin base sólida para proteger un piso o chalet con 35 °fH.",
          "Electrónico / bobina (150–450 €): útil solo si el fabricante acredita frecuencia modulada en tramo recto metálico/PEX y dureza moderada (<30 °fH).",
          "Vaso polifosfatos (50–100 €): excelente relación precio/protección para termo eléctrico o caldera, insuficiente para toda la vivienda.",
        ],
      },
      {
        heading: "Por qué el caudal (m³/h) decide si puedes usarlo para toda la casa",
        paragraphs: [
          "Un error clásico al comprar un portafiltros barato por internet es fijarse solo en el precio y acabar montando un vaso estrecho de 10\"×2,5\" en la entrada general de la vivienda. Ese tamaño sirve para un punto de consumo (0,5–0,8 m³/h), pero en cuanto se abren dos duchas o la lavadora llena a la vez, la presión en casa cae 1–1,5 bar.",
          "Un equipo TAC profesional para toda la casa utiliza carcasa de gran caudal (Big Blue 10\"×4,5\" para 1–2 baños o 20\"×4,5\" / botella FRP para 3–4 baños) con conexiones de 3/4\" o 1\" reales, garantizando entre 1,5 y 2,5 m³/h sin estrangular el caudal ni saturar prematuramente el medio cerámico.",
        ],
        bullets: [
          "Piso 1–2 baños: cuerpo 10\"×4,5\" con caudal mínimo de 1,5 m³/h (780–1.050 € instalado).",
          "Chalet 3–4 baños: botella FRP o cuerpo 20\"×4,5\" de 2,2–2,5 m³/h (1.100–1.450 € instalado).",
          "Siempre con prefiltro de sedimentos previo (5–20 micras) para que la arena o el óxido de red no tapone las perlas TAC.",
        ],
      },
      {
        heading: "Desglose real de precios instalado frente al ahorro a 5 años",
        paragraphs: [
          "Comprar un equipo por 200 € que después exige racores de latón, tres llaves de esfera para el bypass, soporte mural, latiguillos inoxidables y 2 horas de fontanero acaba costando entre 420 y 550 € sin ofrecer la durabilidad de un medio catalítico certificado.",
          "En un horizonte de 5 años, un TAC profesional instalado por ~950 € con un único cambio de cartucho al tercer año (~160 €) y prefiltros anuales (15 €/año) suma unos 1.185 € totales, frente a una única avería de intercambiador de caldera de condensación (450–700 €) o un termo perforado por cal.",
        ],
        bullets: [
          "Material de fontanería de bypass + válvulas: ~90–140 € si no viene en kit.",
          "Mano de obra autorizada en España: 150–240 € según accesibilidad de la llave de paso.",
          "Coste de operación TAC: ~60–75 €/año todo incluido (0 L de agua desperdiciada).",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Sirve un descalcificador electrónico tipo Rotek para toda la casa?",
        answer:
          "Puede atenuar parcialmente las incrustaciones en viviendas con dureza baja o media (15–28 °fH) si se instala correctamente en un tramo recto despejado y con toma de 230 V. Por encima de 30–35 °fH o en tuberías con poco recorrido libre antes de derivaciones, un TAC físico ofrece resultados mucho más consistentes.",
      },
      {
        question: "¿Puedo comprar el equipo en Leroy Merlin e instalarlo yo mismo?",
        answer:
          "Las pinzas magnéticas sí se colocan sin herramientas. En cambio, cualquier filtro o vaso TAC en la tubería general requiere cortar la acometida, hacer un bypass de 3 llaves, respetar la verticalidad del lecho y comprobar estanqueidad a 4–5 bar, por lo que conviene contar con un fontanero.",
      },
      {
        question: "¿Por qué un cartucho TAC cuesta más que un filtro de polifosfatos?",
        answer:
          "Porque las esferas cerámicas TAC están recubiertas de sitios de nucleación a escala nanométrica que duran 2–3 años sin disolverse ni liberar químicos al agua, mientras los cristales de polifosfatos son sales consumibles baratas que se disuelven cada 4–6 meses.",
      },
      {
        question: "¿Qué debe incluir un presupuesto profesional para toda la casa?",
        answer:
          "Debe detallar caudal nominal (≥1,5 m³/h), prefiltro de sedimentos previo, bypass de 3 llaves de paso para aislar el equipo sin cortar el agua de la vivienda, escuadra de fijación y la ficha del medio filtrante con límite de dureza en °fH.",
      },
    ],
    relatedSlugs: [
      "precios/cuanto-cuesta-instalar-descalcificador-sin-sal",
      "comparativa/mejores-descalcificadores-sin-sal",
      "blog/descalcificador-sin-sal-piso-pequeno-sin-desague",
      "blog/descalcificador-sin-sal-ocu-analisis-tecnico",
    ],
  },
  {
    slug: "blog/como-quitar-cal-tuberias-y-si-se-puede-beber-agua",
    title: "Cómo quitar la cal de las tuberías (cobre y agua caliente) y si se puede beber",
    metaDescription:
      "Guía práctica para quitar la cal de tuberías de cobre y circuitos de agua caliente sin reventar juntas, y por qué el agua de un descalcificador sin sal sí es potable para beber.",
    kicker: "Blog Técnico · Limpieza de Tuberías y Potabilidad",
    h1: "Cómo quitar la cal de las tuberías de cobre y agua caliente y si se puede beber el agua",
    keyMetricBadge: "Potable al 100 % (0 mg sodio añadido) · Desincrustación en 6–12 semanas",
    directAnswer:
      "Sí se puede beber agua tratada con un descalcificador sin sal TAC, magnético o electrolítico: a diferencia de las resinas con sal, no añade sodio ni altera la potabilidad conforme al RD 3/2023. Para eliminar la cal ya adherida en tuberías de cobre y agua caliente, los equipos TAC producen una desincrustación progresiva en 6–12 semanas, mientras los tramos muy obstruidos requieren limpieza química controlada con bomba.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Blog", href: "/blog/" },
      { label: "Quitar cal de tuberías y potabilidad", href: "/blog/como-quitar-cal-tuberias-y-si-se-puede-beber-agua/" },
    ],
    howTo: {
      title: "Protocolo seguro para quitar la cal de tuberías de cobre y agua caliente",
      totalTimeIso: "PT3H",
      steps: [
        {
          name: "Diagnosticar si el atasco es en aireadores o en la tubería de agua caliente",
          text: "Desenrosca los perlizadores de los grifos y comprueba el caudal solo en agua fría frente a agua caliente. Si el agua fría sale con fuerza y la caliente apenas tiene caudal, la obstrucción está en el intercambiador de la caldera o en los primeros metros de salida en cobre.",
          duration: "PT20M",
        },
        {
          name: "Limpiar aireadores, latiguillos y válvulas de corte",
          text: "Sumerge los aireadores y alcachofas de ducha en ácido cítrico al 10 % o vinagre blanco templado durante 30 minutos. Sustituye los latiguillos flexibles endurecidos si superan los 8 años.",
          duration: "PT40M",
        },
        {
          name: "Realizar limpieza química profesional si hay pérdida severa de presión (>40 %)",
          text: "En tuberías de cobre muy cerradas o serpentines de caldera casi bloqueados, un técnico conecta una bomba desincrustante en circuito cerrado con ácido inhibido (compatible con cobre y latón) y neutralizador posterior antes de aclarar.",
          duration: "PT1H30M",
        },
        {
          name: "Instalar protección TAC sin sal en acometida para evitar que vuelva a formarse",
          text: "Una vez recuperado el caudal, monta un prefiltro de sedimentos y un equipo TAC: los microcristales generados ayudan a desprender progresivamente la película antigua de cal sin atacar las soldaduras de cobre.",
          duration: "PT30M",
        },
      ],
    },
    sections: [
      {
        heading: "¿Se puede beber agua de un descalcificador sin sal?",
        paragraphs: [
          "Sí, con total seguridad en los sistemas físicos sin aditivos (TAC/NAC, magnéticos, electromagnéticos y electrolíticos de zinc alimentario). Como no realizan intercambio iónico con cloruro sódico, no incorporan ni un miligramo extra de sodio al agua potable y conservan intactos el calcio y el magnesio naturales dentro de los parámetros del Real Decreto 3/2023 de aguas de consumo.",
          "La única excepción dentro de los equipos 'sin sal' son los dosificadores de polifosfatos puros para calderas industriales o circuitos de calefacción: en uso doméstico para agua sanitaria debe verificarse siempre que utilicen cargas de grado alimentario (certificación EN 1209/1212) y, aun así, suelen instalarse solo en la entrada de la caldera para no alterar el sabor del grifo de cocina.",
        ],
        bullets: [
          "Descalcificador con sal: añade ~8 mg/L de sodio por cada °fH eliminado (desaconsejado en hipertensos o lactantes si supera ciertos umbrales sin ósmosis).",
          "Descalcificador TAC sin sal: 0 mg/L de sodio añadido; agua 100 % bebible directamente del grifo.",
          "Opcional si buscas agua de mineralización muy débil: combinar TAC en acometida con ósmosis inversa en cocina.",
        ],
      },
      {
        heading: "Por qué la cal tapona primero las tuberías de cobre de agua caliente",
        paragraphs: [
          "El bicarbonato cálcico disuelto es mucho menos soluble cuando sube la temperatura. Por encima de 55–60 °C (precisamente a la salida de calderas, termos eléctricos y bombas de calor de aerotermia), el calcio precipita rápidamente sobre las paredes rugosas de las tuberías de cobre antiguas y sus codos soldados.",
          "Por eso en viviendas de más de 15 años en la costa mediterránea o el valle del Ebro es habitual tener buena presión en el grifo de agua fría y apenas un hilo de agua en la ducha cuando se pide agua caliente.",
        ],
        bullets: [
          "Regla térmica: cada 10 °C por encima de 55 °C multiplica la velocidad de incrustación en cobre.",
          "Ajusta el ACS (agua caliente sanitaria) de tu caldera o termo a 50–55 °C máximo (con ciclo antilegionela programado) para frenar el depósito.",
          "Evita verter salfumán o ácidos fuertes por las tuberías de cobre: perforan las soldaduras de estaño-plata y provocan fugas ocultas.",
        ],
      },
      {
        heading: "Desincrustación progresiva con TAC vs limpieza con bomba en circuito cerrado",
        paragraphs: [
          "Un equipo TAC instalado en la entrada general no solo evita nueva cal: al generar millones de microcristales estables y liberar CO2 disuelto de forma suave en el flujo, va erosionando y desprendiendo la capa superficial de carbonato ya existente en las tuberías durante las primeras 6 a 12 semanas.",
          "Ahora bien, si una tubería de cobre de 15 mm está cerrada al 70 % por un tapón calcáreo sólido, ningún descalcificador (ni con sal ni sin sal) la abrirá en dos días. En ese caso es obligatorio realizar primero un descalcificado mecánico/químico con bomba externa e inhibidor de corrosión específico para cobre, y protegerla después con el equipo TAC.",
        ],
        bullets: [
          "Pérdida de caudal leve (<20 %): instala TAC y limpia los aireadores cada 15 días durante el primer mes al ir soltando arenilla.",
          "Pérdida de caudal grave (>40 % en ACS): limpieza previa con bomba + inhibidor de cobre antes de conectar el equipo definitivo.",
          "Nunca omitas el filtro de sedimentos previo ni limpies la red sin revisar los filtros de entrada de la caldera.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿El agua de un descalcificador sin sal cambia de sabor al beberla?",
        answer:
          "No añade gusto salado ni químico porque mantiene exactamente la misma composición mineral (calcio, magnesio y bicarbonatos) sin agregar sodio. Al contrario, si el equipo incluye una etapa de carbón activo previo, elimina el sabor a cloro de la red.",
      },
      {
        question: "¿Puedo limpiar las tuberías de cobre de casa echando vinagre o ácido desde la llave de paso?",
        answer:
          "No es recomendable hacerlo de forma casera sin bomba ni neutralizador: el vinagre doméstico apenas disuelve costras gruesas en frío y los ácidos fuertes sin inhibidor de corrosión atacan juntas de goma, latón y soldaduras del cobre.",
      },
      {
        question: "¿Si pongo un descalcificador sin sal saldrán trozos de cal por los grifos al principio?",
        answer:
          "Puede ocurrir de forma leve durante las primeras 4–8 semanas en viviendas con tuberías antiguas muy incrustadas: la cal vieja se reblandece en escamas finas que quedan retenidas en los aireadores de los grifos. Basta con desenroscar y enjuagar los filtros de los grifos un par de veces.",
      },
      {
        question: "¿Puedo regar plantas o dar agua de descalcificador sin sal a mascotas?",
        answer:
          "Sí. A diferencia de los descalcificadores tradicionales con sal (cuyo exceso de sodio puede dañar plantas sensibles y no es recomendable para animales con dieta controlada), el agua tratada con tecnología sin sal mantiene su perfil mineral natural.",
      },
    ],
    relatedSlugs: [
      "blog/como-proteger-caldera-y-aerotermia-de-la-cal",
      "blog/agua-dura-espana-mapa-cuando-necesitas-descalcificador",
      "sistemas/tac-vs-electroiman-vs-sal",
      "blog/descalcificador-sin-sal-ocu-analisis-tecnico",
    ],
  },
];

export function getPageBySlug(slug: string): NichePageData | undefined {
  const normalized = slug.replace(/^\/+|\/+$/g, "");
  return nichePages.find((p) => p.slug === normalized);
}
