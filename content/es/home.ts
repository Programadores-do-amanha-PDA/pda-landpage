// Versión en español de content/home.ts. Misma estructura; el archivo en portugués es la fuente.
// Los testimonios de los alumni se traducen con fidelidad, sin editar (decisión del equipo, dic/2026).
import * as pt from "../home";
import { FORMS, ROUTES, SOURCES } from "../links";

export const hero: typeof pt.hero = {
  title: [
    [{ text: "Producimos" }],
    [{ text: "riqueza en la" }, { text: "base", mark: "bar" }],
    [{ text: "de la pirámide", mark: "bar" }],
  ],
  lead: [
    { text: "Seleccionamos a nuestros estudiantes entre el " },
    { text: "10% más pobre", mark: "strong" },
    { text: " de Brasil y, en solo " },
    { text: "3 años", mark: "strong" },
    { text: ", alcanzan los ingresos del " },
    { text: "10% más rico", mark: "strong" },
    { text: "." },
  ],
  primaryCta: { label: "Patrocina la movilidad social", href: ROUTES.doe },
  secondaryCta: { label: "Contrata talento", href: ROUTES.contrate },
  image: {
    ...pt.hero.image,
    alt: "Mosaico con fotos de alumni de Programadores do Amanhã",
  },
};

export const numbers: typeof pt.numbers = {
  label: "Números",
  items: [
    { value: "2019", caption: "Año de fundación" },
    { value: "+500", caption: "Jóvenes seleccionados" },
    { value: "+100", caption: "Empresas ya contrataron a nuestros talentos" },
    { value: "R$ 12M+", caption: "En ingresos generados por la red de alumni" },
  ],
  note: "Datos actualizados en octubre de 2026.",
};

export const problem: typeof pt.problem = {
  title: [
    { text: "En Brasil, la pobreza " },
    { text: "se hereda.", mark: "yellow" },
  ],
  lead: "Nacer en la mitad más pobre del país todavía define hasta dónde puede llegar una persona. Existimos para romper ese ciclo en una sola generación.",
  stats: [
    {
      value: "1,8%",
      text: "Es la probabilidad de que un joven nacido en la mitad más pobre de Brasil llegue al 10% más rico.",
    },
    {
      value: "9 generaciones",
      text: "Es el tiempo que tarda una familia del 10% más pobre en alcanzar el ingreso promedio del 50% más rico.",
    },
  ],
  closing: [
    { text: "Nosotros acortamos ese camino a " },
    { text: "3 años.", mark: "bar" },
  ],
  sources: [
    {
      stat: "1,8%",
      name: "Atlas da Mobilidade Social",
      href: SOURCES.atlasMobilidade,
    },
    { stat: "9 generaciones", name: "Global Social Mobility Index 2020" },
  ],
};

export const pillars: typeof pt.pillars = {
  lead: "Capacitamos a jóvenes en las habilidades que exigen las mayores empresas de Brasil:",
  items: [
    {
      number: "01",
      title: "Inteligencia Artificial",
      text: "Del primer prompt a la orquestación de múltiples agentes integrados con APIs y sistemas reales.",
    },
    {
      number: "02",
      title: "High Agency",
      text: "Autonomía, iniciativa y responsabilidad para aprender rápido y encontrar soluciones en escenarios de incertidumbre.",
    },
    {
      number: "03",
      title: "Emprendimiento",
      text: "High Agency en la práctica: identificar oportunidades, construir soluciones y probar ideas en el mundo real.",
    },
  ],
};

export const salaryCurve: typeof pt.salaryCurve = {
  title: "Remuneración promedio por año de trabajo",
  data: [
    { label: "Año 0", value: 2423 },
    { label: "Año 1", value: 2700 },
    { label: "Año 2", value: 4833 },
    { label: "Año 3", value: 8662 },
  ],
  reference: { label: "Top 10% de ingresos en Brasil", value: 8034 },
};

export const proof: typeof pt.proof = {
  title: "En 3 años, los ingresos de los alumni se multiplican por más de tres",
  text: "R$ 2.423 en el primer año de trabajo. R$ 8.662 en el tercero, por encima de la línea del 10% más rico de Brasil.",
  highlight: {
    value: "7 alumni",
    text: " ya están en el 5% más rico del país, con una edad promedio de 21 años.",
  },
  cta: { label: "Conoce nuestro impacto", href: ROUTES.impacto },
};

export const testimonial: typeof pt.testimonial = {
  ...pt.testimonial,
  quote:
    "Marcó un antes y un después en mi vida. Entré como pasante en Itaú y, después de 1 año y 3 meses, me contrataron de forma permanente como ingeniera de software.",
  details: "Cohorte 2 · Osasco, SP · Itaú Unibanco",
  photo: pt.testimonial.photo && {
    ...pt.testimonial.photo,
    alt: "Karen Francisco sonriendo, sentada en su escritorio",
  },
  photoPlaceholder: "[FOTO KAREN]",
};

export const support: typeof pt.support = {
  title: "Cómo apoyar",
  cards: [
    {
      number: "01",
      title: "Apoyar como empresa",
      text: "Patrocina la formación de jóvenes de bajos ingresos y abre vacantes de pasantía, trainee o analista júnior para los talentos que formamos en tecnología, IA e inglés, con validación técnica y conductual.",
      ctas: [
        { label: "Quiero donar", href: ROUTES.doe },
        { label: "Quiero contratar", href: ROUTES.contrate },
      ],
      tone: "purple",
    },
    {
      number: "02",
      title: "Apoyar como persona",
      text: "Tu donación, única o recurrente, financia la formación completa de jóvenes que, en 3 años de carrera, superan los ingresos del 10% más rico de Brasil. También puedes donar tu tiempo como mentor.",
      ctas: [
        { label: "Quiero donar", href: ROUTES.doe },
        { label: "Quiero ser mentor", href: ROUTES.sejaMentor },
      ],
      tone: "light",
    },
  ],
};

export const partners: typeof pt.partners = {
  ...pt.partners,
  title: "Quienes lo hicieron y lo hacen posible",
};

export const closing: typeof pt.closing = {
  symbol: pt.closing.symbol,
  statement:
    "Invertimos en jóvenes que no solo van a acompañar el futuro del trabajo. Lo van a construir.",
  primaryCta: { label: "Súmate", href: ROUTES.doe },
  secondaryCta: { label: "Quiero inscribirme", href: FORMS.inscricao },
};
