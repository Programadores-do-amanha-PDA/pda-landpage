// Conteúdo da página /contrate ("Contrate um talento"). Fonte: docs/redesign/textos-site.md, seção "Para empresas (/empresas)".
// Decisão do time (nov/2026): a página fala só de contratar talentos ("Contrate um talento").
// O apoio de empresas (patrocínio) vai para uma página própria no futuro.
import type { LinkItem, RichLine } from "./types";
import { FORMS } from "./links";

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

/** Talento da vitrine. Nome e links não são traduzidos. */
export type Talent = {
  name: string;
  linkedin: string;
  /** Sem GitHub na Base Alumni: o card mostra só o LinkedIn. */
  github?: string;
  /**
   * Foto em public/assets/talentos (ex.: "/assets/talentos/eduarda-silva-santos.jpg").
   * Sem foto, o card mostra o placeholder [FOTO NOME].
   */
  photo?: string;
};

// Vitrine de talentos (dez/2026). Fonte: planilha "Contrate um Talento - LinkedIn e GitHub".
// Os 12 autorizaram aparecer no site (dez/2026). Fotos provisórias: avatares do GitHub, até o time
// enviar as definitivas. Eduardo (avatar padrão) e Rhuan (foto de máscara) ficam com o placeholder.
// Ordem alfabética pelo nome.
export const talents = {
  title: "Conheça nossos talentos",
  lead: "Jovens que formamos e que estão prontos para a próxima vaga. Veja o LinkedIn e o GitHub de cada um.",
  linkedinLabel: (name: string) => `LinkedIn de ${name} (abre em nova aba)`,
  githubLabel: (name: string) => `GitHub de ${name} (abre em nova aba)`,
  people: [
    {
      name: "Eduarda Silva Santos",
      linkedin: "https://www.linkedin.com/in/itseduarda/",
      github: "https://github.com/etuarda",
      photo: "/assets/talentos/eduarda-silva-santos.jpg",
    },
    {
      name: "Eduardo Lopes dos Santos",
      linkedin: "https://www.linkedin.com/in/eduardo-lopesdev/",
      github: "https://github.com/eduardolopesPDA",
    },
    {
      name: "Fabyola da Silva Campos",
      linkedin: "https://www.linkedin.com/in/fabyola-campos/",
      github: "https://github.com/fabyolafc",
      photo: "/assets/talentos/fabyola-da-silva-campos.jpg",
    },
    {
      name: "Grazielle Nascimento Ferreira",
      linkedin: "https://www.linkedin.com/in/grazielle-nascimento-software-developer/",
      github: "https://github.com/GrazielleNascimento",
      photo: "/assets/talentos/grazielle-nascimento-ferreira.jpg",
    },
    {
      name: "Jorge Assunção Neto",
      linkedin: "https://www.linkedin.com/in/jorge-assunção-neto-575252366/",
      github: "https://github.com/jorgenet0h",
      photo: "/assets/talentos/jorge-assuncao-neto.jpg",
    },
    {
      name: "Luiza Pureza dos Santos",
      linkedin: "https://www.linkedin.com/in/luiza-pureza/",
      github: "https://github.com/luizapureza",
      photo: "/assets/talentos/luiza-pureza-dos-santos.jpg",
    },
    {
      name: "Maria Júlia Batista da Costa",
      linkedin: "https://www.linkedin.com/in/maria-júlia-batista/",
    },
    {
      name: "Marta Rebeca de Carvalho Nerys",
      linkedin: "https://www.linkedin.com/in/martarebecanerys/",
      github: "https://github.com/MartaRebeca1503",
      photo: "/assets/talentos/marta-rebeca-de-carvalho-nerys.jpg",
    },
    {
      name: "Odilon de Campos",
      linkedin: "https://www.linkedin.com/in/odilon-dev/",
      github: "https://github.com/odilonskt",
      photo: "/assets/talentos/odilon-de-campos.jpg",
    },
    {
      name: "Rhuan Pablo Monteiro da Silva",
      linkedin: "https://www.linkedin.com/in/rhuan-p/",
      github: "https://github.com/Rhuan-P",
    },
    {
      name: "Sebastião Cosme Agostinho",
      linkedin: "https://www.linkedin.com/in/sebastião-cosme/",
      github: "https://github.com/scosme20",
      photo: "/assets/talentos/sebastiao-cosme-agostinho.jpg",
    },
    {
      name: "Stella Gonçalves Mendonça",
      linkedin: "https://www.linkedin.com/in/stella-goncalves-mendonca/",
      github: "https://github.com/stellag2003",
      photo: "/assets/talentos/stella-goncalves-mendonca.jpg",
    },
  ] as Talent[],
};
