// Version française de content/impacto.ts. Même structure ; le fichier en portugais fait foi.
// Les histoires des alumni sont traduites fidèlement, sans retouche (décision de l’équipe, déc. 2026).
// Les sources des données gardent leur nom d’origine.
// Typographie :   = espace insécable,   = espace fine insécable.
import * as pt from "../impacto";
import { ROUTES } from "../links";

/** Mêmes personnes, photos et ordre que le fichier en portugais ; seul le texte change. */
const person = (
  i: number,
  text: { turma: string; alt: string; story: string },
) => {
  const p = pt.stories.people[i];
  return {
    ...p,
    turma: text.turma,
    photo: p.photo && { ...p.photo, alt: text.alt },
    story: text.story,
  };
};

export const meta: typeof pt.meta = {
  title: "Impact | Programadores do Amanhã",
  description:
    "Des chiffres réels, des histoires réelles. Nous sélectionnons nos élèves parmi les 10 % les plus pauvres du Brésil et, en seulement 3 ans, ils atteignent le revenu des 10 % les plus riches.",
};

export const opening: typeof pt.opening = {
  title: [
    [{ text: "Des chiffres réels." }],
    [{ text: "Des histoires réelles.", mark: "bar" }],
  ],
  lead: [
    { text: "Nous sélectionnons nos élèves parmi les " },
    { text: "10 % les plus pauvres", mark: "strong" },
    { text: " du Brésil. En seulement " },
    { text: "3 ans", mark: "strong" },
    { text: ", ils atteignent le revenu des " },
    { text: "10 % les plus riches", mark: "strong" },
    { text: "." },
  ],
};

export const pyramid: typeof pt.pyramid = {
  title: "La pyramide des revenus au Brésil",
  text: [
    { text: "Seuls " },
    { text: "10 %", mark: "strong" },
    { text: " des Brésiliens ont une rémunération mensuelle d’au moins " },
    { text: "R$ 8 034", mark: "strong" },
    { text: "." },
  ],
  stat: {
    value: "Top 5 %",
    text: "7 alumni font déjà partie des 5 % les plus riches du Brésil. Avec une moyenne d’âge de 21 ans, ce groupe a un revenu supérieur à R$ 10 313.",
  },
  chartTitle: "Revenu mensuel des travailleurs brésiliens",
  levels: [
    { label: "Top 1 %", value: 21767 },
    { label: "Top 5 %", value: 10313 },
    { label: "Top 10 %", value: 8034, highlight: true },
    { label: "Moyenne du Brésil", value: 2020 },
    { label: "Jeunes de 18 à 24 ans", value: 1726 },
  ],
  note: "La largeur de chaque tranche indique sa position dans la pyramide, pas le montant.",
  sources: pt.pyramid.sources,
};

export const curve: typeof pt.curve = {
  title: "En 3 ans, le revenu des alumni fait plus que tripler",
  text: "R$ 2 423 la première année de travail. R$ 8 662 la troisième, au-dessus de la ligne des 10 % les plus riches du Brésil.",
};

export const highlights: typeof pt.highlights = {
  label: "Points forts",
  items: [
    {
      value: "R$ 12M+",
      text: "De revenus cumulés générés par le réseau d’alumni entré sur le marché de la tech.",
    },
    {
      value: "+400 %",
      text: "D’augmentation du revenu familial dans des dizaines de cas.",
    },
    {
      value: "24 États",
      text: "Nos élèves viennent de plus de 100 communes, dans toutes les régions du pays.",
    },
  ],
  note: "Données mises à jour en octobre 2026.",
};

