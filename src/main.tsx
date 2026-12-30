import React, {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import './style.css';

type Profile = {name:string; headline:string; location:string; stack:Record<string,string[]>; projects:{name:string;desc:string;tech:string;url?:string}[]; experience:{role:string;where:string;desc:string}[]; education:string[]; languages:string[]};

const fallback: Profile = {
  name:'Diego Hebling',
  headline:'Operations Engineer | Python, APIs, AI and Automation | Portuguese native speaker, English fluent | Kraków, Poland',
  location:'Kraków, Poland · Remote across Europe · Kraków hybrid',
  stack:{
    'Languages':['Python','Java','JavaScript','TypeScript','HTML5','CSS3','SQL'],
    'Frontend':['React','React / TypeScript','Vite'],
    'Backend & APIs':['Python FastAPI','Node.js','REST APIs','Webhooks','API Integration','OAuth / API keys'],
    'Data & Platforms':['PostgreSQL','MySQL','Databricks','SSIS','Docker','Cloudflare','Stripe API','Git / GitHub'],
    'Applied AI':['LLM APIs','RAG','Embeddings','Automation']
  },
  projects:[
    {name:'Bolso Claro',desc:'Personal finance app: salary, expenses, goals, payslip PDF import, PIT tracking, currency converter.',tech:'Python FastAPI · React / TypeScript',url:'https://bolsoclaro.top'},
    {name:'Polonês Prático',desc:'Polish phrases for Brazilians in Poland: 240 phrases, 12 dialogues, Premium via Stripe.',tech:'TypeScript · Cloudflare · Stripe',url:'https://polonespratico.pl'},
    {name:'Metas do Ano',desc:'Yearly goals tracker with targets, estimated spend and progress percentages.',tech:'React · TypeScript · Node.js API',url:'https://github.com/diegohebling'},
    {name:'Dr. Luiz Hebling — Advocacia',desc:'Institutional website for a Brazilian law practice, visual-first with WhatsApp contact.',tech:'HTML · CSS · Cloudflare Pages',url:'https://luizhebling.adv.br'}
  ],
  experience:[
    {role:'Operations Engineer — LTM',where:'Kraków, Poland · Sep 2026 – Present',desc:'Technical support for customers across Europe on Databricks and SSIS; tickets owned end to end.'},
    {role:'Customer Care Specialist — TaskUs',where:'Thessaloniki, Greece · Feb 2026 – Jul 2026',desc:'Premier support, complex account recovery, payment/connectivity troubleshooting.'},
    {role:'Customer Support Specialist — TP',where:'May 2025 – Nov 2025',desc:'Multi-channel support, quality, compliance, data privacy and security.'},
    {role:'Owner & Administrator — American English Liberty',where:'Sorriso, MT, Brazil · 2016 – 2025',desc:'Owned and operated an English-language school for about 10 years.'},
    {role:'Technical Specialist — IBM',where:'Remote · Feb 2013 – Oct 2024',desc:'International support, Windows/Linux, network/firewall, Python automation, REST APIs, MySQL/PostgreSQL, Git/GitHub.'},
    {role:'Administrative Manager — IBM',where:'Hortolândia, Brazil · Feb 2013 – Aug 2016',desc:'International accounts, negotiations, strategic partners, cross-functional teams.'}
  ],
  education:['Software Engineering, UNOPAR (2021–2025)','MBA Project Management, UNOPAR (2024)','MBA Digital Transformation, IBMEC (2023–2024)','B.A. Linguistics, UNEMAT (2011–2015)','SFPC Scrum · Java LearnQuest · SQL Server Udemy'],
  languages:['Portuguese: native speaker','English: fluent','Citizenship: Brazil / Italy · EU/Poland work authorized']
};

function App(){
  const [profile,setProfile]=useState<Profile>(fallback);
  const [source,setSource]=useState('built-in data');
  useEffect(()=>{ fetch('/api/profile').then(r=>r.ok?r.json():Promise.reject()).then((d:Profile)=>{setProfile(d);setSource('live Node.js API');}).catch(()=>{}); },[]);
  return (<>
    <header><div className="wrap hero">
      <img src="/photo.jpg" alt="Diego Hebling"/>
      <div><h1>{profile.name}</h1><p className="role">{profile.headline}</p><p className="meta">{profile.location}</p>
      <div className="badges"><span>Portuguese native speaker</span><span>Fluent English</span><span>Italian citizen</span><span>EU work authorized</span></div>
      <div className="links"><a className="btn solid" href="https://github.com/diegohebling">GitHub</a><a className="btn" href="https://linkedin.com/in/diegohebling/">LinkedIn</a><a className="btn" href="mailto:hebling@gmail.com">hebling@gmail.com</a></div>
      </div></div></header>
    <main className="wrap">
      <section><h2>About</h2><p className="lead">Software Engineering graduate and Operations Engineer supporting Databricks/SSIS customers across Europe, with 10 years in technical support and hands-on work with REST APIs and webhooks. This site itself is built with React, TypeScript and Vite, and loads its profile data from a live Node.js REST API ({source}).</p></section>
      <section><h2>Core stack</h2>{Object.entries(profile.stack).map(([g,items])=>(<div className="group" key={g}><h3>{g}</h3><div className="chips">{items.map(i=><span className="chip" key={i}>{i}</span>)}</div></div>))}</section>
      <section><h2>Live projects</h2><div className="projects">{profile.projects.map(p=>(<article className="project" key={p.name}><h3>{p.name}</h3><p>{p.desc}</p><p className="tech">{p.tech}</p>{p.url&&<a href={p.url}>{p.url.replace('https://','')} →</a>}</article>))}</div></section>
      <section><h2>Experience</h2>{profile.experience.map(j=>(<div className="job" key={j.role}><h3>{j.role}</h3><p className="where">{j.where}</p><p>{j.desc}</p></div>))}</section>
      <section><h2>Education & languages</h2><div className="cols"><p>{profile.education.map(e=><span key={e}>{e}<br/></span>)}</p><p>{profile.languages.map(e=><span key={e}>{e}<br/></span>)}</p></div></section>
      <section><h2>Built with</h2><p className="lead">React 19 · TypeScript · Vite · Node.js REST API (Cloudflare Pages Functions) · HTML5 · CSS3. Profile data is served as JSON from <code>/api/profile</code> and rendered by React.</p></section>
    </main>
    <footer><div className="wrap">Diego Hebling · Kraków, Poland · <a href="https://github.com/diegohebling">github.com/diegohebling</a></div></footer>
  </>);
}
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
