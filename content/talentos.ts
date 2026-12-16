// Dados da vitrine de talentos de /contrate. Nome, cidade, links e tecnologias não são traduzidos;
// a frase (bio) em português fica aqui e as traduções ficam em content/*/contrate.ts (talents.bios).
//
// Fonte (dez/2026): formulário "Vitrine de talentos da PdA", com autorização para publicar nome, foto,
// cidade, estado, área, tecnologias, frase, LinkedIn e GitHub. E-mail e disponibilidade para mudar de
// cidade não foram autorizados para publicação: nunca entram neste arquivo (o repositório é público).
// As frases são publicadas como cada jovem escreveu.
//
// Os 7 últimos ainda não responderam ao formulário: vêm da planilha "Contrate um Talento - LinkedIn e
// GitHub" (autorização só de nome, foto e links) e usam o avatar do GitHub como foto. Ficam no fim da
// lista e fora dos filtros até responderem (decisão do time, dez/2026).
//
// Para incluir alguém: foto quadrada em public/assets/talentos/<id>.jpg e um item novo aqui.

export const TALENT_AREAS = ["front-end", "back-end", "full-stack", "dados-ia"] as const;
export type TalentArea = (typeof TALENT_AREAS)[number];

export type Talent = {
  /** Identificador e nome do arquivo da foto (public/assets/talentos/<id>.jpg). */
  id: string;
  name: string;
  linkedin: string;
  github?: string;
  /** Respondeu ao formulário: tem área, cidade, tecnologias e frase. */
  area?: TalentArea;
  city?: string;
  state?: string;
  /** Até 5, na ordem em que a pessoa marcou. Nomes em português; traduções em talents.techLabels. */
  techs?: string[];
  /** Frase em português, como a pessoa escreveu. */
  bio?: string;
  /** Ano da turma na PdA. */
  turma?: string;
  /** "buscando": busca vaga agora; "aberto": já trabalha, mas topa ouvir propostas. Ainda não exibido. */
  status?: "buscando" | "aberto";
};

const photo = (id: string) => `/assets/talentos/${id}.jpg`;
export const talentPhoto = photo;