export const stories: typeof pt.stories = {
  title: "Chaque visage est un parcours",
  subtitle: [
    { text: "Depuis la remise des diplômes de notre première promotion, nous aidons en moyenne " },
    { text: "un jeune par semaine", mark: "strong" },
    { text: " à décrocher un emploi, dans plus de 100 entreprises." },
  ],
  people: [
    person(0, {
      turma: "Promotion 3",
      alt: "Portrait d’Anselmo Dias",
      story:
        "Toutes les soirées et tous les week-ends que j’ai passés à étudier au lieu de sortir en valaient la peine. Chaque erreur est devenue une leçon qui m’a rapproché de mon premier emploi.",
    }),
    person(1, {
      turma: "Promotion 3",
      alt: "Portrait de Gabriela Reis souriante",
      story:
        "Un long parcours qui valait chaque pas. Mon histoire prouve que la réussite n’est pas liée aux lieux ni aux origines, mais à la volonté de chacun.",
    }),
    person(2, {
      turma: "Promotion 3",
      alt: "Débora Moura souriante, la main posée sur le visage",
      story:
        "Il y a eu beaucoup de « non », un long processus et des moments où j’ai voulu abandonner. Mais le « oui » tant attendu est enfin arrivé ! La PdA a été un véritable pont dans ce parcours.",
    }),
    person(3, {
      turma: "Promotion 3",
      alt: "Portrait de Renan Oliveira, avec des lunettes",
      story:
        "Être retenu par le BCG a été la meilleure nouvelle de mon mois. Voir porter leurs fruits les objectifs que je m’étais fixés quand j’ai commencé à apprendre la programmation avec la PdA, c’est gratifiant.",
    }),
    person(4, {
      turma: "Promotion 3",
      alt: "Portrait de Victória Santos",
      story:
        "Je me sens soulagée et reconnaissante. C’est à la PdA que j’ai compris qu’en plus des hard skills, il était important de prendre le temps de me connaître et de développer mes soft skills.",
    }),
    person(5, {
      turma: "Promotion 4",
      alt: "Portrait de Diogo Silva souriant, avec des lunettes",
      story:
        "Le « oui » tant attendu est arrivé ! Les données et l’IA ont toujours été ma passion, et la PdA m’a orienté vers ce processus de recrutement. Elle a transformé un chemin difficile en un parcours plus léger.",
    }),
    person(6, {
      turma: "Promotion 4",
      alt: "Portrait de Larissa Oliveira souriante, avec des lunettes",
      story:
        "Peu importe combien de CV on envoie ou combien d’entretiens on passe : le « oui » finit par arriver. Si vous ne perdez pas espoir, le vôtre arrivera aussi.",
    }),
    person(7, {
      turma: "Promotion 6",
      alt: "Portrait de Thauan Carneiro, avec des lunettes et un t-shirt noir",
      story:
        "C’était ma dernière tentative dans ce domaine. Quand la nouvelle est arrivée, ma mère a dit : « Maintenant, on peut manger tout ce qui nous fait envie ». Ça paraît simple, mais ça n’avait pas de prix.",
    }),
    person(8, {
      turma: "Promotion 6",
      alt: "Portrait de Maria Alice Miranda, avec des lunettes",
      story:
        "Décrocher mon premier emploi dans la tech à 18 ans, je ne l’aurais jamais imaginé. Je suis arrivée dans la programmation un peu par hasard, et la PdA a été ma grande porte d’entrée.",
    }),
    person(9, {
      turma: "Promotion 6",
      alt: "Portrait de Maria Eduarda Souza, avec des lunettes",
      story:
        "Je viens de la périphérie, où les opportunités ne se présentent pas toujours. Il y a eu des heures à étudier, à me tromper et à recommencer. Ce poste n’est qu’un début, et je veux montrer que ceux qui viennent d’où je viens peuvent aller loin.",
    }),
  ],
};

export const permanence: typeof pt.permanence = {
  title: "La technologie transforme quand la dignité l’accompagne",
  lead: "Pendant toute la formation, chaque jeune est suivi de près, avec un soutien financier, émotionnel et matériel pour ne pas abandonner.",
  items: [
    { value: "+4 000 heures", text: "De séances de thérapie" },
    { value: "+R$ 150 000", text: "D’aide financière pour le revenu familial" },
    { value: "+300", text: "Ordinateurs portables remis" },
    { value: "+100", text: "Jeunes aidés pour l’accès à internet" },
  ],
  note: "Données mises à jour en octobre 2026.",
  cta: { label: "Soutenez la prochaine promotion", href: ROUTES.doe },
};
