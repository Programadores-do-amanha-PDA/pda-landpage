// English version of content/contrate.ts. Same structure; the Portuguese file is the source.
import * as pt from "../contrate";
import { FORMS } from "../links";

export const meta: typeof pt.meta = {
  title: "Hire talent | Programadores do Amanhã",
  description:
    "More than 100 companies have already hired the young people we train in programming, artificial intelligence and English. Hire talent for your team.",
};

export const hero: typeof pt.hero = {
  title: [
    [{ text: "Hire talent." }],
    [{ text: "Change a" }, { text: "life.", mark: "bar" }],
  ],
  lead: "More than 100 companies have already hired the young people we train in programming, artificial intelligence and English.",
  cta: { label: "I want to hire", href: FORMS.empresas },
};

export const hire: typeof pt.hire = {
  title: "Talent ready for your team",
  lead: "You open an internship, trainee or junior analyst position. We refer young people who have already passed our technical and behavioral screening. Your team gets talent that fits the role and spends less time on recruiting.",
  skills: [
    {
      title: "Programming and AI",
      text: "From code to artificial intelligence agents integrated with real systems.",
    },
    {
      title: "English",
      text: "English for everyday work in the tech industry.",
    },
    {
      title: "High Agency",
      text: "Autonomy, initiative and ownership of their own work.",
    },
    {
      title: "Squad work",
      text: "Experience with agile methodologies on real projects.",
    },
  ],
  logosTitle: "Companies that have hired our talent",
  logos: pt.hire.logos,
  cta: { label: "Open a position", href: FORMS.empresas },
};

export const talents: typeof pt.talents = {
  title: "Meet our talent",
  lead: "Young people we trained who are ready for their next role. See each one's LinkedIn and GitHub.",
  linkedinLabel: (name) => `${name} on LinkedIn (opens in a new tab)`,
  githubLabel: (name) => `${name} on GitHub (opens in a new tab)`,
  people: pt.talents.people,
};
