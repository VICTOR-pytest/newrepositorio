"use client";

import { useState } from "react";
import { ArrowUpRight, Github, Linkedin, Mail, Menu, X, FileText, Server, Cpu, Database, Eye } from "lucide-react";
import { projects } from "@/lib/projects";

const nav = [["Home","#home"],["Projetos","#projects"],["Engineering","#engineering"],["Stack","#stack"],["Sobre","#about"],["Contato","#contact"]] as const;

export default function Home() {
  const [open,setOpen]=useState(false);
  return <main className="site-shell">
    <header className="site-header">
      <a className="brand" href="#home"><span className="brand-mark">VR</span>VICTOR RAMOS</a>
      <nav className="desktop-nav">{nav.map(([x,h])=><a key={h} href={h}>{x}</a>)}</nav>
      <div className="header-actions">
        <a href="https://github.com/VICTOR-pytest" target="_blank" rel="noreferrer"><Github size={17}/></a>
        <a href="https://www.linkedin.com/in/htvictor-ramos-backend/" target="_blank" rel="noreferrer"><Linkedin size={17}/></a>
        <a href="mailto:victorramosbk69@gmail.com"><Mail size={17}/></a>
        <a className="cv-link" href="/curriculo-victor-ramos.pdf"><FileText size={15}/> CV</a>
      </div>
      <button className="menu-button" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
    </header>
    {open&&<div className="mobile-menu">{nav.map(([x,h])=><a key={h} href={h} onClick={()=>setOpen(false)}>{x}</a>)}<div className="mobile-links"><a href="https://github.com/VICTOR-pytest">GitHub</a><a href="https://www.linkedin.com/in/htvictor-ramos-backend/">LinkedIn</a><a href="mailto:victorramosbk69@gmail.com">E-mail</a><a href="/curriculo-victor-ramos.pdf">Currículo</a></div></div>}

    <section id="home" className="hero section">
      <div className="space-grid"/><div className="stars stars-a"/><div className="stars stars-b"/><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
      <div className="hero-copy">
        <div className="eyebrow"><span className="status-dot"/> OPEN TO OPPORTUNITIES</div>
        <p className="hero-kicker">VICTOR RAMOS</p>
        <h1>Desenvolvedor Backend<br/><em>&amp; Software Engineer.</em></h1>
        <p className="hero-description">Estudante de Ciência da Computação focado em construir APIs, sistemas inteligentes e aplicações com Python, FastAPI, Node.js e tecnologias de IA.</p>
        <div className="hero-cta"><a className="button button-primary" href="#projects">Ver projetos <ArrowUpRight size={17}/></a><a className="button button-ghost" href="https://www.linkedin.com/in/htvictor-ramos-backend/" target="_blank" rel="noreferrer">LinkedIn <Linkedin size={16}/></a></div>
        <div className="tech-line"><span>Python</span><i/><span>FastAPI</span><i/><span>Node.js</span><i/><span>JavaScript</span><i/><span>AI</span></div>
      </div>
      <div className="hero-terminal">
        <div className="terminal-top"><span/><span/><span/><label>backend.engineering</label></div>
        <div className="terminal-body">
          <div><b>01</b> <span>const</span> engineer = {"{"}</div>
          <div className="indent"><b>02</b> focus: <strong>"backend"</strong>,</div>
          <div className="indent"><b>03</b> stack: [<strong>"Python"</strong>, <strong>"Node.js"</strong>],</div>
          <div className="indent"><b>04</b> ai: <strong>true</strong>,</div>
          <div className="indent"><b>05</b> deploy: <strong>true</strong></div>
          <div><b>06</b>{"}"};</div><div className="muted"><b>07</b> // build → test → deploy</div><div className="cursor"><b>08</b> _</div>
        </div>
        <div className="terminal-footer"><span><span className="status-dot"/> systems online</span><span>UFFS · CS</span></div>
      </div>
    </section>

    <section className="proof-bar section"><Stat n="03" t={<>PROJETOS<br/>EM DESTAQUE</>}/><Stat n="03" t={<>APLICAÇÕES<br/>PUBLICADAS</>}/><Stat n="PYTHON" t={<>BACKEND<br/>/ AI</>}/><Stat n="01" t={<>COMPUTER VISION<br/>SYSTEM</>}/></section>

    <section id="projects" className="section">
      <Heading n="01" k="SELECTED WORK" title={<>Sistemas que saíram<br/><em>do código.</em></>} text="Projetos autorais com código público, aplicações publicadas e foco em engenharia de software."/>
      <div className="projects-list">{projects.map((p,i)=><article className="project-card" key={p.slug}>
        <div className="project-visual"><div className="browser-frame"><div className="browser-bar"><span/><span/><span/><div>{p.demo.replace("https://","")}</div></div>{"screenshot" in p ? <div className="project-screen project-screenshot"><img src={p.screenshot} alt={p.name+" — screenshot da aplicação"}/></div> : <div className={"project-screen screen-"+p.slug}><div className="screen-grid"/><div className="screen-label">{p.shortLabel}</div><div className="screen-panel"><div className="screen-panel-head"><span>{p.shortLabel}</span><span>● LIVE</span></div><div className="fake-bars"><i/><i/><i/><i/></div><div className="fake-cards"><b/><b/><b/></div></div></div>}</div></div>
        <div className="project-content"><div className="project-meta"><span>{String(i+1).padStart(2,"0")} / {p.category}</span><span>{p.year}</span></div><h3>{p.name}</h3><p className="project-subtitle">{p.subtitle}</p>
          <Story label="PROBLEMA" text={p.problem}/><Story label="SOLUÇÃO" text={p.solution}/><Story label="RESULTADO" text={p.result}/>
          <div className="technical-highlight"><span>DESTAQUE TÉCNICO</span><p>{p.technical}</p></div>
          <div className="tag-list">{p.stack.map(x=><span key={x}>{x}</span>)}</div>
          <div className="project-links"><a href={p.demo} target="_blank" rel="noreferrer">Live Demo <ArrowUpRight size={15}/></a><a href={p.github} target="_blank" rel="noreferrer">GitHub <Github size={15}/></a></div>
        </div>
      </article>)}</div>
    </section>

    <section id="engineering" className="section"><Heading n="02" k="ENGINEERING MINDSET" title={<>Como eu penso<br/><em>sobre software.</em></>}/><div className="engineering-grid"><Info icon={<Server/>} t="APIs" d="Construção de serviços backend, integração entre aplicações e organização de regras de negócio."/><Info icon={<Cpu/>} t="ARQUITETURA" d="Separação de responsabilidades, modularidade e preocupação com manutenção do código."/><Info icon={<Database/>} t="DADOS" d="Modelagem, persistência e integração com bancos relacionais e serviços backend."/><Info icon={<Eye/>} t="AI & VISION" d="Aplicações práticas de inteligência artificial e visão computacional em sistemas funcionais."/></div></section>

    <section id="stack" className="section"><Heading n="03" k="TECH STACK" title={<>Ferramentas que<br/><em>uso para construir.</em></>}/><div className="stack-grid"><Stack title="CORE" items={["Python","FastAPI","Node.js","JavaScript"]} featured/><Stack title="FRONTEND" items={["React","Next.js","TypeScript","HTML","CSS"]}/><Stack title="DATA" items={["PostgreSQL","SQL","SQLAlchemy"]}/><Stack title="AI / VISION" items={["OpenCV","YOLO","AI APIs"]}/><Stack title="TOOLS" items={["Git","GitHub","Docker","Vercel","Render"]}/></div></section>

    <section id="about" className="section about-section"><div><div className="eyebrow"><span className="section-number">04</span> ABOUT</div><h2>Construindo minha<br/><em>base em engenharia.</em></h2><p>Sou Victor Ramos, estudante de Ciência da Computação na Universidade Federal da Fronteira Sul (UFFS), com foco em desenvolvimento backend.</p><p>Tenho interesse em construir APIs, sistemas distribuídos e aplicações que utilizam inteligência artificial. Busco minha primeira oportunidade profissional como estagiário ou Desenvolvedor Backend Júnior.</p></div><div className="about-facts"><Fact a="EDUCAÇÃO" b="Ciência da Computação" c="UFFS · Graduação em andamento"/><Fact a="FOCO" b="Backend · APIs · AI" c="Software Engineering · Computer Vision"/><Fact a="LOCALIZAÇÃO" b="Brasil" c="Disponível para oportunidades"/></div></section>

    <section className="section"><Heading n="05" k="WHAT YOU FIND HERE" title={<>Do código<br/><em>ao deploy.</em></>}/><div className="values-grid"><Value n="01" t="Projetos reais" d="Projetos autorais com código público e aplicações disponíveis."/><Value n="02" t="Backend como foco" d="APIs, integração entre serviços, dados e lógica de negócio."/><Value n="03" t="IA aplicada" d="Experiência prática construindo sistemas envolvendo IA e visão computacional."/><Value n="04" t="Do código ao deploy" d="Projetos publicados e acessíveis, não apenas código rodando localmente."/></div></section>

    <section id="contact" className="section contact-section"><div className="contact-orbit"/><div className="eyebrow">06 / CONTACT</div><h2>Tem um projeto?<br/><em>Ou uma oportunidade?</em></h2><p>Estou aberto a oportunidades de estágio, Backend Júnior e projetos freelance.</p><div className="contact-actions"><a className="button button-primary" href="mailto:victorramosbk69@gmail.com">Entrar em contato <Mail size={17}/></a><a className="button button-ghost" href="https://www.linkedin.com/in/htvictor-ramos-backend/">LinkedIn <Linkedin size={16}/></a></div><a className="email-line" href="mailto:victorramosbk69@gmail.com">victorramosbk69@gmail.com</a></section>

    <footer className="footer"><strong>VICTOR RAMOS</strong><span>Backend Developer</span><div><a href="https://github.com/VICTOR-pytest">GitHub</a><a href="https://www.linkedin.com/in/htvictor-ramos-backend/">LinkedIn</a><a href="mailto:victorramosbk69@gmail.com">E-mail</a><a href="/curriculo-victor-ramos.pdf">Currículo</a></div><span>© 2026</span></footer>
  </main>;
}

