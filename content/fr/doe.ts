// Version française de content/doe.ts. Même structure ; le fichier en portugais fait foi.
// Les pop-ups de la Doare (payboxId) sont les mêmes dans toutes les langues et débitent en réals brésiliens.
// Typographie :   = espace insécable,   = espace fine insécable.
import * as pt from "../doe";
import { CONTATO_EMAIL, CONTATO_MAILTO, DOARE } from "../links";

export const meta: typeof pt.meta = {
  title: "Faire un don | Programadores do Amanhã",
  description:
    "Un jeune né dans la moitié la plus pauvre du Brésil a 1,8 % de chances d’atteindre le sommet. Grâce à votre don, ce chemin prend 3 ans. Faites un don à Programadores do Amanhã.",
};

export const hero: typeof pt.hero = {
  title: [
    [{ text: "Soutenez la" }],
    [{ text: "mobilité sociale", mark: "bar" }],
  ],
  lead: [
    { text: "Un jeune né dans la moitié la plus pauvre du Brésil a " },
    { text: "1,8 % de chances", mark: "strong" },
    { text: " d’atteindre le sommet. Grâce à votre don, ce chemin prend " },
    { text: "3 ans", mark: "strong" },
    { text: "." },
  ],
  cta: { label: "Faire un don", payboxId: DOARE.payboxId.geral },
  source: { ...pt.hero.source, stat: "1,8 %" },
};

export const destination: typeof pt.destination = {
  title: "À quoi sert votre don",
  lead: "Votre contribution finance directement la formation complète de jeunes issus de milieux modestes :",
  items: [
    "Cours de programmation, d’intelligence artificielle, d’anglais et de soft skills",
    "Suivi individuel et séances de thérapie pendant toute la formation",
    "Ordinateur portable, accès à internet et aide financière pour celles et ceux qui en ont besoin",
    "Préparation aux processus de recrutement et mise en relation avec des entreprises",
  ],
};

export const ways: typeof pt.ways = {
  title: "Comment donner",
  options: [
    {
      title: "Don mensuel",
      text: "Vous donnez chaque mois et assurez la continuité de nos promotions.",
    },
    {
      title: "Don ponctuel",
      text: "Une contribution unique, du montant qui vous convient.",
    },
  ],
  amountsTitle: "Choisissez un montant",
  amounts: [
    {
      value: "R$ 30",
      text: "Aide à financer le soutien thérapeutique.",
      action: { label: "Donner R$ 30", payboxId: DOARE.payboxId.cota30 },
    },
    {
      value: "R$ 100",
      text: "Aide à financer un ordinateur portable et l’accès à internet.",
      action: { label: "Donner R$ 100", payboxId: DOARE.payboxId.cota100 },
    },
    {
      value: "R$ 500",
      text: "Contribue à la formation complète d’un jeune.",
      action: { label: "Donner R$ 500", payboxId: DOARE.payboxId.cota500 },
    },
    {
      value: "Autre montant",
      text: "Le montant qui vous convient.",
      action: { label: "Je veux donner", payboxId: DOARE.payboxId.outroValor },
    },
  ],
  note: "Les dons sont traités en toute sécurité par Doare.",
  legal: [
    { label: "Conditions d’utilisation", href: DOARE.termos },
    { label: "Politique de confidentialité", href: DOARE.privacidade },
  ],
};

export const result: typeof pt.result = {
  title: "Le résultat",
  stats: [
    { value: "R$ 12M+", text: "de revenus générés par le réseau d’alumni." },
    {
      value: "7 alumni",
      text: "font déjà partie des 5 % les plus riches du Brésil, avec une moyenne d’âge de 21 ans.",
    },
  ],
  note: "Données mises à jour en octobre 2026.",
  quote:
    "Ce stage n’a pas été seulement un premier emploi. Ça a été un changement de réalité.",
  name: pt.result.name,
  details: "Promotion 2 · Belém, PA",
  cta: { label: "Faire un don", payboxId: DOARE.payboxId.geral },
};

export const international: typeof pt.international = {
  text: "Les dons effectués via ce formulaire sont débités en réals brésiliens (R$). Pour faire un don depuis l’étranger ou dans une autre devise, écrivez-nous à",
  contact: { label: CONTATO_EMAIL, href: CONTATO_MAILTO },
};
