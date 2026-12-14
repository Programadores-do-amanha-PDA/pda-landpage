// Version française de content/home.ts. Même structure ; le fichier en portugais fait foi.
// Les témoignages des alumni sont traduits fidèlement, sans retouche (décision de l’équipe, déc. 2026).
// Typographie :   = espace insécable,   = espace fine insécable.
import * as pt from "../home";
import { FORMS, ROUTES, SOURCES } from "../links";

export const hero: typeof pt.hero = {
  title: [
    [{ text: "Nous créons de la" }],
    [{ text: "richesse à la" }, { text: "base", mark: "bar" }],
    [{ text: "de la pyramide", mark: "bar" }],
  ],
  lead: [
    { text: "Nous sélectionnons nos élèves parmi les " },
    { text: "10 % les plus pauvres", mark: "strong" },
    { text: " du Brésil et, en seulement " },
    { text: "3 ans", mark: "strong" },
    { text: ", ils atteignent le revenu des " },
    { text: "10 % les plus riches", mark: "strong" },
    { text: "." },
  ],
  primaryCta: { label: "Soutenez la mobilité sociale", href: ROUTES.doe },
  secondaryCta: { label: "Recruter un talent", href: ROUTES.contrate },
  image: {
    ...pt.hero.image,
    alt: "Mosaïque de photos d’alumni de Programadores do Amanhã",
  },
};

export const numbers: typeof pt.numbers = {
  label: "Chiffres",
  items: [
    { value: "2019", caption: "Année de création" },
    { value: "+500", caption: "Jeunes sélectionnés" },
    { value: "+100", caption: "Entreprises ont déjà recruté nos talents" },
    { value: "R$ 12M+", caption: "De revenus générés par le réseau d’alumni" },
  ],
  note: "Données mises à jour en octobre 2026.",
};

export const problem: typeof pt.problem = {
  title: [
    { text: "Au Brésil, la pauvreté " },
    { text: "est un héritage.", mark: "yellow" },
  ],
  lead: "Naître dans la moitié la plus pauvre du pays détermine encore jusqu’où une personne peut aller. Nous existons pour briser ce cycle en une seule génération.",
  stats: [
    {
      value: "1,8 %",
      text: "C’est la probabilité qu’un jeune né dans la moitié la plus pauvre du Brésil atteigne les 10 % les plus riches.",
    },
    {
      value: "9 générations",
      text: "C’est le temps qu’il faut à une famille parmi les 10 % les plus pauvres pour atteindre le revenu moyen des 50 % les plus riches.",
    },
  ],
  closing: [
    { text: "Nous raccourcissons ce chemin à " },
    { text: "3 ans.", mark: "bar" },
  ],
  sources: [
    {
      stat: "1,8 %",
      name: "Atlas da Mobilidade Social",
      href: SOURCES.atlasMobilidade,
    },
    { stat: "9 générations", name: "Global Social Mobility Index 2020" },
  ],
};

export const pillars: typeof pt.pillars = {
  lead: "Nous formons les jeunes aux compétences qu’exigent les plus grandes entreprises du Brésil :",
  items: [
    {
      number: "01",
      title: "Intelligence artificielle",
      text: "Du premier prompt à l’orchestration de plusieurs agents intégrés à des API et à des systèmes réels.",
    },
    {
      number: "02",
      title: "High Agency",
      text: "Autonomie, initiative et sens des responsabilités pour apprendre vite et trouver des solutions dans des contextes incertains.",
    },
    {
      number: "03",
      title: "Entrepreneuriat",
      text: "La High Agency en pratique : repérer des opportunités, construire des solutions et tester des idées dans le monde réel.",
    },
  ],
};

export const salaryCurve: typeof pt.salaryCurve = {
  title: "Rémunération moyenne par année de travail",
  data: [
    { label: "Année 0", value: 2423 },
    { label: "Année 1", value: 2700 },
    { label: "Année 2", value: 4833 },
    { label: "Année 3", value: 8662 },
  ],
  reference: { label: "Top 10 % des revenus au Brésil", value: 8034 },
};

export const proof: typeof pt.proof = {
  title: "En 3 ans, le revenu des alumni fait plus que tripler",
  text: "R$ 2 423 la première année de travail. R$ 8 662 la troisième, au-dessus de la ligne des 10 % les plus riches du Brésil.",
  highlight: {
    value: "7 alumni",
    text: " font déjà partie des 5 % les plus riches du pays, avec une moyenne d’âge de 21 ans.",
  },
  cta: { label: "Découvrez notre impact", href: ROUTES.impacto },
};

export const testimonial: typeof pt.testimonial = {
  ...pt.testimonial,
  quote:
    "Ça a été un tournant dans ma vie. Je suis entrée chez Itaú comme stagiaire et, après 1 an et 3 mois, j’ai été embauchée comme ingénieure logiciel.",
  details: "Promotion 2 · Osasco, SP · Itaú Unibanco",
  photo: pt.testimonial.photo && {
    ...pt.testimonial.photo,
    alt: "Karen Francisco souriante, assise à son bureau",
  },
  photoPlaceholder: "[PHOTO KAREN]",
};

export const support: typeof pt.support = {
  title: "Comment nous soutenir",
  cards: [
    {
      number: "01",
      title: "Soutenir en tant qu’entreprise",
      text: "Financez la formation de jeunes issus de milieux modestes et ouvrez des postes de stagiaire, de trainee ou d’analyste junior aux talents que nous formons en technologie, en IA et en anglais, avec une validation technique et comportementale.",
      ctas: [
        { label: "Je veux donner", href: ROUTES.doe },
        { label: "Je veux recruter", href: ROUTES.contrate },
      ],
      tone: "purple",
    },
    {
      number: "02",
      title: "Soutenir en tant que particulier",
      text: "Votre don, ponctuel ou mensuel, finance la formation complète de jeunes qui, en 3 ans de carrière, dépassent le revenu des 10 % les plus riches du Brésil. Vous pouvez aussi donner de votre temps comme mentor.",
      ctas: [
        { label: "Je veux donner", href: ROUTES.doe },
        { label: "Je veux être mentor", href: ROUTES.sejaMentor },
      ],
      tone: "light",
    },
  ],
};

export const partners: typeof pt.partners = {
  ...pt.partners,
  title: "Ceux qui ont rendu cela possible et continuent de le faire",
};

export const closing: typeof pt.closing = {
  symbol: pt.closing.symbol,
  statement:
    "Nous investissons dans des jeunes qui ne se contenteront pas de suivre l’avenir du travail. Ils vont le construire.",
  primaryCta: { label: "Rejoignez-nous", href: ROUTES.doe },
  secondaryCta: { label: "Je veux postuler", href: FORMS.inscricao },
};