function Stat({n,t}:{n:string;t:React.ReactNode}){return <div><strong>{n}</strong><span>{t}</span></div>}
function Heading({n,k,title,text}:{n:string;k:string;title:React.ReactNode;text?:string}){return <div className="section-heading"><div><span className="section-number">{n}</span><span className="eyebrow">{k}</span></div><h2>{title}</h2>{text&&<p>{text}</p>}</div>}
function Story({label,text}:{label:string;text:string}){return <div className="story"><small>{label}</small><p>{text}</p></div>}
function Info({icon,t,d}:{icon:React.ReactNode;t:string;d:string}){return <article className="info-card"><div className="info-icon">{icon}</div><h3>{t}</h3><p>{d}</p></article>}
function Stack({title,items,featured=false}:{title:string;items:string[];featured?:boolean}){return <div className={"stack-group "+(featured?"featured-stack":"")}><span>{title}</span><div>{items.map(x=><strong key={x}>{x}</strong>)}</div></div>}
function Fact({a,b,c}:{a:string;b:string;c:string}){return <div><span>{a}</span><strong>{b}</strong><small>{c}</small></div>}
function Value({n,t,d}:{n:string;t:string;d:string}){return <article className="value-card"><span>{n}</span><h3>{t}</h3><p>{d}</p></article>}
