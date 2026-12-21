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
  lead: "Young people we trained who are ready for their next role. Search by name or technology and filter by area and state.",
  searchLabel: "Search by name or technology",
  searchPlaceholder: "E.g.: React, Python, Ana",
  areaLabel: "Area",
  allAreas: "All",
  stateLabel: "State",
  allStates: "All states",
  clear: "Clear filters",
  showMore: "Show more talent",
  count: "Showing {shown} of {total} people",
  countOne: "1 person found",
  noResults: "No one matches these filters.",
  relocationFilter: "Open to relocating",
  relocation: {
    sim: "Open to relocating",
    "a-combinar": "Open to relocating, to be discussed",
  },
  turma: "Class of {year}",
  linkedinLabel: "{name} on LinkedIn (opens in a new tab)",
  githubLabel: "{name} on GitHub (opens in a new tab)",
  areas: {
    "front-end": "Front-end",
    "back-end": "Back-end",
    "full-stack": "Full stack",
    "dados-ia": "Data and AI",
  },
  techLabels: {
    "HTML e CSS": "HTML and CSS",
    "IA generativa": "Generative AI",
    "Testes automatizados": "Automated testing",
  },
  bios: {
    "alexsander-gomes-de-oliveira": "I enjoy logical reasoning, thinking things through and finding solutions to real-world problems. I’m looking for my first job as a back-end dev",
    "ana-clara-silva-xavier": "I want to sharpen my skills, gain new knowledge and contribute collaboratively to the organization’s results.",
    "ariely-figueiredo-floquet-paim": "Software Engineering student. I bring together code, AI and automation, focusing on back end, full stack and innovation, looking for new opportunities.",
    "beatriz-dos-santos-magalhaes": "From the Brazilian national team to code. I learn fast, adapt and solve real problems, from front end to back end, as part of a team.",
    "cleison-pinto-mendes": "I’m a Systems Analysis and Development student and I like turning challenges into solutions through programming, automation and artificial intelligence.",
    "daniel-moreira-dos-santos": "I’ve been a web developer since 2023. I like turning ideas into working digital solutions and I want to grow as a front-end developer.",
    "deivid-caldas": "Combining a background in finance, design and AI to build intuitive web interfaces. I’m looking for my first opportunity to grow and create value.",
    "eduarda-silva-santos": "I’m a full stack developer, passionate about back end, data and AI. I aim to build scalable solutions that solve real problems.",
    "eduardo-lopes": "I like solving problems, exploring new technologies and applying my knowledge as a developer to build efficient solutions.",
    "elzo-ithallo": "I like solving problems by building applications with JavaScript, Node.js and Python. I’m looking for my first opportunity as a back-end dev.",
    "fabyola-da-silva-campos": "Passionate about technology and AI, I want to turn ideas into solutions and grow professionally as a front-end or full stack developer.",
    "gabriel-da-silva-santos": "I like understanding problems and building useful solutions. I value collaboration, code quality and responsibility in every delivery.",
    "irlan-norberto-santos-cordeiro": "I build and unblock real products by bringing together business, full-stack code, data and automation. Open to remote or hybrid opportunities.",
    "jeronimo-santos-rodrigues": "I take real projects to production as a freelancer. DIO Campus Expert ambassador, focused on impact, collaboration and end-to-end delivery.",
    "jorge-assuncao-neto": "A curious full stack dev who learns by doing and likes combining code and AI to solve real problems. I’m looking for my first opportunity.",
    "laissa-vitoria-martins-dos-santos": "I like listening to people and turning real problems into simple solutions with technology. I’m looking for my first job as a junior dev.",
    "maju-batista": "I like encouraging women in the exact sciences, working toward a fairer society.",
    "marlon-neves-da-mota": "I like turning repetitive tasks into automated solutions that simplify processes and make people’s daily lives easier.",
    "matheus-belchior-dutra-carvalho": "I like to innovate and boost productivity through smart automation. I’m looking for my first job as a back-end dev.",
    "matheus-da-silva-gregoriano-do-nascimento": "To me, data is the only universal language. We see data all the time, even without noticing. That’s why I chose Data and AI for my job search.",
    "matheus-de-sa-aguiar": "I like using technology to solve problems and create solutions that make a difference in people’s lives.",
    "odilon-de-campos": "I really enjoy learning and putting my knowledge into practice. I’m looking for my first job as a full stack dev, QA and pentester.",
    "patrick-ryan-de-oliveira": "I’m a Software Engineering student and I like turning ideas into digital solutions. I want to grow as a front-end developer.",
    "paulo-jonathan-ribeiro-luz": "I’m driven by curiosity, I like solving problems and I want to use technology to make people’s lives easier.",
    "pedro-aruana-silva-mascarenhas": "Junior dev with React and TypeScript. I like turning real problems into simple, fast interfaces. I’m looking for my first job.",
    "pedro-de-sousa-freitas": "I turn real problems into solutions with AI and code. I’m looking for my first internship in software development.",
    "pedro-henrique-amorim-araujo-de-santana": "Support taught me that there’s a human behind every bug. That’s why I code with the user in mind, not just whoever reads the code.",
    "samuel-douglas-m-martins": "I always ask myself: how can this solution, combined with technology, make an impact on people’s lives?",
    "samuel-marques-de-araujo": "Information Systems student and full stack dev. I research AI-driven automated testing and I’m looking for opportunities to bring code and innovation together.",
    "sky-da-cunha-moura": "I like to make a real impact wherever I go. I’m looking for my first job as a developer.",
    "stella-goncalves-mendonca": "I like solving problems, learning new technologies and building solutions that make a difference and make people’s lives easier.",
    "victoria-ingrid-oliveira": "I like exploring how technology solves real problems. My journey has shown me that building solutions goes beyond programming.",
  },
};
