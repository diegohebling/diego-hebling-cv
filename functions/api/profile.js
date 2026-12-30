// Node.js-style REST API (Cloudflare Pages Function) serving Diego's profile as JSON
export async function onRequest() {
  const profile = {
    name: 'Diego Hebling',
    headline: 'Operations Engineer | Python, APIs, AI and Automation | Portuguese native speaker, English fluent | Kraków, Poland',
    location: 'Kraków, Poland · Remote across Europe · Kraków hybrid',
    stack: {
      'Languages': ['Python','Java','JavaScript','TypeScript','HTML5','CSS3','SQL'],
      'Frontend': ['React','React / TypeScript','Vite'],
      'Backend & APIs': ['Python FastAPI','Node.js','REST APIs','Webhooks','API Integration','OAuth / API keys'],
      'Data & Platforms': ['PostgreSQL','MySQL','Databricks','SSIS','Docker','Cloudflare','Stripe API','Git / GitHub'],
      'Applied AI': ['LLM APIs','RAG','Embeddings','Automation']
    },
    projects: [
      {name:'Bolso Claro',desc:'Personal finance app: salary, expenses, goals, payslip PDF import, PIT tracking, currency converter.',tech:'Python FastAPI · React / TypeScript',url:'https://bolsoclaro.top'},
      {name:'Polonês Prático',desc:'Polish phrases for Brazilians in Poland: 240 phrases, 12 dialogues, Premium via Stripe.',tech:'TypeScript · Cloudflare · Stripe',url:'https://polonespratico.pl'},
      {name:'Metas do Ano',desc:'Yearly goals tracker with targets, estimated spend and progress percentages.',tech:'React · TypeScript · Node.js API',url:'https://github.com/diegohebling'},
      {name:'Dr. Luiz Hebling — Advocacia',desc:'Institutional website for a Brazilian law practice, visual-first with WhatsApp contact.',tech:'HTML · CSS · Cloudflare Pages',url:'https://luizhebling.adv.br'}
    ],
    experience: [
      {role:'Operations Engineer — LTM',where:'Kraków, Poland · Sep 2026 – Present',desc:'Technical support for customers across Europe on Databricks and SSIS; tickets owned end to end.'},
      {role:'Customer Care Specialist — TaskUs',where:'Thessaloniki, Greece · Feb 2026 – Jul 2026',desc:'Premier support, complex account recovery, payment/connectivity troubleshooting.'},
      {role:'Customer Support Specialist — TP',where:'May 2025 – Nov 2025',desc:'Multi-channel support, quality, compliance, data privacy and security.'},
      {role:'Owner & Administrator — American English Liberty',where:'Sorriso, MT, Brazil · 2016 – 2025',desc:'Owned and operated an English-language school for about 10 years.'},
      {role:'Technical Specialist — IBM',where:'Remote · Feb 2013 – Oct 2024',desc:'International support, Windows/Linux, network/firewall, Python automation, REST APIs, MySQL/PostgreSQL, Git/GitHub.'},
      {role:'Administrative Manager — IBM',where:'Hortolândia, Brazil · Feb 2013 – Aug 2016',desc:'International accounts, negotiations, strategic partners, cross-functional teams.'}
    ],
    education: ['Software Engineering, UNOPAR (2021–2025)','MBA Project Management, UNOPAR (2024)','MBA Digital Transformation, IBMEC (2023–2024)','B.A. Linguistics, UNEMAT (2011–2015)','SFPC Scrum · Java LearnQuest · SQL Server Udemy'],
    languages: ['Portuguese: native speaker','English: fluent','Citizenship: Brazil / Italy · EU/Poland work authorized']
  };
  return new Response(JSON.stringify(profile), {headers:{'content-type':'application/json; charset=utf-8','cache-control':'public, max-age=300'}});
}
