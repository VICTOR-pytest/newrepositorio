/**
 * Todo o conteúdo do portfólio fica aqui.
 * Regra: só informação verificada. O que ainda depende do Victor está marcado como PENDENTE.
 */

export const profile = {
  name: "VICTOR RAMOS",
  role: "BACKEND DEVELOPER IN PROGRESS",
  tagline: "Computer Science Student | Backend Development | Software Engineering",
  pitch: "Construindo soluções inteligentes através de código, tecnologia e engenharia de software.",
};

export const links = {
  github: "https://github.com/VICTOR-pytest",
  linkedin: "https://www.linkedin.com/in/htvictor-ramos-backend",
  /** Canal de e-mail exibido no Contato. */
  email: "victorramosbk69@gmail.com",
  /** PENDENTE: coloque o PDF em public/ e informe o caminho (ex.: "/curriculo-victor-ramos.pdf"). */
  resume: "",
};

export const jarvisStatus = [
  "SYSTEM ONLINE",
  "DEVELOPER PROFILE",
  "SOFTWARE ENGINEERING",
  "BACKEND SYSTEMS",
  "AVAILABLE FOR OPPORTUNITIES",
] as const;

export const personnel = [
  { label: "EDUCATION", value: "Estudante de Ciência da Computação na Universidade Federal da Fronteira Sul (UFFS)." },
  { label: "PRIMARY FOCUS", value: "Interesse em desenvolvimento backend." },
  { label: "OPERATIONS", value: "Desenvolvimento de APIs e sistemas." },
  { label: "TOOLCHAIN", value: "Experiência com JavaScript, TypeScript, Node.js e Python." },
  { label: "RESEARCH VECTORS", value: "Interesse em arquitetura de software e inteligência artificial." },
] as const;

export type ArsenalGroup = { id: string; title: string; code: string; items: string[] };

export const arsenal: ArsenalGroup[] = [
  { id: "backend", title: "Backend", code: "MK-01", items: ["Node.js", "Express", "Python", "FastAPI", "Django"] },
  { id: "languages", title: "Languages", code: "MK-02", items: ["JavaScript", "TypeScript", "Python"] },
  { id: "database", title: "Database", code: "MK-03", items: ["PostgreSQL", "MongoDB"] },
  { id: "tools", title: "Tools", code: "MK-04", items: ["Git", "GitHub", "Docker", "Linux"] },
];

export type Project = {
  id: string;
  code: string;
  name: string;
  classification: string;
  summary: string;
  /** Pontos confirmados no código do repositório. */
  highlights: string[];
  stack: string[];
  repo: string;
  demo?: string;
  image?: { src: string; alt: string };
  visual: "neural" | "vision" | "tasks" | "users" | "core";
};

/**
 * Verificado nos repositórios em 2026-12-19.
 * Os links de demo vêm do portfólio anterior e não puderam ser abertos durante a verificação.
 */
