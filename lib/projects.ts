export const projects = [
  {
    slug: "apollo", name: "APOLLO AI", shortLabel: "APOLLO AI", category: "AI PLATFORM", year: "2026",
    subtitle: "Clinical Intelligence Platform",
    problem: "Informações clínicas e diferentes fluxos de análise podem ficar fragmentados entre ferramentas.",
    solution: "Plataforma centralizada com dashboard modular (Patients, Clinical Timeline, Apollo Analysis, Apollo Labs, Apollo Vision) e um assistente clínico com IA para diagnósticos diferenciais.",
    result: "Sistema funcional com 10+ módulos integrados, autenticação, dashboard operacional e assistente de IA clínica publicados em produção.",
    technical: "Persistência de dados com PostgreSQL/SQLAlchemy e integração de serviços de inteligência artificial em uma arquitetura web modular.",
    stack: ["Python","AI","React","API","PostgreSQL"],
    demo: "https://apollo-ai-three.vercel.app/login?from=%2F", github: "https://github.com/VICTOR-pytest/Apollo-AI",
    screenshot: "/screenshots/apollo.png"
  },
  {
    slug: "inspection", name: "INSPECTION AI", shortLabel: "INSPECTION AI", category: "COMPUTER VISION", year: "2026",
    subtitle: "Industrial Vision & Inspection System",
    problem: "Inspeções industriais precisam de acompanhamento contínuo dos eventos de análise, com decisão rápida do operador sobre cada item da esteira.",
    solution: "Dashboard em tempo real com feed de eventos, métricas ao vivo (processados, aprovados, rejeitados, taxa de erro, FPS) e fila de decisões manuais do operador.",
    result: "Aplicação funcional publicada com autenticação, painel operacional live e fluxo completo de aprovação/reprovação por item inspecionado.",
    technical: "Comunicação em tempo real via WebSocket, processamento de imagens com OpenCV e pipeline backend desenvolvido com FastAPI.",
    stack: ["Python","FastAPI","OpenCV","WebSocket","React"],
    demo: "https://inspection-ai-liart.vercel.app/", github: "https://github.com/VICTOR-pytest/Inspection-AI",
    screenshot: "/screenshots/inspection.png"
  },
  {
    slug: "apiusers", name: "API USERS", shortLabel: "API USERS", category: "CORE REST API", year: "2026",
    subtitle: "REST API",
    problem: "Aplicações precisam de uma camada backend organizada para centralizar operações relacionadas a usuários.",
    solution: "API REST estruturada em Node.js, com endpoints para comunicação entre cliente e servidor.",
    result: "API publicada em produção e disponível para testes.",
    technical: "Backend REST em Node.js/JavaScript com foco em organização de endpoints e integração com aplicações clientes.",
    stack: ["Node.js","JavaScript","REST","Backend"],
    demo: "https://apiusers-k1fd.onrender.com/", github: "https://github.com/VICTOR-pytest/apiusers"
  }
] as const;