export const TALENTS: Talent[] = [
  {
    id: "alexsander-gomes-de-oliveira",
    name: "Alexsander Gomes de Oliveira",
    linkedin: "https://www.linkedin.com/in/-alexsander-gomes-de-oliveira/",
    github: "https://github.com/AlexsanderdeOliveira",
    area: "full-stack",
    city: "Rio de Janeiro",
    state: "RJ",
    techs: ["JavaScript", "Java", "SQL", "Excel", "Git"],
    bio: "Gosto de raciocínio lógico, de pensar e achar a solução para problemas do mundo real. Busco minha primeira vaga como dev Back-end",
    turma: "2026",
    status: "aberto",
  },
  {
    id: "ana-clara-silva-xavier",
    name: "Ana Clara Silva Xavier",
    linkedin: "https://www.linkedin.com/in/ana-clara-silva-xavier/",
    github: "https://github.com/Aninha-Silva",
    area: "dados-ia",
    city: "Belo Horizonte",
    state: "MG",
    techs: ["HTML e CSS", "JavaScript", "SQL", "Git"],
    bio: "Busco aprimorar minhas competências, adquirir novos conhecimentos e contribuir de forma colaborativa para os resultados da organização.",
    turma: "2022",
    status: "buscando",
  },
  {
    id: "cleison-pinto-mendes",
    name: "Cleison Pinto Mendes",
    linkedin: "https://www.linkedin.com/in/cleison-mendes/",
    github: "https://github.com/CleisonMendes",
    area: "full-stack",
    city: "Cajamar",
    state: "SP",
    techs: ["HTML e CSS", "JavaScript", "React", "Node.js", "Python"],
    bio: "Sou estudante de ADS e gosto de transformar desafios em soluções por meio da programação, automação e inteligência artificial.",
    turma: "2026",
    status: "buscando",
  },
  {
    id: "daniel-moreira-dos-santos",
    name: "Daniel Moreira dos Santos",
    linkedin: "https://www.linkedin.com/in/danieldev/",
    github: "https://github.com/danielmoreiradev",
    area: "front-end",
    city: "Santo Estêvão",
    state: "BA",
    techs: ["HTML e CSS", "JavaScript", "Node.js", "PHP", "Git"],
    bio: "Sou desenvolvedor web desde 2023, gosto de transformar ideias em soluções digitais funcionais e busco evoluir como desenvolvedor front-end.",
    turma: "2026",
    status: "buscando",
  },
  {
    id: "deivid-caldas",
    name: "Deivid Caldas",
    linkedin: "https://www.linkedin.com/in/deividcaldas/",
    github: "https://github.com/DeividLeal",
    area: "front-end",
    city: "Cachoeira Paulista",
    state: "SP",
    techs: ["HTML e CSS", "JavaScript", "React", "Node.js", "IA generativa"],
    bio: "Unindo base financeira, design e IA para criar interfaces web intuitivas. Busco minha primeira oportunidade para evoluir e gerar valor.",
    turma: "2024",
    status: "buscando",
  },
  {
    id: "gabriel-da-silva-santos",
    name: "Gabriel da Silva Santos",
    linkedin: "https://www.linkedin.com/in/devgabrielsilva/",
    github: "https://github.com/Eubiel178",
    area: "full-stack",
    city: "Coração de Maria",
    state: "BA",
    techs: ["TypeScript", "React", "Next.js", "Node.js", "IA generativa"],
    bio: "Gosto de entender problemas e criar soluções úteis. Valorizo a colaboração, a qualidade do código e a responsabilidade em cada entrega.",
    turma: "2023",
    status: "buscando",
  },
  {
    id: "irlan-norberto-santos-cordeiro",
    name: "Irlan Norberto Santos Cordeiro",
    linkedin: "https://www.linkedin.com/in/irlan-norberto-santos-cordeiro-7a8179215/",
    github: "https://github.com/irlancordeiro17-beep",
    area: "full-stack",
    city: "Serra",
    state: "ES",
    techs: ["HTML e CSS", "JavaScript", "SQL", "Git", "IA generativa"],
    bio: "Construo e destravo produtos reais unindo negócio, código full-stack, dados e automações. Aberto a oportunidades remotas ou híbridas.",
    turma: "2026",
    status: "buscando",
  },
  {
    id: "jorge-assuncao-neto",
    name: "Jorge Assunção Neto",
    linkedin: "https://www.linkedin.com/in/jorge-assuncao-netodev/",
    github: "https://github.com/jorgenet0h",
    area: "full-stack",
    city: "Entre Rios",
    state: "BA",
    techs: ["HTML e CSS", "Node.js", "Python", "SQL", "IA generativa"],
    bio: "Full stack curioso que aprende fazendo e gosta de unir código e IA para resolver problemas reais. Busco minha primeira oportunidade.",
    turma: "2025",
    status: "buscando",
  },
  {
    id: "laissa-vitoria-martins-dos-santos",
    name: "Laíssa Vitória Martins dos Santos",
    linkedin: "https://www.linkedin.com/in/laissavitoria/",
    github: "https://github.com/viicmartns",
    area: "full-stack",
    city: "Juazeiro do Norte",
    state: "CE",
    techs: ["HTML e CSS", "JavaScript", "Angular", "SQL", "Git"],
    bio: "Gosto de ouvir pessoas e transformar problemas reais em soluções simples com tecnologia. Busco minha primeira vaga como dev júnior.",
    turma: "2026",
    status: "buscando",
  },
  {
    id: "maju-batista",
    name: "Maju Batista",
    linkedin: "https://www.linkedin.com/in/maria-julia-batista/",
    github: "https://github.com/MariaJuliaBat",
    area: "full-stack",
    city: "Brasília",
    state: "DF",
    techs: ["React", "Node.js", "Python", "Testes automatizados", "IA generativa"],
    bio: "Gosto de incentivar mulheres nas áreas de ciências exatas, buscando por uma sociedade mais justa.",
    turma: "2024",
    status: "buscando",
  },
  {
    id: "marlon-neves-da-mota",
    name: "Marlon Neves da Mota",
    linkedin: "https://www.linkedin.com/in/marlon-neves6/",
    github: "https://github.com/Marllonlp",
    area: "full-stack",
    city: "Goiânia",
    state: "GO",
    techs: ["HTML e CSS", "JavaScript", "Python", "Java", "Git"],
    bio: "Gosto de transformar tarefas repetitivas em soluções automatizadas que simplificam processos e facilitam o dia a dia das pessoas.",
    turma: "2026",
    status: "buscando",
  },
  {
    id: "matheus-belchior-dutra-carvalho",
    name: "Matheus Belchior Dutra Carvalho",
    linkedin: "https://www.linkedin.com/in/matheus-belchior-23989a231/",
    github: "https://github.com/mbc-dutra",
    area: "back-end",
    city: "Contagem",
    state: "MG",
    techs: ["HTML e CSS", "JavaScript", "Python", "Java", "Excel"],
    bio: "Gosto de inovar e aumentar a produtividade através de automações inteligentes. Busco primeira vaga como dev back-end.",
    turma: "2025",
    status: "buscando",
  },
  {
    id: "matheus-da-silva-gregoriano-do-nascimento",
    name: "Matheus da Silva Gregoriano do Nascimento",
    linkedin: "https://www.linkedin.com/in/matheus-da-silva-gregoriano-do-nascimento-910175377/",
    github: "https://github.com/matheusgreg",
    area: "dados-ia",
    city: "Rio de Janeiro",
    state: "RJ",
    techs: ["JavaScript", "React", "Node.js", "Python", "SQL"],
    bio: "Para mim, dados é a única linguagem universal. Vemos dados a todo instante até mesmo sem perceber. Por isso optei por Dados e IA para vaga.",
    turma: "2026",
    status: "buscando",
  },
  {
    id: "patrick-ryan-de-oliveira",
    name: "Patrick Ryan de Oliveira",
    linkedin: "https://www.linkedin.com/in/patrick-ryan-6b8b8123b/",
    github: "https://github.com/PatrickRyam2",
    area: "front-end",
    city: "São Paulo",
    state: "SP",
    techs: ["HTML e CSS", "JavaScript", "Python", "SQL", "Power BI"],
    bio: "Sou estudante de Engenharia de Software e gosto de transformar ideias em soluções digitais. Busco crescer como desenvolvedor Front-End.",
    turma: "2026",
    status: "buscando",
  },
  {
    id: "paulo-jonathan-ribeiro-luz",
    name: "Paulo Jonathan Ribeiro Luz",
    linkedin: "https://www.linkedin.com/in/paulo-luz-899303434/",
    area: "dados-ia",
    city: "Fortaleza",
    state: "CE",
    techs: ["JavaScript", "Node.js", "Python", "Excel", "IA generativa"],
    bio: "Sou movido pela curiosidade, gosto de solucionar problemas e quero usar a tecnologia para facilitar a vida das pessoas.",
    turma: "2026",
    status: "buscando",
  },
  {
    id: "pedro-aruana-silva-mascarenhas",
    name: "Pedro Aruanã Silva Mascarenhas",
    linkedin: "https://www.linkedin.com/in/pedro-aruana/",
    github: "https://github.com/Pedroaruana",
    area: "dados-ia",
    city: "Salvador",
    state: "BA",
    techs: ["JavaScript", "TypeScript", "React", "Node.js", "IA generativa"],
    bio: "Dev júnior com React e TypeScript. Gosto de transformar problemas reais em interfaces simples e rápidas. Busco minha primeira vaga.",
    turma: "2026",
    status: "buscando",
  },
  {
    id: "pedro-henrique-amorim-araujo-de-santana",
    name: "Pedro Henrique Amorim Araujo de Santana",
    linkedin: "https://www.linkedin.com/in/pedr0am0rim/",
    github: "https://github.com/devpedroamorim",
    area: "full-stack",
    city: "Feira de Santana",
    state: "BA",
    techs: ["JavaScript", "TypeScript", "React", "Vue", "Node.js"],
    bio: "Suporte me ensinou que todo bug tem um humano por trás. Por isso programo pensando em quem usa, não só em quem lê o código.",
    turma: "2026",
    status: "buscando",
  },
  {
    id: "sky-da-cunha-moura",
    name: "Sky da Cunha Moura",
    linkedin: "https://www.linkedin.com/in/sky-moura-72ab37252/",
    github: "https://github.com/SkyMoura",
    area: "full-stack",
    city: "Jaboatão dos Guararapes",
    state: "PE",
    techs: ["JavaScript", "Power BI", "Excel", "AWS", "IA generativa"],
    bio: "Gosto de gerar impacto real onde eu passo, estou em busca da minha primeira vaga como desenvolvedora.",
    turma: "2026",
    status: "buscando",
  },
  {
    id: "stella-goncalves-mendonca",
    name: "Stella Gonçalves Mendonça",
    linkedin: "https://www.linkedin.com/in/stella-goncalves-mendonca/",
    github: "https://github.com/stellag2003",
    area: "front-end",
    city: "São Carlos",
    state: "SP",
    techs: ["TypeScript", "React", "SQL", "Git", "IA generativa"],
    bio: "Gosto de resolver problemas, aprender novas tecnologias e desenvolver soluções que façam a diferença e facilitem a vida das pessoas.",
    turma: "2025",
    status: "buscando",
  },
  {
    // Escreveu a área como "Infraestrutura, suporte técnico, dados e IA"; o time escolheu Dados e IA.
    id: "victoria-ingrid-oliveira",
    name: "Victoria Ingrid Oliveira",
    linkedin: "https://www.linkedin.com/in/victoriaingrid-tech/",
    github: "https://github.com/IamVictoriaDev",
    area: "dados-ia",
    city: "São Paulo",
    state: "SP",
    techs: ["HTML e CSS", "JavaScript", "TypeScript", "Excel", "IA generativa"],
    bio: "Gosto de explorar como a tecnologia resolve problemas reais. Minha trajetória me mostrou que criar soluções vai além de programar.",
    turma: "2026",
    status: "buscando",
  },

  // Ainda não responderam ao formulário (só nome, foto do GitHub e links).
  {
    id: "eduarda-silva-santos",
    name: "Eduarda Silva Santos",
    linkedin: "https://www.linkedin.com/in/itseduarda/",
    github: "https://github.com/etuarda",
  },
  {
    id: "fabyola-da-silva-campos",
    name: "Fabyola da Silva Campos",
    linkedin: "https://www.linkedin.com/in/fabyola-campos/",
    github: "https://github.com/fabyolafc",
  },
  {
    id: "grazielle-nascimento-ferreira",
    name: "Grazielle Nascimento Ferreira",
    linkedin: "https://www.linkedin.com/in/grazielle-nascimento-software-developer/",
    github: "https://github.com/GrazielleNascimento",
  },
  {
    id: "luiza-pureza-dos-santos",
    name: "Luiza Pureza dos Santos",
    linkedin: "https://www.linkedin.com/in/luiza-pureza/",
    github: "https://github.com/luizapureza",
  },
  {
    id: "marta-rebeca-de-carvalho-nerys",
    name: "Marta Rebeca de Carvalho Nerys",
    linkedin: "https://www.linkedin.com/in/martarebecanerys/",
    github: "https://github.com/MartaRebeca1503",
  },
  {
    id: "odilon-de-campos",
    name: "Odilon de Campos",
    linkedin: "https://www.linkedin.com/in/odilon-dev/",
    github: "https://github.com/odilonskt",
  },
  {
    id: "sebastiao-cosme-agostinho",
    name: "Sebastião Cosme Agostinho",
    linkedin: "https://www.linkedin.com/in/sebastião-cosme/",
    github: "https://github.com/scosme20",
  },
];
