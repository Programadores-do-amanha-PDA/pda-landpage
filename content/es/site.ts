// Versión en español de content/site.ts. Misma estructura; el archivo en portugués es la fuente.
import * as pt from "../site";
import { CONTATO_EMAIL, CONTATO_MAILTO, FORMS, ROUTES, SOCIAL } from "../links";

export const site: typeof pt.site = {
  ...pt.site,
  defaultTitle:
    "Programadores do Amanhã | Producimos riqueza en la base de la pirámide",
  defaultDescription:
    "Seleccionamos a nuestros estudiantes entre el 10% más pobre de Brasil y, en solo 3 años, alcanzan los ingresos del 10% más rico.",
  keywords:
    "programadores do amanhã, movilidad social, bajos ingresos, tecnología, programación, inteligencia artificial, inglés, empleabilidad, ong, brasil, jóvenes",
};

export const nav: typeof pt.nav = {
  links: [
    { label: "Impacto", href: ROUTES.impacto },
    { label: "Contrata talento", href: ROUTES.contrate },
    { label: "Quiénes somos", href: ROUTES.sobre },
    { label: "Inscríbete", href: FORMS.inscricao },
  ],
  cta: { label: "Dona", href: ROUTES.doe },
};

export const footer: typeof pt.footer = {
  ...pt.footer,
  tagline: "Producimos riqueza en la base de la pirámide.",
  columns: [
    {
      title: "Sobre nosotros",
      links: [
        { label: "Quiénes somos", href: ROUTES.sobre },
        { label: "Impacto", href: ROUTES.impacto },
        { label: "En los medios", href: ROUTES.naMidia },
        { label: "Transparencia", href: ROUTES.transparencia },
      ],
    },
    {
      title: "Participa",
      links: [
        { label: "Dona", href: ROUTES.doe },
        { label: "Contrata talento", href: ROUTES.contrate },
        { label: "Sé mentor", href: ROUTES.sejaMentor },
        { label: "Inscríbete", href: FORMS.inscricao },
      ],
    },
    {
      title: "Redes",
      links: [
        { label: "Instagram", href: SOCIAL.instagram },
        { label: "LinkedIn", href: SOCIAL.linkedin },
        { label: "Medium", href: SOCIAL.medium },
      ],
    },
    {
      title: "Contacto",
      links: [{ label: CONTATO_EMAIL, href: CONTATO_MAILTO }],
    },
  ],
  seals: [
    {
      name: "Sello de Confianza BTG Soma, edición 2022",
      src: "/assets/selos/btg-soma.jpg",
    },
    {
      name: "Pacto Global de la ONU, Red Brasil",
      src: "/assets/selos/pacto-global.jpg",
    },
    {
      name: "ODS 8: Trabajo decente y crecimiento económico",
      src: "/assets/selos/ods8.jpg",
    },
  ],
  legal:
    "Programadores do Amanhã · CNPJ 44.641.193/0001-35 · Todos los derechos reservados.",
};

export const cookieBanner: typeof pt.cookieBanner = {
  text: "Usamos cookies de Google Analytics para medir las visitas al sitio y el resultado de nuestros anuncios.",
  accept: "Aceptar",
  decline: "Rechazar",
};

export const ui: typeof pt.ui = {
  htmlLang: "es",
  ogLocale: "es_LA",
  skipToContent: "Saltar al contenido",
  donateShort: "Dona",
  menu: "Menú",
  mainNav: "Principal",
  languageNav: "Idioma",
  seals: "Sellos y compromisos",
  cookieBanner: "Aviso de cookies",
  source: "Fuente:",
  sources: "Fuentes:",
  testimonial: "Testimonio",
  boardsAndTeam: "Consejos y equipo",
  support: "Apoya",
  photoSpace: (name: string) => `Espacio para la foto de ${name}`,
  portraitOf: (name: string) => `Retrato de ${name}`,
  opensArticle: "(abre el artículo en una pestaña nueva)",
  opensNewTab: "(abre en una pestaña nueva)",
  donateError:
    "No pudimos abrir la donación en este momento. Recarga la página e inténtalo de nuevo.",
  chart: {
    band: "Franja",
    monthlyIncome: "Remuneración mensual",
    referenceLine: "Línea de referencia",
    workYear: "Año de trabajo",
    averagePay: "Remuneración promedio",
  },
};
