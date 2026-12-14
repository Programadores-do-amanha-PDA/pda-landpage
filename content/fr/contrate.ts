// Version française de content/contrate.ts. Même structure ; le fichier en portugais fait foi.
import * as pt from "../contrate";
import { FORMS } from "../links";

export const meta: typeof pt.meta = {
  title: "Recruter un talent | Programadores do Amanhã",
  description:
    "Plus de 100 entreprises ont déjà recruté les jeunes que nous formons en programmation, en intelligence artificielle et en anglais. Recrutez un talent pour votre équipe.",
};

export const hero: typeof pt.hero = {
  title: [
    [{ text: "Recrutez un talent." }],
    [{ text: "Changez une" }, { text: "vie.", mark: "bar" }],
  ],
  lead: "Plus de 100 entreprises ont déjà recruté les jeunes que nous formons en programmation, en intelligence artificielle et en anglais.",
  cta: { label: "Je veux recruter", href: FORMS.empresas },
};

export const hire: typeof pt.hire = {
  title: "Des talents prêts pour votre équipe",
  lead: "Vous ouvrez un poste de stagiaire, de trainee ou d’analyste junior. Nous vous recommandons des jeunes qui ont déjà passé notre validation technique et comportementale. Votre équipe reçoit des talents adaptés au poste et consacre moins de temps au recrutement.",
  skills: [
    {
      title: "Programmation et IA",
      text: "Du code aux agents d’intelligence artificielle intégrés à des systèmes réels.",
    },
    {
      title: "Anglais",
      text: "L’anglais du quotidien dans le secteur de la tech.",
    },
    {
      title: "High Agency",
      text: "Autonomie, initiative et sens des responsabilités dans leur propre travail.",
    },
    {
      title: "Travail en squad",
      text: "Expérience des méthodes agiles sur des projets réels.",
    },
  ],
  logosTitle: "Entreprises qui ont déjà recruté",
  logos: pt.hire.logos,
  cta: { label: "Ouvrir un poste", href: FORMS.empresas },
};

export const talents: typeof pt.talents = {
  title: "Découvrez nos talents",
  lead: "Des jeunes que nous avons formés et qui sont prêts pour leur prochain poste. Consultez le LinkedIn et le GitHub de chacun.",
  linkedinLabel: (name) => `LinkedIn de ${name} (s’ouvre dans un nouvel onglet)`,
  githubLabel: (name) => `GitHub de ${name} (s’ouvre dans un nouvel onglet)`,
  people: pt.talents.people,
};
