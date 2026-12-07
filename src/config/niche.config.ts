export interface BathroomProfile {
  id: number;
  label: string;
  inhabitants: string;
  flowRate: string;
  multiplier: number;
}

export interface CalculatorOption {
  id: "tac" | "polifosfatos" | "electromagnetico" | "sal";
  label: string;
  shortLabel: string;
  minEquipment: number;
  maxEquipment: number;
  minInstall: number;
  maxInstall: number;
  annualMaintenance: string;
  maxRecommendedFh: number;
  waterWasteLitersYear: string;
  notes: string;
}

const siteUrl = (
  process.env.SITE_URL || "https://descalcificarsinsal.com"
).replace(/\/+$/, "");

export const nicheConfig = {
  brandName: "DescalcificadoresSinSal.es",
  domain: siteUrl,
  language: "es",
  locale: "es_ES",
  tagline:
    "Comparativa técnica independiente de descalcificadores sin sal y dureza del agua en España",
  description:
    "Guía técnica y comparativa real de descalcificadores sin sal (TAC, polifosfatos y electromagnéticos) frente a equipos de intercambio iónico con sal. Dureza del agua en °fH por provincia y calculadora de costes en España.",
  author: {
    name: "Equipo Técnico DescalcificadoresSinSal",
    role: "Especialistas en tratamiento de agua doméstica y fontanería",
    url: `${siteUrl}/`,
  },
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
  monetization: {
    mode: "lead-gen" as "lead-gen" | "affiliate",
    /** Webhook de n8n / Formspree / Make para recibir leads (o usa LEAD_WEBHOOK_URL) */
    webhookUrl: process.env.LEAD_WEBHOOK_URL || "",
    /** Número sin '+' para fallback directo de WhatsApp (o usa WHATSAPP_NUMBER) */
    whatsappNumber: process.env.WHATSAPP_NUMBER || "34600000000",
    ctaTitle: "Solicita presupuesto de instalación o asesoramiento por dureza (°fH)",
    ctaSubtitle:
      "Te ayudamos a elegir el caudal exacto para tu vivienda y conectamos tu caso con 1–2 fontaneros instaladores en tu provincia. Respuesta en menos de 24 h.",
    ctaButtonText: "Recibir presupuesto estimado",
  },
  calculator: {
    title: "Calculadora de descalcificador por baños y dureza del agua (°fH)",
    hardnessMinFh: 10,
    hardnessMaxFh: 60,
    defaultHardnessFh: 35,
    defaultBathrooms: 2,
    bathroomProfiles: [
      {
        id: 1,
        label: "1 baño (1–2 personas)",
        inhabitants: "1–2 personas",
        flowRate: "1,0 – 1,3 m³/h",
        multiplier: 1.0,
      },
      {
        id: 2,
        label: "2 baños (3–4 personas)",
        inhabitants: "3–4 personas",
        flowRate: "1,5 – 2,0 m³/h",
        multiplier: 1.25,
      },
      {
        id: 3,
        label: "3+ baños (5+ personas)",
        inhabitants: "5+ personas",
        flowRate: "2,2 – 3,0 m³/h",
        multiplier: 1.55,
      },
    ] satisfies BathroomProfile[],
    options: [
      {
        id: "tac",
        label: "Cristalización asistida (TAC · sin sal ni desagüe)",
        shortLabel: "TAC sin sal",
        minEquipment: 600,
        maxEquipment: 960,
        minInstall: 180,
        maxInstall: 300,
        annualMaintenance: "45 – 75 €/año (recambio media cada 2–3 años)",
        maxRecommendedFh: 45,
        waterWasteLitersYear: "0 L/año",
        notes:
          "Transforma el carbonato cálcico en microcristales estables que no se incrustan. Mantiene Ca y Mg, sin sodio ni rechazo de agua.",
      },
      {
        id: "polifosfatos",
        label: "Dosificador de polifosfatos / silifosfatos (protección térmica)",
        shortLabel: "Polifosfatos",
        minEquipment: 120,
        maxEquipment: 260,
        minInstall: 90,
        maxInstall: 180,
        annualMaintenance: "35 – 60 €/año (cargas minerales)",
        maxRecommendedFh: 30,
        waterWasteLitersYear: "0 L/año",
        notes:
          "Protege calderas y termos por debajo de 60 °C. Económico, pero no evita manchas blancas en mamparas ni grifería.",
      },
      {
        id: "electromagnetico",
        label: "Acondicionador electromagnético / capacitivo (sin corte de tubo)",
        shortLabel: "Electromagnético",
        minEquipment: 220,
        maxEquipment: 620,
        minInstall: 0,
        maxInstall: 120,
        annualMaintenance: "4 – 10 €/año (consumo eléctrico 5–15 W)",
        maxRecommendedFh: 32,
        waterWasteLitersYear: "0 L/año",
        notes:
          "Montaje exterior alrededor de la tubería. Sin fontanería compleja, aunque su eficacia cae en aguas >32–35 °fH.",
      },
      {
        id: "sal",
        label: "Referencia: Descalcificador tradicional de resinas CON sal",
        shortLabel: "Con sal (comparativa)",
        minEquipment: 480,
        maxEquipment: 880,
        minInstall: 250,
        maxInstall: 450,
        annualMaintenance: "95 – 165 €/año (sal + agua de regeneración)",
        maxRecommendedFh: 80,
        waterWasteLitersYear: "1.800 – 4.000 L/año",
        notes:
          "Único sistema que reduce la dureza real a <5 °fH eliminando Ca y Mg. Exige desagüe, toma eléctrica y sacos de sal.",
      },
    ] satisfies CalculatorOption[],
  },
  navLinks: [
    { label: "Comparativa", href: "/comparativa/mejores-descalcificadores-sin-sal/" },
    { label: "TAC vs Sal", href: "/sistemas/tac-vs-electroiman-vs-sal/" },
    { label: "Dureza °fH", href: "/guias/dureza-del-agua-espana-por-provincia/" },
    { label: "Precios", href: "/precios/cuanto-cuesta-instalar-descalcificador-sin-sal/" },
    { label: "Valencia", href: "/zonas/valencia/" },
    { label: "Blog", href: "/blog/" },
  ],
};
