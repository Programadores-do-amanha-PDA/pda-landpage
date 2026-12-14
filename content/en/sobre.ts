// English version of content/sobre.ts. Same structure; the Portuguese file is the source.
import * as pt from "../sobre";

/** Same groups, people and order as the Portuguese file; only titles and roles change. */
const roles: Record<string, string> = {
  "Mônica Hauck": "Co-founder of Sólides",
  "Robson Privado": "Co-founder of MadeiraMadeira",
  "Victor Salles": "Co-founder of Proteus Academy",
  "Lucas Marques": "Founder of Shiva",
  "Beatriz Meigger": "Impact Manager",
  "Cleber Guedes": "Executive Director",
  "Letícia Silveira": "Institutional Development Manager",
  "Thauana Miranda": "Career Counselor",
};

const groupTitles: Record<string, string> = {
  "conselho-administracao": "Board of directors",
  "conselho-fiscal": "Fiscal council",
  "nosso-time": "Our team",
};

export const meta: typeof pt.meta = {
  title: "About us | Programadores do Amanhã",
  description:
    "We are a school, but we are also a bridge. Since 2019, Programadores do Amanhã has trained low-income young people in the skills that Brazil's largest companies demand and connected this talent to the tech job market.",
};

export const hero: typeof pt.hero = {
  title: [
    [{ text: "We are a school," }],
    [{ text: "but we are also a" }, { text: "bridge", mark: "bar" }],
  ],
  lead: "Since 2019, Programadores do Amanhã has trained low-income young people in the skills that Brazil's largest companies demand and connected this talent to the tech job market.",
};

export const mission: typeof pt.mission = {
  title: "Our mission",
  text: [
    {
      text: "In partnership with some of Brazil's largest tech companies and philanthropic institutes, our ",
    },
    { text: "mission is to generate income and employability", mark: "strong" },
    {
      text: " by helping young people from every region of Brazil land their first job.",
    },
  ],
  valuesTitle: "Our values",
  values: [
    {
      title: "Impact first",
      text: "We exist to generate income and future prospects for low-income youth. All our actions focus on training young people and preparing them for the job market, because we know that when a young student gets a job, their whole family is impacted, helping to end generational poverty.",
    },
    {
      title: "We do it together",
      text: "We understand that challenges are collective and that together we are more capable. We support each other because we care about every person who shares the journey with us. We know our challenges are big, but together we can make each individual journey lighter and more fulfilling.",
    },
    {
      title: "Genuinely passionate",
      text: "We are genuinely passionate about what we do because we understand that we are the means for the social change we want to see for all low-income youth in Brazil.",
    },
    {
      title: "Accountable for results",
      text: "We are always looking for new solutions and ways to increase our impact. We test and learn from the results, relying on data and indicators to understand how to improve.",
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
  title: "Transparency",
  lead: "We believe transparency is essential to build trust and strengthen our ties with our supporters.",
  groups: [
    {
      title: "Audit and financial statements",
      documents: [
        {
          label: "2024 accounting audit certificate (in Portuguese)",
          href: pt.transparency.groups[0].documents[0].href,
        },
        {
          label: "2024 financial statements (in Portuguese)",
          href: pt.transparency.groups[0].documents[1].href,
        },
      ],
    },
    {
      title: "Bylaws and minutes",
      documents: [
        {
          label: "Bylaws (in Portuguese)",
          href: pt.transparency.groups[1].documents[0].href,
        },
        {
          label: "2024 election minutes (in Portuguese)",
          href: pt.transparency.groups[1].documents[1].href,
        },
      ],
    },
  ],
};

export const media: typeof pt.media = {
  title: "In the media",
  items: pt.media.items.map((item) =>
    item.href === pt.media.items[3].href
      ? { ...item, name: "Méliuz (YouTube video)" }
      : item,
  ),
};

export const contact: typeof pt.contact = {
  ...pt.contact,
  title: "Contact",
};
