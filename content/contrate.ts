// Conteúdo da página /contrate ("Contrate um talento"). Fonte: docs/redesign/textos-site.md, seção "Para empresas (/empresas)".
// Decisão do time (nov/2026): a página fala só de contratar talentos ("Contrate um talento").
// O apoio de empresas (patrocínio) vai para uma página própria no futuro.
import type { LinkItem, RichLine } from "./types";
import { FORMS } from "./links";
import type { TalentArea } from "./talentos";

export const meta = {
  title: "Contrate um talento | Programadores do Amanhã",
  description:
    "Mais de 100 empresas já contrataram os jovens que formamos em programação, inteligência artificial e inglês. Contrate um talento para o seu time.",
};

export const hero = {
  /** Cada item é uma linha do título. */
  title: [
    [{ text: "Contrate um talento." }],
    [{ text: "Mude uma" }, { text: "vida.", mark: "bar" }],
  ] as RichLine[],
  lead: "Mais de 100 empresas já contrataram os jovens que formamos em programação, inteligência artificial e inglês.",
  cta: { label: "Quero contratar", href: FORMS.empresas } as LinkItem,
};

export const hire = {
  title: "Talentos prontos para o seu time",
  // Texto revisado (nov/2026): primeira pessoa e cards com título.
  lead: "Você abre a vaga de estágio, trainee ou analista júnior. Nós indicamos jovens que já passaram pela nossa validação técnica e comportamental. Seu time recebe talentos alinhados à vaga e gasta menos tempo com seleção.",
  skills: [
    {
      title: "Programação e IA",
      text: "Do código a agentes de inteligência artificial integrados a sistemas reais.",
    },
    {
      title: "Inglês",
      text: "Inglês para o dia a dia do mercado de tecnologia.",
    },
    {
      title: "High Agency",
      text: "Autonomia, iniciativa e responsabilidade pelo próprio trabalho.",
    },
    {
      title: "Trabalho em squad",
      text: "Experiência com metodologias ágeis em projetos reais.",
    },
  ],
  logosTitle: "Empresas que já contrataram",
  // Lista aprovada pelo time (nov/2026). Logos da Wikimedia Commons, exceto Onfly (arquivo do site)
  // e Mercado Livre (arquivo enviado pelo time).
  logos: [
    { name: "BTG Pactual", src: "/assets/contrataram/btg-pactual.svg", width: 398, height: 158 },
    { name: "Oracle", src: "/assets/contrataram/oracle.svg", width: 231, height: 30 },
    { name: "Inter", src: "/assets/contrataram/inter.svg", width: 500, height: 127 },
    { name: "XP Investimentos", src: "/assets/contrataram/xp-investimentos.png", width: 599, height: 131 },
    { name: "Localiza", src: "/assets/contrataram/localiza.svg", width: 120, height: 24 },
    { name: "Onfly", src: "/assets/partners/onfly.png", width: 11812, height: 4725 },
    { name: "Hotmart", src: "/assets/contrataram/hotmart.svg", width: 5280, height: 2048 },
    { name: "Itaú", src: "/assets/contrataram/itau.svg", width: 500, height: 500 },
    { name: "BV", src: "/assets/contrataram/bv.svg", width: 92, height: 64 },
    { name: "Mercado Livre", src: "/assets/contrataram/mercado-livre.png", width: 948, height: 796 },
  ] as { name: string; src: string; width: number; height: number }[],
  cta: { label: "Abrir uma vaga", href: FORMS.empresas } as LinkItem,
};

// Vitrine de talentos (dez/2026). Os dados de cada jovem estão em content/talentos.ts.
// Textos com {chave} são preenchidos pelo componente (components/contrate/TalentsBrowser.tsx).
export const talents = {
  title: "Conheça nossos talentos",
  lead: "Jovens que formamos e que estão prontos para a próxima vaga. Busque por nome ou tecnologia e filtre por área e estado.",
  searchLabel: "Buscar por nome ou tecnologia",
  searchPlaceholder: "Ex.: React, Python, Ana",
  areaLabel: "Área",
  allAreas: "Todas",
  stateLabel: "Estado",
  allStates: "Todos os estados",
  clear: "Limpar filtros",
  showMore: "Ver mais talentos",
  /** {shown} e {total}. */
  count: "Mostrando {shown} de {total} talentos",
  countOne: "1 talento encontrado",
  noResults: "Nenhum talento encontrado com esses filtros.",
  /** Filtro de quem topa mudar de cidade (inclui "a combinar"). */
  relocationFilter: "Topa mudar de cidade",
  /** Selo no card, conforme content/talentos.ts (relocation). */
  relocation: {
    sim: "Topa mudar de cidade",
    "a-combinar": "Topa mudar de cidade, a combinar",
  } as Record<"sim" | "a-combinar", string>,
  /** {year}. */
  turma: "Turma {year}",
  /** {name}. */
  linkedinLabel: "LinkedIn de {name} (abre em nova aba)",
  /** {name}. */
  githubLabel: "GitHub de {name} (abre em nova aba)",
  areas: {
    "front-end": "Front-end",
    "back-end": "Back-end",
    "full-stack": "Full stack",
    "dados-ia": "Dados e IA",
  } as Record<TalentArea, string>,
  /** Nome exibido das tecnologias escritas em português (as demais não mudam). */
  techLabels: {} as Record<string, string>,
  /** Frase de cada jovem por id. Em português vem de content/talentos.ts. */
  bios: {} as Record<string, string>,
};
