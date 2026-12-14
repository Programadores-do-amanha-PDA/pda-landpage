// English version of content/site.ts. Same structure; the Portuguese file is the source.
import * as pt from "../site";
import { CONTATO_EMAIL, CONTATO_MAILTO, FORMS, ROUTES, SOCIAL } from "../links";

export const site: typeof pt.site = {
  ...pt.site,
  defaultTitle: "Programadores do Amanhã | We create wealth at the base of the pyramid",
  defaultDescription:
    "We select our students from the poorest 10% of Brazil and, in just 3 years, they reach the income of the richest 10%.",
  keywords:
    "programadores do amanhã, social mobility, low income, technology, programming, artificial intelligence, english, employability, nonprofit, brazil, young people",
};

export const nav: typeof pt.nav = {
  links: [
    { label: "Impact", href: ROUTES.impacto },
    { label: "Hire talent", href: ROUTES.contrate },
    { label: "About us", href: ROUTES.sobre },
    { label: "Apply", href: FORMS.inscricao },
  ],
  cta: { label: "Donate", href: ROUTES.doe },
};

export const footer: typeof pt.footer = {
  ...pt.footer,
  tagline: "We create wealth at the base of the pyramid.",
  columns: [
    {
      title: "About",
      links: [
        { label: "About us", href: ROUTES.sobre },
        { label: "Impact", href: ROUTES.impacto },
        { label: "In the media", href: ROUTES.naMidia },
        { label: "Transparency", href: ROUTES.transparencia },
      ],
    },
    {
      title: "Get involved",
      links: [
        { label: "Donate", href: ROUTES.doe },
        { label: "Hire talent", href: ROUTES.contrate },
        { label: "Become a mentor", href: ROUTES.sejaMentor },
        { label: "Apply", href: FORMS.inscricao },
      ],
    },
    {
      title: "Social",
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
      name: "BTG Soma Trust Seal, class of 2022",
      src: "/assets/selos/btg-soma.jpg",
    },
    { name: "UN Global Compact Network Brazil", src: "/assets/selos/pacto-global.jpg" },
    {
      name: "SDG 8: Decent work and economic growth",
      src: "/assets/selos/ods8.jpg",
    },
  ],
  legal:
    "Programadores do Amanhã · CNPJ 44.641.193/0001-35 · All rights reserved.",
};

export const cookieBanner: typeof pt.cookieBanner = {
  text: "We use Google Analytics cookies to measure visits to the site and the results of our ads.",
  accept: "Accept",
  decline: "Decline",
};

export const ui: typeof pt.ui = {
  htmlLang: "en",
  ogLocale: "en_US",
  skipToContent: "Skip to content",
  donateShort: "Donate",
  menu: "Menu",
  mainNav: "Main",
  languageNav: "Language",
  seals: "Seals and commitments",
  cookieBanner: "Cookie notice",
  source: "Source:",
  sources: "Sources:",
  testimonial: "Testimonial",
  boardsAndTeam: "Boards and team",
  support: "Support us",
  photoSpace: (name: string) => `Placeholder for a photo of ${name}`,
  portraitOf: (name: string) => `Portrait of ${name}`,
  opensArticle: "(opens the article in a new tab)",
  opensNewTab: "(opens in a new tab)",
  donateError:
    "We couldn't open the donation form right now. Please reload the page and try again.",
  chart: {
    band: "Income bracket",
    monthlyIncome: "Monthly income",
    referenceLine: "Reference line",
    workYear: "Year of work",
    averagePay: "Average pay",
  },
};