export const projects: Project[] = [
  {
    id: "apollo",
    code: "SI-001",
    name: "Apollo AI",
    classification: "AI // CLINICAL INTELLIGENCE",
    summary:
      "Plataforma full-stack de suporte à decisão clínica com IA: chat clínico com RAG, memória contextual e análise de exames. Ferramenta de apoio, não substitui o julgamento médico.",
    highlights: [
      "API assíncrona em FastAPI com SQLAlchemy, asyncpg e migrations Alembic",
      "Autenticação JWT, rate limiting e guardrails de entrada e saída",
      "RAG com ChromaDB e respostas em streaming via SSE",
      "Memória com Redis e PostgreSQL; ambiente em Docker Compose",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "Redis", "ChromaDB", "Next.js", "TypeScript", "Docker"],
    repo: "https://github.com/VICTOR-pytest/Apollo-AI",
    demo: "https://apollo-ai-three.vercel.app/",
    image: { src: "/screenshots/apollo.png", alt: "Tela do Apollo AI" },
    visual: "neural",
  },
  {
    id: "inspection",
    code: "SI-002",
    name: "Inspection AI",
    classification: "COMPUTER VISION // INDUSTRIAL",
    summary:
      "Sistema de inspeção industrial que combina leitura de código de barras, visão computacional e verificação de peso para aprovar ou rejeitar produtos na linha de produção.",
    highlights: [
      "Backend FastAPI com SQLAlchemy, Alembic e PostgreSQL",
      "Eventos em tempo real via WebSocket para o painel do operador",
      "Processamento de imagem com OpenCV e leitura de códigos com pyzbar",
      "Autenticação JWT e observabilidade com Prometheus e Grafana",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "OpenCV", "WebSocket", "React", "TypeScript", "Docker"],
    repo: "https://github.com/VICTOR-pytest/Inspection-AI",
    demo: "https://inspection-ai-liart.vercel.app/",
    image: { src: "/screenshots/inspection.png", alt: "Painel do Inspection AI" },
    visual: "vision",
  },
  {
    id: "api-task",
    code: "SI-003",
    name: "API Task",
    classification: "REST API // TASK MANAGEMENT",
    summary: "API REST para gerenciamento de tarefas desenvolvida com Node.js, Express e MongoDB.",
    highlights: [
      "CRUD completo em /task com validação de campos obrigatórios",
      "Persistência com Mongoose e tratamento de ID inválido e não encontrado",
      "Middleware de log de requisições e handler global de erros",
      "Rota de health check e CORS habilitado",
    ],
    stack: ["Node.js", "Express", "MongoDB", "Mongoose", "JavaScript"],
    repo: "https://github.com/VICTOR-pytest/API-Task",
    visual: "tasks",
  },
  {
    id: "api-users",
    code: "SI-004",
    name: "API Users",
    classification: "REST API // USER MANAGEMENT",
    summary:
      "Sistema de gerenciamento de usuários com API REST e interface web renderizada no servidor, usando Node.js, Express, MongoDB e EJS.",
    highlights: [
      "API REST em /api/users e telas EJS para listar, criar e editar",
      "Hash bcrypt no cadastro pela interface web e detecção de e-mail duplicado",
      "Middleware centralizado de tratamento de erros",
      "Seeders e script de limpeza para o ambiente de desenvolvimento",
    ],
    stack: ["Node.js", "Express", "MongoDB", "EJS", "bcrypt"],
    repo: "https://github.com/VICTOR-pytest/apiusers",
    demo: "https://apiusers-k1fd.onrender.com/",
    visual: "users",
  },
  {
    id: "portfolio",
    code: "SI-005",
    name: "Portfolio",
    classification: "FRONTEND // THIS SYSTEM",
    summary:
      "Este portfólio: uma interface inspirada em HUDs futuristas, construída com foco em desempenho, acessibilidade e movimento reduzido quando o sistema pede.",
    highlights: [
      "Next.js com App Router e TypeScript",
      "Tailwind CSS e animações com Motion",
      "Gráficos HUD e reator desenhados em SVG próprio",
      "Respeita prefers-reduced-motion",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
    repo: "https://github.com/VICTOR-pytest/newrepositorio",
    visual: "core",
  },
];

export type MissionEntry = {
  code: string;
  period: string;
  title: string;
  org: string;
  description: string;
  status: "ACTIVE" | "COMPLETE" | "LOGGED";
};

/**
 * PENDENTE: experiências de trabalho, se houver. Início na UFFS informado pelo Victor: 2026.
 * Datas dos projetos = primeiro commit público.
 */
export const missionLog: MissionEntry[] = [
  {
    code: "LOG-01",
    period: "2026 – atual",
    title: "Bacharelado em Ciência da Computação",
    org: "Universidade Federal da Fronteira Sul (UFFS)",
    description: "Formação em fundamentos de computação, algoritmos e engenharia de software.",
    status: "ACTIVE",
  },
  {
    code: "LOG-02",
    period: "Ago 2026",
    title: "Apollo AI e Inspection AI",
    org: "Projetos próprios",
    description: "Publicação de duas plataformas full-stack com backend em FastAPI, PostgreSQL e Docker.",
    status: "LOGGED",
  },
  {
    code: "LOG-03",
    period: "Mai 2026",
    title: "APIs REST em Node.js",
    org: "Projetos próprios",
    description: "Desenvolvimento das APIs de tarefas e de usuários com Express e MongoDB.",
    status: "LOGGED",
  },
];

export const nav = [
  { id: "hero", label: "Home" },
  { id: "personnel", label: "Profile" },
  { id: "arsenal", label: "Arsenal" },
  { id: "projects", label: "Projects" },
  { id: "mission", label: "Mission Log" },
  { id: "contact", label: "Contact" },
] as const;
