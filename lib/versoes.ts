/**
 * Textos das três versões visuais (Armadura, Prancheta e Torre).
 * Links e destaques técnicos vêm de lib/content.ts, para existir uma fonte só.
 */
import { links as base, projects } from "./content";

export const links = { ...base, resume: "/curriculo-victor-ramos.pdf" };

export const perfil = {
  nome: "Victor Ramos",
  papel: "Desenvolvedor backend em formação",
  intro: "Estudante de Ciência da Computação na UFFS. Construo APIs e sistemas com Node.js e Python.",
  objetivo: "Procuro estágio ou vaga de backend júnior.",
};

const textos = {
  apollo: {
    titulo: "Suporte à decisão clínica com IA",
    resumo: "Chat clínico com RAG e respostas em streaming. API assíncrona em FastAPI, autenticação JWT e limite de requisições.",
    stack: "Python, FastAPI, PostgreSQL, Redis, ChromaDB, Docker",
    tela: "/screenshots/apollo.webp",
  },
  inspection: {
    titulo: "Inspeção industrial por visão computacional",
    resumo: "Lê código de barras, analisa a imagem e confere o peso para aprovar ou rejeitar o produto, em tempo real.",
    stack: "Python, FastAPI, OpenCV, WebSocket, PostgreSQL",
    tela: "/screenshots/inspection.webp",
  },
  "api-task": {
    titulo: "API REST de tarefas",
    resumo: "CRUD completo com validação, log de requisições, tratamento global de erros e rota de saúde.",
    stack: "Node.js, Express, MongoDB",
    tela: undefined,
  },
  "api-users": {
    titulo: "API REST de usuários",
    resumo: "Senhas com hash bcrypt, detecção de e-mail duplicado e telas renderizadas no servidor.",
    stack: "Node.js, Express, MongoDB, EJS",
    tela: undefined,
  },
} as const;

export type ProjetoId = keyof typeof textos;
export type Projeto = {
  id: ProjetoId;
  nome: string;
  titulo: string;
  resumo: string;
  stack: string;
  tela?: string;
  destaques: string[];
  repo: string;
  demo?: string;
};

export const projetos: Projeto[] = (Object.keys(textos) as ProjetoId[]).map((id) => {
  const p = projects.find((x) => x.id === id);
  if (!p) throw new Error(`Projeto "${id}" não existe em lib/content.ts`);
  return { id, nome: p.name, ...textos[id], destaques: p.highlights, repo: p.repo, demo: p.demo };
});

export const stack = [
  { nome: "Backend", itens: "Node.js, Express, Python, FastAPI, Django" },
  { nome: "Linguagens", itens: "JavaScript, TypeScript, Python" },
  { nome: "Bancos de dados", itens: "PostgreSQL, MongoDB, Redis" },
  { nome: "Ferramentas", itens: "Git, GitHub, Docker, Linux" },
];

export const trajetoria = [
  { quando: "2026 até hoje", oque: "Ciência da Computação na UFFS" },
  { quando: "Agosto de 2026", oque: "Apollo AI e Inspection AI publicados" },
  { quando: "Maio de 2026", oque: "APIs REST em Node.js" },
];

/** Cursos listados no currículo do Victor. */
export const cursos = "CS50 Web (Harvard), Python (Curso em Vídeo) e Responsive Web Design (freeCodeCamp)";

export const aviso = "Conceito visual inspirado em ficção científica, sem afiliação com a Marvel.";
