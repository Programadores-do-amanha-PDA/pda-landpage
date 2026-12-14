// Versión en español de content/contrate.ts. Misma estructura; el archivo en portugués es la fuente.
import * as pt from "../contrate";
import { FORMS } from "../links";

export const meta: typeof pt.meta = {
  title: "Contrata talento | Programadores do Amanhã",
  description:
    "Más de 100 empresas ya contrataron a los jóvenes que formamos en programación, inteligencia artificial e inglés. Contrata talento para tu equipo.",
};

export const hero: typeof pt.hero = {
  title: [
    [{ text: "Contrata talento." }],
    [{ text: "Cambia una" }, { text: "vida.", mark: "bar" }],
  ],
  lead: "Más de 100 empresas ya contrataron a los jóvenes que formamos en programación, inteligencia artificial e inglés.",
  cta: { label: "Quiero contratar", href: FORMS.empresas },
};

export const hire: typeof pt.hire = {
  title: "Talentos listos para tu equipo",
  lead: "Tú abres la vacante de pasantía, trainee o analista júnior. Nosotros recomendamos a jóvenes que ya pasaron por nuestra validación técnica y conductual. Tu equipo recibe talentos alineados con la vacante y dedica menos tiempo a la selección.",
  skills: [
    {
      title: "Programación e IA",
      text: "Del código a agentes de inteligencia artificial integrados con sistemas reales.",
    },
    {
      title: "Inglés",
      text: "Inglés para el día a día del mercado de tecnología.",
    },
    {
      title: "High Agency",
      text: "Autonomía, iniciativa y responsabilidad por el propio trabajo.",
    },
    {
      title: "Trabajo en squad",
      text: "Experiencia con metodologías ágiles en proyectos reales.",
    },
  ],
  logosTitle: "Empresas que ya contrataron",
  logos: pt.hire.logos,
  cta: { label: "Abrir una vacante", href: FORMS.empresas },
};

export const talents: typeof pt.talents = {
  title: "Conoce a nuestros talentos",
  lead: "Jóvenes que formamos y que están listos para su próxima vacante. Mira el LinkedIn y el GitHub de cada uno.",
  linkedinLabel: (name) => `LinkedIn de ${name} (se abre en una pestaña nueva)`,
  githubLabel: (name) => `GitHub de ${name} (se abre en una pestaña nueva)`,
  people: pt.talents.people,
};
