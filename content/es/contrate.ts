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
  lead: "Jóvenes que formamos y que están listos para su próxima vacante. Busca por nombre o tecnología y filtra por área y estado.",
  searchLabel: "Buscar por nombre o tecnología",
  searchPlaceholder: "Ej.: React, Python, Ana",
  areaLabel: "Área",
  allAreas: "Todas",
  stateLabel: "Estado",
  allStates: "Todos los estados",
  clear: "Borrar filtros",
  showMore: "Ver más talentos",
  count: "Mostrando {shown} de {total} talentos",
  countOne: "1 talento encontrado",
  noResults: "Ningún talento coincide con estos filtros.",
  relocationFilter: "Acepta mudarse de ciudad",
  relocation: {
    sim: "Acepta mudarse de ciudad",
    "a-combinar": "Acepta mudarse de ciudad, a convenir",
  },
  turma: "Promoción {year}",
  linkedinLabel: "LinkedIn de {name} (se abre en una pestaña nueva)",
  githubLabel: "GitHub de {name} (se abre en una pestaña nueva)",
  areas: {
    "front-end": "Front-end",
    "back-end": "Back-end",
    "full-stack": "Full stack",
    "dados-ia": "Datos e IA",
  },
  techLabels: {
    "HTML e CSS": "HTML y CSS",
    "IA generativa": "IA generativa",
    "Testes automatizados": "Pruebas automatizadas",
  },
  bios: {
    "alexsander-gomes-de-oliveira": "Me gusta el razonamiento lógico, pensar y encontrar la solución a problemas del mundo real. Busco mi primer empleo como dev back-end",
    "ana-clara-silva-xavier": "Busco perfeccionar mis competencias, adquirir nuevos conocimientos y contribuir de forma colaborativa a los resultados de la organización.",
    "ariely-figueiredo-floquet-paim": "Estudiante de Ingeniería de Software, uno código, IA y automatización con foco en back-end, full stack e innovación, en busca de nuevas oportunidades.",
    "beatriz-dos-santos-magalhaes": "De la Selección Brasileña al código. Aprendo rápido, me adapto y resuelvo problemas reales, del front al back, en equipo.",
    "cleison-pinto-mendes": "Soy estudiante de Análisis y Desarrollo de Sistemas y me gusta transformar desafíos en soluciones mediante la programación, la automatización y la inteligencia artificial.",
    "daniel-moreira-dos-santos": "Soy desarrollador web desde 2023, me gusta transformar ideas en soluciones digitales funcionales y busco crecer como desarrollador front-end.",
    "deivid-caldas": "Uniendo formación en finanzas, diseño e IA para crear interfaces web intuitivas. Busco mi primera oportunidad para crecer y generar valor.",
    "eduarda-silva-santos": "Soy desarrolladora full stack, apasionada por el backend, los datos y la IA. Busco crear soluciones escalables que resuelvan problemas reales.",
    "eduardo-lopes": "Me gusta resolver problemas, explorar nuevas tecnologías y aplicar mis conocimientos como desarrollador en la creación de soluciones eficientes.",
    "elzo-ithallo": "Me gusta resolver problemas creando aplicaciones con JavaScript, Node.js y Python. Busco mi primera oportunidad como dev backend.",
    "fabyola-da-silva-campos": "Apasionada por la tecnología y la IA, busco transformar ideas en soluciones y crecer profesionalmente como Front-End o Full Stack.",
    "gabriel-da-silva-santos": "Me gusta entender problemas y crear soluciones útiles. Valoro la colaboración, la calidad del código y la responsabilidad en cada entrega.",
    "irlan-norberto-santos-cordeiro": "Construyo y destrabo productos reales uniendo negocio, código full stack, datos y automatizaciones. Abierto a oportunidades remotas o híbridas.",
    "jeronimo-santos-rodrigues": "Llevo proyectos reales a producción como freelancer. Embajador DIO Campus Expert, enfocado en impacto, colaboración y entrega de punta a punta.",
    "jorge-assuncao-neto": "Full stack curioso que aprende haciendo y al que le gusta unir código e IA para resolver problemas reales. Busco mi primera oportunidad.",
    "laissa-vitoria-martins-dos-santos": "Me gusta escuchar a las personas y transformar problemas reales en soluciones simples con tecnología. Busco mi primer empleo como dev junior.",
    "maju-batista": "Me gusta incentivar a las mujeres en las ciencias exactas, en busca de una sociedad más justa.",
    "marlon-neves-da-mota": "Me gusta transformar tareas repetitivas en soluciones automatizadas que simplifican procesos y facilitan el día a día de las personas.",
    "matheus-belchior-dutra-carvalho": "Me gusta innovar y aumentar la productividad con automatizaciones inteligentes. Busco mi primer empleo como dev back-end.",
    "matheus-da-silva-gregoriano-do-nascimento": "Para mí, los datos son el único lenguaje universal. Vemos datos todo el tiempo, incluso sin darnos cuenta. Por eso elegí Datos e IA para mi búsqueda de empleo.",
    "matheus-de-sa-aguiar": "Me gusta usar la tecnología para resolver problemas y crear soluciones que impacten la vida de las personas.",
    "odilon-de-campos": "Me gusta mucho aprender y poner mis conocimientos en práctica. Busco mi primer empleo como dev full stack, QA y pentest.",
    "patrick-ryan-de-oliveira": "Soy estudiante de Ingeniería de Software y me gusta transformar ideas en soluciones digitales. Busco crecer como desarrollador front-end.",
    "paulo-jonathan-ribeiro-luz": "Me mueve la curiosidad, me gusta resolver problemas y quiero usar la tecnología para facilitar la vida de las personas.",
    "pedro-aruana-silva-mascarenhas": "Dev junior con React y TypeScript. Me gusta transformar problemas reales en interfaces simples y rápidas. Busco mi primer empleo.",
    "pedro-de-sousa-freitas": "Transformo problemas reales en soluciones con IA y código. Busco mis primeras prácticas en desarrollo de software.",
    "pedro-henrique-amorim-araujo-de-santana": "El soporte me enseñó que detrás de cada bug hay un ser humano. Por eso programo pensando en quien usa, no solo en quien lee el código.",
    "samuel-douglas-m-martins": "Siempre me hago la pregunta: ¿cómo puede esta solución, unida a la tecnología, generar impacto en la vida de las personas?",
    "samuel-marques-de-araujo": "Estudiante de Sistemas de Información y dev full stack. Investigo pruebas automatizadas con IA y busco oportunidades para unir código e innovación.",
    "sky-da-cunha-moura": "Me gusta generar un impacto real donde paso. Busco mi primer empleo como desarrolladora.",
    "stella-goncalves-mendonca": "Me gusta resolver problemas, aprender nuevas tecnologías y desarrollar soluciones que marquen la diferencia y faciliten la vida de las personas.",
    "victoria-ingrid-oliveira": "Me gusta explorar cómo la tecnología resuelve problemas reales. Mi trayectoria me mostró que crear soluciones va más allá de programar.",
  },
};
