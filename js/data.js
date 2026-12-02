/* =========================================================
   CONTENT — edit this file to update the portfolio.
   Everything on the page (skills, projects, timeline, links)
   is rendered from these arrays.
   ========================================================= */
window.SITE = {
  config: {
    // Replace with your real address — used by the contact section + form.
    email: "jadeapas17@gmail.com",
    // Optional: paste a Formspree / Getform endpoint to receive messages directly.
    // Leave empty to have the form open the visitor's email app instead.
    formEndpoint: "",
    // Only links with a URL are shown, so nothing on the page is ever broken.
    socials: [
      { name: "GitHub", url: "https://github.com/Jadeapas123", icon: "github" },
      { name: "Facebook", url: "https://www.facebook.com/jade.apas.77", icon: "facebook" },
      { name: "TikTok", url: "https://www.tiktok.com/@all_in_primo", icon: "tiktok" }
    ]
  },

  /* Skills: no percentages on purpose — tools speak for themselves. */
  skills: [
    { title: "HTML, CSS & JavaScript", icon: "code",
      desc: "Semantic, responsive front-ends with modern ES6+, animation and clean component structure.",
      tags: ["HTML5", "CSS3", "ES6+", "React", "Next.js", "GSAP"] },
    { title: "Java & Kotlin", icon: "coffee",
      desc: "Object-oriented apps and Android work, from app logic to data upload pipelines.",
      tags: ["Java", "Kotlin", "OOP", "MediaPipe"] },
    { title: "Python", icon: "terminal",
      desc: "Scripting, data handling and quick tooling for research and automation.",
      tags: ["Python", "Scripting", "Data"] },
    { title: "Android Development", icon: "phone",
      desc: "Native Android apps, including on-device AI benchmarking with LiteRT models.",
      tags: ["Android", "Kotlin", "LiteRT", "On-device AI"] },
    { title: "Database Management", icon: "db",
      desc: "Relational schema design, raw SQL and hosted backends for real organizations' data.",
      tags: ["MySQL", "Supabase", "PostgreSQL", "SQL"] }
  ],

  /* size: wide | narrow | full  (alternating grid) */
  projects: [
    { id: "marine", size: "full", art: "marine",
      kind: "Machine learning · Computer vision", title: "Starfish & Seashell Recognition",
      desc: "An image-recognition model trained to identify starfish and seashells from photos.",
      points: ["Trained on a labeled image dataset of starfish and seashells", "Classifies an uploaded photo into the right category", "Built around a computer-vision image-classification model"],
      tags: ["Computer vision", "Image classification", "Model training", "Dataset"], link: "" },
    { id: "simedge", size: "wide", art: "chip",
      kind: "Android · Research", title: "SimEdge",
      desc: "An Android benchmarking platform that evaluates lightweight LiteRT language models running fully on-device.",
      points: ["Measures inference latency, tokens/sec, memory, battery and thermal stability", "Five task categories: generation, summarization, reasoning, code and chat", "Ranks models with an AHP–TOPSIS decision framework"],
      tags: ["Kotlin", "Android", "LiteRT", "MediaPipe", "Supabase"], link: "" },
    { id: "boardmate", size: "narrow", art: "board",
      kind: "Web system · Independent", title: "BoardMate",
      desc: "A Laravel web system designed and built end-to-end, from database to interface.",
      points: ["Full-stack Laravel application", "Source available on GitHub"],
      tags: ["Laravel", "PHP", "Web"], link: "https://github.com/Maskirade/BoardMate" },
    { id: "kaakbay", size: "narrow", art: "learn",
      kind: "Web app · 2 years experience", title: "Kaakbay CDC LMS",
      desc: "A learning management system for PH626 Kaakbay Child Development Center — assignments, submissions and announcements by section.",
      points: ["Role-based access for students, teachers and admins", "Live assignment submission with file uploads and rewards", "Section-scoped announcements, notifications and login lockout"],
      tags: ["React", "Vite", "Express", "MySQL", "Tailwind"], link: "" },
    { id: "habal", size: "wide", art: "ledger",
      kind: "Web app · SE2 Capstone", title: "Habal-Habal RMA",
      desc: "A dues, deposit and loan management system for a motorcycle-taxi drivers' association.",
      points: ["Tracks member dues, deposits and loans in one place", "Full eleven-chapter software engineering documentation", "User guides and SOPs for the association's officers"],
      tags: ["Next.js", "Supabase", "PostgreSQL"], link: "" }
  ],

  timeline: [
    { meta: "Education · Graduate", title: "BS Computer Science", org: "North Eastern Mindanao State University – Lianga Campus",
      text: "Coursework across software engineering, cybersecurity and research methods." },
    { meta: "Internship", title: "On-the-job training", org: "DICT Caraga Regional Office",
      text: "Hands-on experience at the Department of Information and Communications Technology’s Caraga regional office." },
    { meta: "Experience · 2 years", title: "Full-stack developer", org: "Freelance & academic projects",
      text: "Around two years building full-stack applications end-to-end — front-end, back-end and database, including the Kaakbay LMS." },
    { meta: "Research", title: "SimEdge — on-device AI benchmarking", org: "Thesis research",
      text: "Designed an Android platform and evaluation framework for lightweight LLMs on mobile hardware." },
    { meta: "Capstone · Software Engineering 2", title: "Habal-Habal RMA Management System", org: "Motorcycle-taxi drivers' association",
      text: "Built and documented a dues, deposit and loan system for a real client organization." },
    { meta: "Academic project", title: "Kaakbay CDC Learning Management System", org: "PH626 Kaakbay Child Development Center",
      text: "Full-stack LMS with roles, submissions, announcements and security features." },
    { meta: "Independent development", title: "BoardMate", org: "Personal project",
      text: "Shipping my own product — a full-stack Laravel web system, designed and built end-to-end." },
    { meta: "Side hustle", title: "Buy & sell — phones & gadgets", org: "Independent",
      text: "Trading phones and gadgets on the side, where I learned to talk with clients and close deals." },
    { meta: "Machine learning", title: "Starfish & Seashell Recognition", org: "Computer-vision project",
      text: "A model trained to identify starfish and seashells from photos." }
  ]
};

