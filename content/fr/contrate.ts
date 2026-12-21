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
  lead: "Des jeunes que nous avons formés et qui sont prêts pour leur prochain poste. Cherchez par nom ou technologie et filtrez par domaine et par État.",
  searchLabel: "Chercher par nom ou technologie",
  searchPlaceholder: "Ex. : React, Python, Ana",
  areaLabel: "Domaine",
  allAreas: "Tous",
  stateLabel: "État",
  allStates: "Tous les États",
  clear: "Effacer les filtres",
  showMore: "Voir plus de talents",
  count: "{shown} talents affichés sur {total}",
  countOne: "1 talent trouvé",
  noResults: "Aucun talent ne correspond à ces filtres.",
  relocationFilter: "Mobilité géographique",
  relocation: {
    sim: "Mobilité géographique : oui",
    "a-combinar": "Mobilité géographique : à discuter",
  },
  turma: "Promotion {year}",
  linkedinLabel: "LinkedIn de {name} (s’ouvre dans un nouvel onglet)",
  githubLabel: "GitHub de {name} (s’ouvre dans un nouvel onglet)",
  areas: {
    "front-end": "Front-end",
    "back-end": "Back-end",
    "full-stack": "Full stack",
    "dados-ia": "Données et IA",
  },
  techLabels: {
    "HTML e CSS": "HTML et CSS",
    "IA generativa": "IA générative",
    "Testes automatizados": "Tests automatisés",
  },
  bios: {
    "alexsander-gomes-de-oliveira": "J’aime le raisonnement logique, réfléchir et trouver la solution à des problèmes du monde réel. Je cherche mon premier poste de dev back-end",
    "ana-clara-silva-xavier": "Je cherche à développer mes compétences, à acquérir de nouvelles connaissances et à contribuer de manière collaborative aux résultats de l’organisation.",
    "ariely-figueiredo-floquet-paim": "Étudiante en génie logiciel, j’associe code, IA et automatisation avec un accent sur le back-end, le full stack et l’innovation, à la recherche de nouvelles opportunités.",
    "beatriz-dos-santos-magalhaes": "De l’équipe nationale brésilienne au code. J’apprends vite, je m’adapte et je résous des problèmes concrets, du front au back, en équipe.",
    "cleison-pinto-mendes": "Je suis étudiant en analyse et développement de systèmes et j’aime transformer les défis en solutions grâce à la programmation, à l’automatisation et à l’intelligence artificielle.",
    "daniel-moreira-dos-santos": "Je suis développeur web depuis 2023, j’aime transformer des idées en solutions numériques fonctionnelles et je veux progresser comme développeur front-end.",
    "deivid-caldas": "J’associe une formation en finance, le design et l’IA pour créer des interfaces web intuitives. Je cherche ma première opportunité pour progresser et créer de la valeur.",
    "eduarda-silva-santos": "Je suis développeuse full stack, passionnée par le back-end, les données et l’IA. Je cherche à créer des solutions évolutives qui résolvent des problèmes concrets.",
    "eduardo-lopes": "J’aime résoudre des problèmes, explorer de nouvelles technologies et mettre mes connaissances de développeur au service de solutions efficaces.",
    "elzo-ithallo": "J’aime résoudre des problèmes en créant des applications avec JavaScript, Node.js et Python. Je cherche ma première opportunité comme dev back-end.",
    "fabyola-da-silva-campos": "Passionnée de technologie et d’IA, je cherche à transformer des idées en solutions et à évoluer professionnellement comme développeuse front-end ou full stack.",
    "gabriel-da-silva-santos": "J’aime comprendre les problèmes et créer des solutions utiles. J’accorde de l’importance à la collaboration, à la qualité du code et à la responsabilité dans chaque livraison.",
    "irlan-norberto-santos-cordeiro": "Je construis et débloque des produits réels en réunissant métier, code full stack, données et automatisations. Ouvert à des opportunités en télétravail ou hybrides.",
    "jeronimo-santos-rodrigues": "Je mène des projets réels jusqu’à la production en freelance. Ambassadeur DIO Campus Expert, axé sur l’impact, la collaboration et la livraison de bout en bout.",
    "jorge-assuncao-neto": "Full stack curieux qui apprend en faisant et aime associer code et IA pour résoudre des problèmes réels. Je cherche ma première opportunité.",
    "laissa-vitoria-martins-dos-santos": "J’aime écouter les gens et transformer des problèmes réels en solutions simples grâce à la technologie. Je cherche mon premier poste de dev junior.",
    "maju-batista": "J’aime encourager les femmes dans les sciences exactes, pour une société plus juste.",
    "marlon-neves-da-mota": "J’aime transformer des tâches répétitives en solutions automatisées qui simplifient les processus et facilitent le quotidien des gens.",
    "matheus-belchior-dutra-carvalho": "J’aime innover et augmenter la productivité grâce à des automatisations intelligentes. Je cherche mon premier poste de dev back-end.",
    "matheus-da-silva-gregoriano-do-nascimento": "Pour moi, les données sont le seul langage universel. Nous voyons des données en permanence, même sans nous en rendre compte. C’est pourquoi j’ai choisi Données et IA pour ma recherche d’emploi.",
    "matheus-de-sa-aguiar": "J’aime utiliser la technologie pour résoudre des problèmes et créer des solutions qui ont un impact sur la vie des gens.",
    "odilon-de-campos": "J’aime beaucoup apprendre et mettre mes connaissances en pratique. Je cherche mon premier poste de dev full stack, QA et pentest.",
    "patrick-ryan-de-oliveira": "Je suis étudiant en génie logiciel et j’aime transformer des idées en solutions numériques. Je veux progresser comme développeur front-end.",
    "paulo-jonathan-ribeiro-luz": "Je suis animé par la curiosité, j’aime résoudre des problèmes et je veux utiliser la technologie pour faciliter la vie des gens.",
    "pedro-aruana-silva-mascarenhas": "Dev junior en React et TypeScript. J’aime transformer des problèmes réels en interfaces simples et rapides. Je cherche mon premier poste.",
    "pedro-de-sousa-freitas": "Je transforme des problèmes concrets en solutions avec l’IA et le code. Je cherche mon premier stage en développement logiciel.",
    "pedro-henrique-amorim-araujo-de-santana": "Le support m’a appris que derrière chaque bug il y a un humain. C’est pourquoi je code en pensant à ceux qui utilisent le produit, pas seulement à ceux qui lisent le code.",
    "samuel-douglas-m-martins": "Je me pose toujours la question : comment cette solution, alliée à la technologie, peut-elle avoir un impact sur la vie des gens ?",
    "samuel-marques-de-araujo": "Étudiant en systèmes d’information et dev full stack. Je fais des recherches sur les tests automatisés avec l’IA et je cherche des opportunités pour allier code et innovation.",
    "sky-da-cunha-moura": "J’aime avoir un vrai impact partout où je passe. Je cherche mon premier poste de développeuse.",
    "stella-goncalves-mendonca": "J’aime résoudre des problèmes, apprendre de nouvelles technologies et développer des solutions qui font la différence et facilitent la vie des gens.",
    "victoria-ingrid-oliveira": "J’aime explorer comment la technologie résout des problèmes réels. Mon parcours m’a montré que créer des solutions va au-delà de la programmation.",
  },
};
