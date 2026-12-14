// Version française de content/site.ts. Même structure ; le fichier en portugais fait foi.
// Typographie :   = espace insécable,   = espace fine insécable.
import * as pt from "../site";
import { CONTATO_EMAIL, CONTATO_MAILTO, FORMS, ROUTES, SOCIAL } from "../links";

export const site: typeof pt.site = {
  ...pt.site,
  defaultTitle:
    "Programadores do Amanhã | Nous créons de la richesse à la base de la pyramide",
  defaultDescription:
    "Nous sélectionnons nos élèves parmi les 10 % les plus pauvres du Brésil et, en seulement 3 ans, ils atteignent le revenu des 10 % les plus riches.",
  keywords:
    "programadores do amanhã, mobilité sociale, faibles revenus, technologie, programmation, intelligence artificielle, anglais, employabilité, ong, brésil, jeunes",
};

export const nav: typeof pt.nav = {
  links: [
    { label: "Impact", href: ROUTES.impacto },
    { label: "Recruter un talent", href: ROUTES.contrate },
    { label: "Qui sommes-nous", href: ROUTES.sobre },
    { label: "Postuler", href: FORMS.inscricao },
  ],
  cta: { label: "Faire un don", href: ROUTES.doe },
};

export const footer: typeof pt.footer = {
  ...pt.footer,
  tagline: "Nous créons de la richesse à la base de la pyramide.",
  columns: [
    {
      title: "À propos",
      links: [
        { label: "Qui sommes-nous", href: ROUTES.sobre },
        { label: "Impact", href: ROUTES.impacto },
        { label: "Dans les médias", href: ROUTES.naMidia },
        { label: "Transparence", href: ROUTES.transparencia },
      ],
    },
    {
      title: "Participer",
      links: [
        { label: "Faire un don", href: ROUTES.doe },
        { label: "Recruter un talent", href: ROUTES.contrate },
        { label: "Devenir mentor", href: ROUTES.sejaMentor },
        { label: "Postuler", href: FORMS.inscricao },
      ],
    },
    {
      title: "Réseaux",
      links: [
        { label: "Instagram", href: SOCIAL.instagram },
        { label: "LinkedIn", href: SOCIAL.linkedin },
        { label: "Medium", href: SOCIAL.medium },
      ],
    },
    {
      title: "Contact",
      links: [{ label: CONTATO_EMAIL, href: CONTATO_MAILTO }],
    },
  ],
  seals: [
    {
      name: "Label de confiance BTG Soma, promotion 2022",
      src: "/assets/selos/btg-soma.jpg",
    },
    {
      name: "Pacte mondial des Nations unies, réseau Brésil",
      src: "/assets/selos/pacto-global.jpg",
    },
    {
      name: "ODD 8 : Travail décent et croissance économique",
      src: "/assets/selos/ods8.jpg",
    },
  ],
  legal:
    "Programadores do Amanhã · CNPJ 44.641.193/0001-35 · Tous droits réservés.",
};

export const cookieBanner: typeof pt.cookieBanner = {
  text: "Nous utilisons des cookies Google Analytics pour mesurer les visites sur le site et les résultats de nos annonces.",
  accept: "Accepter",
  decline: "Refuser",
};

export const ui: typeof pt.ui = {
  htmlLang: "fr",
  ogLocale: "fr_FR",
  skipToContent: "Aller au contenu",
  donateShort: "Donner",
  menu: "Menu",
  mainNav: "Navigation principale",
  languageNav: "Langue",
  seals: "Labels et engagements",
  cookieBanner: "Avis sur les cookies",
  source: "Source :",
  sources: "Sources :",
  testimonial: "Témoignage",
  boardsAndTeam: "Conseils et équipe",
  support: "Soutenez-nous",
  photoSpace: (name: string) => `Emplacement pour la photo de ${name}`,
  portraitOf: (name: string) => `Portrait de ${name}`,
  opensArticle: "(ouvre l’article dans un nouvel onglet)",
  opensNewTab: "(ouvre dans un nouvel onglet)",
  donateError:
    "Impossible d’ouvrir le formulaire de don pour le moment. Rechargez la page et réessayez.",
  chart: {
    band: "Tranche",
    monthlyIncome: "Rémunération mensuelle",
    referenceLine: "Ligne de référence",
    workYear: "Année de travail",
    averagePay: "Rémunération moyenne",
  },
};
