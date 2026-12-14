// Versión en español de content/doe.ts. Misma estructura; el archivo en portugués es la fuente.
// Los pop-ups de Doare (payboxId) son los mismos en todos los idiomas y cobran en reales brasileños.
import * as pt from "../doe";
import { CONTATO_EMAIL, CONTATO_MAILTO, DOARE } from "../links";

export const meta: typeof pt.meta = {
  title: "Dona | Programadores do Amanhã",
  description:
    "Un joven nacido en la mitad más pobre de Brasil tiene un 1,8% de probabilidad de llegar a la cima. Con tu donación, ese camino toma 3 años. Dona a Programadores do Amanhã.",
};

export const hero: typeof pt.hero = {
  title: [
    [{ text: "Patrocina la" }],
    [{ text: "movilidad social", mark: "bar" }],
  ],
  lead: [
    { text: "Un joven nacido en la mitad más pobre de Brasil tiene un " },
    { text: "1,8% de probabilidad", mark: "strong" },
    { text: " de llegar a la cima. Con tu donación, ese camino toma " },
    { text: "3 años", mark: "strong" },
    { text: "." },
  ],
  cta: { label: "Donar ahora", payboxId: DOARE.payboxId.geral },
  source: pt.hero.source,
};

export const destination: typeof pt.destination = {
  title: "A dónde va tu donación",
  lead: "Tu contribución financia directamente la formación completa de jóvenes de bajos ingresos:",
  items: [
    "Clases de programación, inteligencia artificial, inglés y soft skills",
    "Acompañamiento individual y sesiones de terapia durante toda la formación",
    "Computadora portátil, internet y ayuda económica para quien lo necesita",
    "Preparación para procesos de selección y conexión con empresas",
  ],
};

export const ways: typeof pt.ways = {
  title: "Formas de donar",
  options: [
    {
      title: "Donación recurrente",
      text: "Apoyas todos los meses y garantizas la continuidad de las cohortes.",
    },
    {
      title: "Donación única",
      text: "Una contribución puntual, por el monto que tenga sentido para ti.",
    },
  ],
  amountsTitle: "Elige un monto",
  amounts: [
    {
      value: "R$ 30",
      text: "Ayuda a financiar el apoyo terapéutico.",
      action: { label: "Donar R$ 30", payboxId: DOARE.payboxId.cota30 },
    },
    {
      value: "R$ 100",
      text: "Ayuda a financiar computadora portátil e internet.",
      action: { label: "Donar R$ 100", payboxId: DOARE.payboxId.cota100 },
    },
    {
      value: "R$ 500",
      text: "Contribuye a la formación completa de un joven.",
      action: { label: "Donar R$ 500", payboxId: DOARE.payboxId.cota500 },
    },
    {
      value: "Otro monto",
      text: "El monto que tenga sentido para ti.",
      action: { label: "Quiero donar", payboxId: DOARE.payboxId.outroValor },
    },
  ],
  note: "Las donaciones son procesadas de forma segura por Doare.",
  legal: [
    { label: "Términos de uso", href: DOARE.termos },
    { label: "Política de privacidad", href: DOARE.privacidade },
  ],
};

export const result: typeof pt.result = {
  title: "El resultado",
  stats: [
    { value: "R$ 12M+", text: "en ingresos generados por la red de alumni." },
    {
      value: "7 alumni",
      text: "ya en el 5% más rico de Brasil, con una edad promedio de 21 años.",
    },
  ],
  note: "Datos actualizados en octubre de 2026.",
  quote:
    "Esta pasantía no fue solo un primer empleo. Fue un cambio de realidad.",
  name: pt.result.name,
  details: "Cohorte 2 · Belém, PA",
  cta: { label: "Donar ahora", payboxId: DOARE.payboxId.geral },
};

export const international: typeof pt.international = {
  text: "Las donaciones por este formulario se cobran en reales brasileños (R$). Para donar desde fuera de Brasil o en otra moneda, escríbenos a",
  contact: { label: CONTATO_EMAIL, href: CONTATO_MAILTO },
};
