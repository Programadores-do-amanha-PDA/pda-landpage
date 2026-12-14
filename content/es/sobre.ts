// Versión en español de content/sobre.ts. Misma estructura; el archivo en portugués es la fuente.
import * as pt from "../sobre";

/** Mismos grupos, personas y orden que el archivo en portugués; solo cambian títulos y cargos. */
const roles: Record<string, string> = {
  "Mônica Hauck": "Cofundadora de Sólides",
  "Robson Privado": "Cofundador de MadeiraMadeira",
  "Victor Salles": "Cofundador de Proteus Academy",
  "Lucas Marques": "Fundador de Shiva",
  "Beatriz Meigger": "Gerente de Impacto",
  "Cleber Guedes": "Director ejecutivo",
  "Letícia Silveira": "Gerente de Desarrollo Institucional",
  "Thauana Miranda": "Consejera de carrera",
};

const groupTitles: Record<string, string> = {
  "conselho-administracao": "Consejo de administración",
  "conselho-fiscal": "Consejo fiscal",
  "nosso-time": "Nuestro equipo",
};

export const meta: typeof pt.meta = {
  title: "Quiénes somos | Programadores do Amanhã",
  description:
    "Somos escuela, pero también somos puente. Desde 2019, Programadores do Amanhã forma a jóvenes de bajos ingresos en las habilidades que exigen las mayores empresas de Brasil y conecta a esos talentos con el mercado de tecnología.",
};

export const hero: typeof pt.hero = {
  title: [
    [{ text: "Somos escuela," }],
    [{ text: "pero también somos" }, { text: "puente", mark: "bar" }],
  ],
  lead: "Desde 2019, Programadores do Amanhã forma a jóvenes de bajos ingresos en las habilidades que exigen las mayores empresas de Brasil y conecta a esos talentos con el mercado de tecnología.",
};

export const mission: typeof pt.mission = {
  title: "Nuestra misión",
  text: [
    {
      text: "En alianza con algunas de las mayores empresas de tecnología de Brasil e institutos filantrópicos, nuestra ",
    },
    { text: "misión es generar ingresos y empleabilidad", mark: "strong" },
    {
      text: " a través de la conquista del primer empleo de jóvenes de todas las regiones de Brasil.",
    },
  ],
  valuesTitle: "Nuestros valores",
  values: [
    {
      title: "El impacto primero",
      text: "Existimos para generar ingresos y perspectivas de futuro para la juventud de bajos ingresos. Todas nuestras acciones se enfocan en capacitar y preparar a los jóvenes para el mercado laboral, porque sabemos que cuando un joven estudiante consigue empleo, toda su familia se ve impactada, lo que contribuye a poner fin a la pobreza generacional.",
    },
    {
      title: "Lo hacemos juntos",
      text: "Entendemos que los desafíos son colectivos y que juntos somos más capaces. Nos apoyamos porque nos importa cada persona que comparte el camino con nosotros. Sabemos que nuestros desafíos son grandes, pero que juntos podemos hacer que el camino individual sea más ligero y satisfactorio.",
    },
    {
      title: "Genuinamente apasionados",
      text: "Somos genuinamente apasionados por lo que hacemos porque entendemos que somos el medio para el cambio social que queremos ver para toda la juventud de bajos ingresos de Brasil.",
    },
    {
      title: "Responsabilidad por los resultados",
      text: "Siempre buscamos crear nuevas soluciones y formas de aumentar nuestro impacto. Probamos y aprendemos de los resultados, apoyándonos en datos e indicadores para entender cómo evolucionar.",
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
  title: "Transparencia",
  lead: "Creemos que la transparencia es fundamental para construir confianza y fortalecer nuestros lazos con quienes nos apoyan.",
  groups: [
    {
      title: "Auditoría y estados financieros",
      documents: [
        {
          label: "Certificado de auditoría contable 2024 (en portugués)",
          href: pt.transparency.groups[0].documents[0].href,
        },
        {
          label: "Estados financieros 2024 (en portugués)",
          href: pt.transparency.groups[0].documents[1].href,
        },
      ],
    },
    {
      title: "Estatuto y actas",
      documents: [
        {
          label: "Estatuto social (en portugués)",
          href: pt.transparency.groups[1].documents[0].href,
        },
        {
          label: "Acta de elección 2024 (en portugués)",
          href: pt.transparency.groups[1].documents[1].href,
        },
      ],
    },
  ],
};

export const media: typeof pt.media = {
  title: "En los medios",
  items: pt.media.items.map((item) =>
    item.href === pt.media.items[3].href
      ? { ...item, name: "Méliuz (video en YouTube)" }
      : item,
  ),
};

export const contact: typeof pt.contact = {
  ...pt.contact,
  title: "Contacto",
};
