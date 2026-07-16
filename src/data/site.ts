/**
 * Datos globales del sitio — extraídos 1:1 del sitio original
 * (hydrocellrespiratorio.now.site). No inventar contenido aquí.
 */

export const WHATSAPP_PHONE = "573113809602";
export const WHATSAPP_MESSAGE =
  "¡Hola! Me gustaría recibir información sobre los servicios Hydrocell.";

export const whatsappLink = (message: string = WHATSAPP_MESSAGE) =>
  `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(message)}`;

export const site = {
  name: "Hydrocell",
  legalName: "HYDROCELL S.A.S.",
  title: "Hydrocell respiratorio",
  description:
    "Hydrocell es innovación y bienestar en cada gota. Somos una empresa dedicada a mejorar tu salud a través del poder del hidrógeno, ofreciéndote agua más pura, ligera y revitalizante. Nuestro propósito es simple pero transformador: ayudarte a prevenir antes que curar, potenciando tu energía, fortaleciendo tu sistema inmune y elevando tu calidad de vida de forma natural.\n\nCon Hydrocell, hidratarse deja de ser rutina: se convierte en un impulso para tu salud.",
  url: "https://hydrocellrespiratorio.now.site",
  address:
    "Cl. 34 #65c-1, Laureles - Estadio, Medellín, Antioquia, Colombia",
  mapCoords: { lat: 6.2400099, lng: -75.5846314 },
  social: {
    facebook:
      "https://web.facebook.com/Hydrocell.Hidrogeno.Medellin/?locale=es_LA&_rdc=1&_rdr#",
    instagram: "https://www.instagram.com/hydrocell.hidrogeno/",
  },
  copyright: "© 2025 - Hydrocell todos los derechos reservados",
} as const;

export const nav = [
  { label: "Inicio", href: "/" },
  { label: "Quiénes somos", href: "/quienes_somos" },
  { label: "Productos", href: "/productos" },
  { label: "Terapia con H₂", href: "/terapia_con_h" },
  { label: "Evidencia científica", href: "/evidencia_cientifica" },
] as const;

/** Valores y principios (página Quiénes somos) */
export const companyValues = [
  {
    icon: "Handshake",
    title: "Respeto",
    body: "Reflejado en la atención y trato hacia clientes, empleados y toda persona que interactúe con nosotros.",
  },
  {
    icon: "Scale",
    title: "Honestidad",
    body: "Presente en cada una de nuestras acciones y procesos internos y externos.",
  },
  {
    icon: "Star",
    title: "Excelencia",
    body: "Nos comprometemos a hacer las cosas bien, con calidad y siempre pensando en el cliente.",
  },
  {
    icon: "CheckCircle",
    title: "Responsabilidad",
    body: "Asumimos nuestros deberes con compromiso individual y colectivo.",
  },
  {
    icon: "Gavel",
    title: "Legalidad",
    body: "Cumplimos con todos los requisitos y normas legales vigentes.",
  },
] as const;

/** Enlaces de la página Evidencia científica (originales, verbatim) */
export const evidenceIntro =
  "En esta sección encontrarás estudios y organizaciones médicas que investigan los posibles efectos terapéuticos del hidrógeno molecular. Todos los enlaces dirigen a fuentes verificables y reconocidas.";

export const evidenceLinks = [
  "https://hidrolux.com/blog/el-agua-hidrogenada-la-clave-para-el-rendimiento-deportivo-y-la-recuperacion-en-2025/",
  "https://pubmed.ncbi.nlm.nih.gov/17486089/",
  "https://pubmed.ncbi.nlm.nih.gov/17673169/",
  "https://www.clinicacondado.com/beneficios-de-las-terapias-respiratorias-en-pacientes-con-enfermedades-pulmonares_fb266181.html",
  "https://www.esteveteijin.com/fisioterapia-respiratoria/",
  "https://www.neumotec.com/como-funcionan-las-terapias-respiratorias-y-cuales-son-sus-principales-beneficios/",
  "https://clinicarecovery.com/fisioterapia-respiratoria-en-adultos-beneficios-tratamiento-y-cuando-es-necesaria/",
  "https://www.cun.es/enfermedades-tratamientos/cuidados-casa/como-realizar-fisioterapia-respiratoria",
  "https://www.webmd.com/es/diet/agua-hidrogenada-propiedades-saludables",
  "https://hidrogenadoragua.es/content/7-beneficios-del-agua-hidrogenada",
  "https://www.bebersalud.es/beneficios-del-agua-hidrogenada/",
  "https://www.bebersalud.es/beneficios-agua-hidrogenada-estudios-cientificos/",
  "https://huelightusa.com/es/que-es-mejor-para-el-bienestar-agua-hidrogenada-o-inhalacion-de-hidrogeno/",
] as const;

export const videos = {
  home: "ZMhfEdBk6P0",
  quienesSomos: "c4UV0FEq08I",
  terapia: "gsHVj-sb8jI",
  camaraFotonica: { vimeo: "1133223727" },
} as const;
