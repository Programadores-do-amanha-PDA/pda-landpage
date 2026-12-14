// Version française de content/sobre.ts. Même structure ; le fichier en portugais fait foi.
import * as pt from "../sobre";

/** Mêmes groupes, personnes et ordre que le fichier en portugais ; seuls les titres et les fonctions changent. */
const roles: Record<string, string> = {
  "Mônica Hauck": "Cofondatrice de Sólides",
  "Robson Privado": "Cofondateur de MadeiraMadeira",
  "Victor Salles": "Cofondateur de Proteus Academy",
  "Lucas Marques": "Fondateur de Shiva",
  "Beatriz Meigger": "Responsable de l’impact",
  "Cleber Guedes": "Directeur exécutif",
  "Letícia Silveira": "Responsable du développement institutionnel",
  "Thauana Miranda": "Conseillère carrière",
};

const groupTitles: Record<string, string> = {
  "conselho-administracao": "Conseil d’administration",
  "conselho-fiscal": "Conseil fiscal",
  "nosso-time": "Notre équipe",
};

export const meta: typeof pt.meta = {
  title: "Qui sommes-nous | Programadores do Amanhã",
  description:
    "Nous sommes une école, mais nous sommes aussi un pont. Depuis 2019, Programadores do Amanhã forme des jeunes issus de milieux modestes aux compétences qu’exigent les plus grandes entreprises du Brésil et met ces talents en relation avec le marché de la tech.",
};

export const hero: typeof pt.hero = {
  title: [
    [{ text: "Nous sommes une école," }],
    [{ text: "mais aussi un" }, { text: "pont", mark: "bar" }],
  ],
  lead: "Depuis 2019, Programadores do Amanhã forme des jeunes issus de milieux modestes aux compétences qu’exigent les plus grandes entreprises du Brésil et met ces talents en relation avec le marché de la tech.",
};

export const mission: typeof pt.mission = {
  title: "Notre mission",
  text: [
    {
      text: "En partenariat avec certaines des plus grandes entreprises technologiques du Brésil et des fondations philanthropiques, notre ",
    },
    { text: "mission est de générer des revenus et de l’employabilité", mark: "strong" },
    {
      text: " en aidant des jeunes de toutes les régions du Brésil à décrocher leur premier emploi.",
    },
  ],
  valuesTitle: "Nos valeurs",
  values: [
    {
      title: "L’impact avant tout",
      text: "Nous existons pour offrir des revenus et des perspectives d’avenir à la jeunesse issue de milieux modestes. Toutes nos actions visent à former les jeunes et à les préparer au marché du travail. Car nous savons que, lorsqu’un jeune étudiant trouve un emploi, c’est toute sa famille qui en bénéficie, ce qui contribue à mettre fin à la pauvreté transmise de génération en génération.",
    },
    {
      title: "Nous agissons ensemble",
      text: "Nous savons que les défis sont collectifs et qu’ensemble nous sommes plus forts. Nous nous soutenons parce que nous tenons à chaque personne qui partage ce parcours avec nous. Nos défis sont grands, mais ensemble nous pouvons rendre le parcours de chacun plus léger et plus épanouissant.",
    },
    {
      title: "Sincèrement passionnés",
      text: "Nous sommes sincèrement passionnés par ce que nous faisons, car nous savons que nous sommes les acteurs du changement social que nous voulons voir pour toute la jeunesse issue de milieux modestes au Brésil.",
    },
    {
      title: "Responsables de nos résultats",
      text: "Nous cherchons sans cesse de nouvelles solutions et de nouveaux moyens d’accroître notre impact. Nous testons et tirons les leçons des résultats, en nous appuyant sur des données et des indicateurs pour savoir comment progresser.",
    },
  ],
};

export const boards: typeof pt.boards = pt.boards.map((group) => ({
  ...group,
  title: groupTitles[group.id] ?? group.title,
  members: group.members.map((m) =>
    m.role ? { ...m, role: roles[m.name] ?? m.role } : m,
  ),
}));

export const transparency: typeof pt.transparency = {
  title: "Transparence",
  lead: "Nous croyons que la transparence est essentielle pour bâtir la confiance et renforcer nos liens avec celles et ceux qui nous soutiennent.",
  groups: [
    {
      title: "Audit et états financiers",
      documents: [
        {
          label: "Certificat d’audit comptable 2024 (en portugais)",
          href: pt.transparency.groups[0].documents[0].href,
        },
        {
          label: "États financiers 2024 (en portugais)",
          href: pt.transparency.groups[0].documents[1].href,
        },
      ],
    },
    {
      title: "Statuts et procès-verbaux",
      documents: [
        {
          label: "Statuts (en portugais)",
          href: pt.transparency.groups[1].documents[0].href,
        },
        {
          label: "Procès-verbal d’élection 2024 (en portugais)",
          href: pt.transparency.groups[1].documents[1].href,
        },
      ],
    },
  ],
};

export const media: typeof pt.media = {
  title: "Dans les médias",
  items: pt.media.items.map((item) =>
    item.href === pt.media.items[3].href
      ? { ...item, name: "Méliuz (vidéo YouTube)" }
      : item,
  ),
};

export const contact: typeof pt.contact = {
  ...pt.contact,
  title: "Contact",
};