/* ---------- Icons ---------- */
window.ICONS = {
  code: '<svg viewBox="0 0 24 24"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></svg>',
  coffee: '<svg viewBox="0 0 24 24"><path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9zM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12 3v3"/></svg>',
  terminal: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 9l3 3-3 3M13 15h4"/></svg>',
  pen: '<svg viewBox="0 0 24 24"><path d="M12 20l9-9-3-3-9 9-1 4 4-1zM15 5l3 3"/><path d="M3 21h6"/></svg>',
  cube: '<svg viewBox="0 0 24 24"><path d="M12 2l9 5v10l-9 5-9-5V7l9-5zM3 7l9 5 9-5M12 12v10"/></svg>',
  phone: '<svg viewBox="0 0 24 24"><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/></svg>',
  db: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></svg>',
  github: '<svg viewBox="0 0 24 24"><path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0C17.3 4.6 18.3 5 18.3 5c.6 1.6.2 2.8.1 3.1.7.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21H9z"/></svg>',
  facebook: '<svg viewBox="0 0 24 24"><path d="M14 8V6c0-.9.6-1 1-1h3V1h-4c-3.3 0-4 2.4-4 4v3H7v4h3v11h4V12h3.5l.5-4z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM12 2.2c3.2 0 3.6 0 4.8.1 3.2.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 4 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2z"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24"><path d="M16.6 5.8a4.3 4.3 0 0 1-1.1-2.8h-3.1v12.5a2.6 2.6 0 1 1-2.6-2.6c.25 0 .5.04.74.11v-3.2a5.8 5.8 0 0 0-.74-.05 5.75 5.75 0 1 0 5.75 5.75V9.4a7.3 7.3 0 0 0 4.2 1.34V7.6a4.3 4.3 0 0 1-3.15-1.8z"/></svg>',
  mail: '<svg viewBox="0 0 24 24"><path d="M3 5h18v14H3z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3 6l9 7 9-7" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>'
};

