// Versión en español de content/impacto.ts. Misma estructura; el archivo en portugués es la fuente.
// Las historias de los alumni se traducen con fidelidad, sin editar (decisión del equipo, dic/2026).
// Las fuentes de datos mantienen su nombre original.
import * as pt from "../impacto";
import { ROUTES } from "../links";

/** Mismas personas, fotos y orden que el archivo en portugués; solo cambia el texto. */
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
  title: "Impacto | Programadores do Amanhã",
  description:
    "Números reales, historias reales. Seleccionamos a nuestros estudiantes entre el 10% más pobre de Brasil y, en solo 3 años, alcanzan los ingresos del 10% más rico.",
};

export const opening: typeof pt.opening = {
  title: [
    [{ text: "Números reales." }],
    [{ text: "Historias reales.", mark: "bar" }],
  ],
  lead: [
    { text: "Seleccionamos a nuestros estudiantes entre el " },
    { text: "10% más pobre", mark: "strong" },
    { text: " de Brasil. En solo " },
    { text: "3 años", mark: "strong" },
    { text: ", alcanzan los ingresos del " },
    { text: "10% más rico", mark: "strong" },
    { text: "." },
  ],
};

export const pyramid: typeof pt.pyramid = {
  title: "La pirámide de ingresos en Brasil",
  text: [
    { text: "Solo el " },
    { text: "10%", mark: "strong" },
    { text: " de la población brasileña tiene una remuneración mensual desde " },
    { text: "R$ 8.034", mark: "strong" },
    { text: "." },
  ],
  stat: {
    value: "Top 5%",
    text: "7 alumni ya están en el 5% más rico de Brasil. Con una edad promedio de 21 años, este grupo tiene ingresos superiores a R$ 10.313.",
  },
  chartTitle: "Ingreso mensual de los trabajadores brasileños",
  levels: [
    { label: "Top 1%", value: 21767 },
    { label: "Top 5%", value: 10313 },
    { label: "Top 10%", value: 8034, highlight: true },
    { label: "Promedio de Brasil", value: 2020 },
    { label: "Jóvenes de 18 a 24 años", value: 1726 },
  ],
  note: "El ancho de cada franja indica la posición en la pirámide, no el valor.",
  sources: pt.pyramid.sources,
};

export const curve: typeof pt.curve = {
  title: "En 3 años, los ingresos de los alumni se multiplican por más de tres",
  text: "R$ 2.423 en el primer año de trabajo. R$ 8.662 en el tercero, por encima de la línea del 10% más rico de Brasil.",
};

export const highlights: typeof pt.highlights = {
  label: "Destacados",
  items: [
    {
      value: "R$ 12M+",
      text: "En ingresos acumulados generados por la red de alumni que ingresó al mercado de tecnología.",
    },
    {
      value: "+400%",
      text: "De aumento en el ingreso familiar en decenas de casos.",
    },
    {
      value: "24 estados",
      text: "Nuestros estudiantes vienen de más de 100 municipios, en todas las regiones del país.",
    },
  ],
  note: "Datos actualizados en octubre de 2026.",
};

export const stories: typeof pt.stories = {
  title: "Cada rostro es una trayectoria",
  subtitle: [
    { text: "Desde que se graduó la primera cohorte, empleamos en promedio a " },
    { text: "un joven por semana", mark: "strong" },
    { text: ", en más de 100 empresas." },
  ],
  people: [
    person(0, {
      turma: "Cohorte 3",
      alt: "Retrato de Anselmo Dias",
      story:
        "Todas las noches y los fines de semana que pasé estudiando en lugar de salir valieron la pena. Cada error se convirtió en una lección que me acercó a mi primer empleo.",
    }),
    person(1, {
      turma: "Cohorte 3",
      alt: "Retrato de Gabriela Reis sonriendo",
      story:
        "Un largo camino que valió cada paso. Mi historia demuestra que el éxito no se limita a lugares ni orígenes, sino a la fuerza de voluntad de cada uno.",
    }),
    person(2, {
      turma: "Cohorte 3",
      alt: "Débora Moura sonriendo, con la mano apoyada en el rostro",
      story:
        "Fueron muchos “no”, un proceso largo y momentos en los que quise rendirme. ¡Pero por fin llegó el tan soñado “sí”! PdA fue un verdadero puente en este camino.",
    }),
    person(3, {
      turma: "Cohorte 3",
      alt: "Retrato de Renan Oliveira, con lentes",
      story:
        "Recibir la aprobación de BCG fue la mejor noticia de mi mes. Ver que las metas que me tracé cuando empecé a estudiar programación con PdA dan resultado es gratificante.",
    }),
    person(4, {
      turma: "Cohorte 3",
      alt: "Retrato de Victória Santos",
      story:
        "Me siento aliviada y agradecida. Fue en PdA donde me di cuenta de que, además de las hard skills, era importante tomarme un tiempo para conocerme y desarrollar mis soft skills.",
    }),
    person(5, {
      turma: "Cohorte 4",
      alt: "Retrato de Diogo Silva sonriendo, con lentes",
      story:
        "¡Llegó el tan esperado “sí”! Los datos y la IA siempre fueron mi pasión, y PdA me orientó hacia este proceso de selección. Convirtió un camino difícil en un recorrido más ligero.",
    }),
    person(6, {
      turma: "Cohorte 4",
      alt: "Retrato de Larissa Oliveira sonriendo, con lentes",
      story:
        "No importa cuántos currículums enviemos ni cuántas entrevistas hagamos: el “sí” llega algún día. Si ustedes no pierden la esperanza, el suyo también llega.",
    }),
    person(7, {
      turma: "Cohorte 6",
      alt: "Retrato de Thauan Carneiro, con lentes y camiseta negra",
      story:
        "Era mi último intento en esta área. Cuando llegó la noticia, mi mamá dijo: “Ahora podemos comer lo que se nos antoje”. Parece simple, pero no tenía precio.",
    }),
    person(8, {
      turma: "Cohorte 6",
      alt: "Retrato de Maria Alice Miranda, con lentes",
      story:
        "Conseguir mi primer empleo en tecnología a los 18 años era algo que nunca imaginé. Llegué a la programación sin planearlo, y PdA fue mi gran puerta de entrada.",
    }),
    person(9, {
      turma: "Cohorte 6",
      alt: "Retrato de Maria Eduarda Souza, con lentes",
      story:
        "Vengo de la periferia, donde las oportunidades no siempre aparecen. Fueron horas estudiando, equivocándome y volviendo a empezar. Este empleo es solo el comienzo, y quiero demostrar que quien viene de donde yo vengo puede llegar lejos.",
    }),
  ],
};

export const permanence: typeof pt.permanence = {
  title: "La tecnología transforma cuando la dignidad viene con ella",
  lead: "Durante toda la formación, cada joven recibe un acompañamiento cercano, con apoyo económico, emocional y estructural para no abandonar.",
  items: [
    { value: "+4.000 horas", text: "De sesiones de terapia" },
    { value: "+R$ 150 mil", text: "En ayuda económica para el ingreso familiar" },
    { value: "+300", text: "Computadoras portátiles entregadas" },
    { value: "+100", text: "Jóvenes apoyados con internet" },
  ],
  note: "Datos actualizados en octubre de 2026.",
  cta: { label: "Apoya a la próxima cohorte", href: ROUTES.doe },
};