/* ---------- Project illustrations (inline SVG, no image downloads) ---------- */
window.PROJECT_ART = (function () {
  const defs = (id) => `<defs>
    <linearGradient id="g1${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c0e6fd"/><stop offset="1" stop-color="#5b86b6"/></linearGradient>
    <linearGradient id="g2${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f6593"/><stop offset="1" stop-color="#1b3554"/></linearGradient>
    <radialGradient id="gl${id}"><stop offset="0" stop-color="#80aad3" stop-opacity=".7"/><stop offset="1" stop-color="#80aad3" stop-opacity="0"/></radialGradient>
  </defs>`;
  const grid = '<g stroke="#c0e6fd" stroke-opacity=".06">' +
    Array.from({ length: 12 }, (_, i) => `<path d="M${i * 60} 0V400M0 ${i * 40}H800"/>`).join('') + '</g>';

  const scenes = {
    marine: (id) => `${grid}<circle cx="400" cy="190" r="215" fill="url(#gl${id})"/>
      <g transform="translate(58 42)">
        <path d="M250 300 L150 205 Q250 135 350 205 Z" fill="url(#g1${id})"/>
        <g stroke="#000f22" stroke-opacity=".4" stroke-width="3" fill="none"><path d="M250 300 L150 205"/><path d="M250 300 L190 172"/><path d="M250 300 L250 158"/><path d="M250 300 L310 172"/><path d="M250 300 L350 205"/></g>
        <circle cx="250" cy="300" r="13" fill="url(#g1${id})" stroke="#c0e6fd" stroke-width="2"/>
      </g>
      <path d="M560 120 L582 179 L646 182 L596 222 L613 283 L560 248 L507 283 L524 222 L474 182 L538 179 Z" fill="url(#g1${id})" stroke="#c0e6fd" stroke-opacity=".5" stroke-width="2" stroke-linejoin="round"/>
      <g fill="#000f22" fill-opacity=".4"><circle cx="560" cy="198" r="7"/><circle cx="545" cy="222" r="5"/><circle cx="575" cy="222" r="5"/><circle cx="552" cy="244" r="4"/><circle cx="568" cy="244" r="4"/></g>
      <g stroke="#67dfff" stroke-width="3" fill="none"><path d="M475 132 V112 H495"/><path d="M625 112 H645 V132"/><path d="M645 288 V308 H625"/><path d="M495 308 H475 V288"/></g>
      <rect x="474" y="84" width="106" height="27" rx="13" fill="#000f22" stroke="#80aad3" stroke-opacity=".6"/>
      <circle cx="492" cy="97" r="5" fill="#7ef0c1"/>
      <text x="505" y="102" font-family="Sora,system-ui,sans-serif" font-size="13" font-weight="600" fill="#c0e6fd">starfish</text>`,
    chip: (id) => `${grid}<circle cx="400" cy="200" r="200" fill="url(#gl${id})"/>
      <g stroke="#80aad3" stroke-opacity=".55" stroke-width="3">${[0,1,2,3,4].map(i=>`<path d="M${330+i*35} 90V40M${330+i*35} 310V360M290 ${130+i*35}H240M510 ${130+i*35}H560"/>`).join('')}</g>
      <rect x="290" y="90" width="220" height="220" rx="26" fill="url(#g2${id})" stroke="#c0e6fd" stroke-opacity=".5" stroke-width="2"/>
      <rect x="335" y="135" width="130" height="130" rx="16" fill="#000f22"/>
      <polyline points="350,240 375,215 395,225 420,180 445,190 455,160" fill="none" stroke="url(#g1${id})" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="400" y="165" text-anchor="middle" font-family="Sora,sans-serif" font-size="16" font-weight="700" fill="#c0e6fd">tok/s</text>`,
    board: (id) => `${grid}<circle cx="520" cy="140" r="170" fill="url(#gl${id})"/>
      <rect x="150" y="70" width="500" height="270" rx="22" fill="url(#g2${id})" stroke="#c0e6fd" stroke-opacity=".3"/>
      <rect x="150" y="70" width="500" height="40" rx="22" fill="#000f22" fill-opacity=".5"/>
      <circle cx="178" cy="90" r="6" fill="#80aad3"/><circle cx="198" cy="90" r="6" fill="#5b86b6"/><circle cx="218" cy="90" r="6" fill="#3f6593"/>
      ${[0,1,2].map(i=>`<rect x="${180+i*155}" y="135" width="130" height="180" rx="14" fill="#000f22" fill-opacity=".6" stroke="#80aad3" stroke-opacity=".3"/>
      <rect x="${195+i*155}" y="150" width="100" height="60" rx="8" fill="url(#g1${id})" fill-opacity="${.9-i*.25}"/>
      <rect x="${195+i*155}" y="225" width="80" height="8" rx="4" fill="#c0e6fd" fill-opacity=".6"/>
      <rect x="${195+i*155}" y="243" width="60" height="8" rx="4" fill="#80aad3" fill-opacity=".4"/>
      <rect x="${195+i*155}" y="275" width="70" height="24" rx="12" fill="#5b86b6"/>`).join('')}`,
    learn: (id) => `${grid}<circle cx="300" cy="200" r="180" fill="url(#gl${id})"/>
      <path d="M400 80 L620 160 L400 240 L180 160Z" fill="url(#g1${id})"/>
      <path d="M260 190 V270 C320 320 480 320 540 270 V190 L400 240Z" fill="url(#g2${id})" stroke="#c0e6fd" stroke-opacity=".35"/>
      <path d="M620 160 V250" stroke="#c0e6fd" stroke-width="4"/><circle cx="620" cy="258" r="10" fill="#c0e6fd"/>
      <g fill="#c0e6fd">${[0,1,2,3,4].map(i=>`<circle cx="${140+i*130}" cy="${340 - (i%2)*20}" r="${3+i%3}" fill-opacity=".7"/>`).join('')}</g>`,
    ledger: (id) => `${grid}<circle cx="560" cy="220" r="190" fill="url(#gl${id})"/>
      <rect x="120" y="80" width="300" height="250" rx="22" fill="url(#g2${id})" stroke="#c0e6fd" stroke-opacity=".3"/>
      ${[0,1,2,3,4].map(i=>`<rect x="145" y="${110+i*42}" width="140" height="10" rx="5" fill="#c0e6fd" fill-opacity="${.7-i*.1}"/><rect x="330" y="${110+i*42}" width="65" height="10" rx="5" fill="#80aad3"/>`).join('')}
      ${[0,1,2,3,4,5].map(i=>{const h=[70,110,90,150,130,190][i];return `<rect x="${470+i*45}" y="${330-h}" width="28" height="${h}" rx="8" fill="url(#g1${id})" fill-opacity="${.5+i*.08}"/>`}).join('')}
      <circle cx="680" cy="90" r="34" fill="none" stroke="#c0e6fd" stroke-width="4"/><text x="680" y="98" text-anchor="middle" font-family="Sora,sans-serif" font-weight="800" font-size="26" fill="#c0e6fd">₱</text>`
  };

  let n = 0;
  return function (type) {
    const id = 'a' + (n++);
    return `<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${defs(id)}${scenes[type](id)}</svg>`;
  };
})();
