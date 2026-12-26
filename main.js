/* main.js — index.html only. Merged from script.js + enhance.js + the portrait code of fixes.js/premium.js.
   Everything enhance.js used to inject afterwards (hero pill, word-masked name, chips, ticker, glass section heads,
   compact skills, projects CTA, eyebrows, certificate buttons, portrait) is now written directly into the template. */

/* ==========================================================
   1. DATA
   ========================================================== */
const CONFIG = {
  name: "Muhammad Tayyab Yahya",
  monogram: "TY",
  roles: [
    "Full-Stack Developer (MERN)",
    "AI & Machine Learning Engineer",
    "Competitive Programmer",
    "Technical Content Creator"
  ],
  punchline: "I design and build fast, scalable web applications and AI-powered features, from database schema to polished UI, for founders and teams who need software that ships and works.",
  location: "Lahore, Pakistan",
  email: "fullstacktayyab@gmail.com",
  whatsapp: "923184637893",
  phone: "+923184637893",
  contactFormKey: "b91c0c7e-8416-4b3e-af45-92ce8cce18eb",
  resumeUrl: "data/M-Tayyab-Yahya.pdf",
  profileImage: "data/profile.webp",
  leetcodeUrl: "https://leetcode.com/u/TayyabYahya/",
  leetcodeSolved: "200+",
  links: {
    github: "https://github.com/Tayyab-Yahya",
    linkedin: "https://www.linkedin.com/in/tayyab-yahya-1a419735a/"
  },
  about: [
    "I’m a full-stack developer and AI/ML engineer who builds complete products: React interfaces, Node.js and Express APIs, MongoDB databases, authentication, real-time features and cloud media handling.",
    "My engineering foundation comes from a BS in Computer Science at UMT (3.95 CGPA) and 200+ solved LeetCode problems. That means I think about data structures, complexity and clean architecture before I write the first line, not after something breaks.",
    "I’ve shipped MERN applications such as a LinkedIn-style network with real-time messaging and an Airbnb-style listings platform. I’ve also built a machine-learning early-warning system that predicts student dropout risk.",
    "I communicate clearly, scope work honestly and deliver in working increments. I also run a tech-education community of 1,700+ followers, so explaining complex ideas in plain language is part of how I work.",
    "I’m currently taking on freelance and contract projects: web apps, APIs, MVPs and AI/ML features."
  ],
  education: {
    institution: "University of Management and Technology (UMT), Lahore, Pakistan.",
    degree: "BS Computer Science",
    cgpa: "3.95 / 4.00",
    perfectSgpa: "2",
    rectorAwards: "2",
    semester: "5th Semester (November 2026)",
    note: "Previously reported. Subject to official transcript verification.",
    highlights: [
      ["A", "Data Structures and Algorithms"],
      ["A+", "Computer Organization and Assembly Language"],
      ["A", "Reported in every course, per an earlier academic update"],
      ["4.00", "Perfect SGPA in two semesters (Rector’s Merit Award ×2)"]
    ]
  },
  learning: {
    completed: [
      ["Delta MERN Stack Development", "Apna College, Shradha Khapra (about four months)"],
      ["MERN-Stack Web Development Training", "Hunarmand Punjab"],
      ["Data Structures and Algorithms", "Apna College (around 150 lectures) plus independent practice"],
      ["Git and GitHub", "Code With Harry"]
    ],
    inProgress: ["Python", "Machine Learning", "Deep Learning", "Artificial Intelligence"]
  },
  /* Not shown on the page any more, but chatbot.js reads it to answer questions */
  stats: [
    { value: "3.95 / 4.00", label: "CGPA, BS Computer Science" },
    { value: "200+", label: "LeetCode Problems Solved" },
    { value: "5", label: "Full-Stack & AI Projects Built" },
    { wide: true, tag: "Full-Stack Engineering", value: "React · Node.js · MongoDB",
      label: "End-to-end builds with authentication, REST APIs, real-time sockets, file uploads and cloud deployment." },
    { wide: true, tag: "Applied AI / ML", value: "From raw data to risk scores",
      label: "Data preprocessing, feature engineering, model training and evaluation in Python and scikit-learn." },
    { wide: true, tag: "Communication", value: "Simplifying tech for developers and clients",
      label: "I explain software, AI and career topics to a growing developer audience, which also means clear updates for clients." }
  ]
};

const SKILLS = {
  "Cloud Computing": ["AWS", "Azure", "Cloud Computing", "Cloud Deployment"],
  "Programming Languages": ["C", "C++", "JavaScript", "Python", "SQL", "Assembly", "Shell Scripting", "JSON"],
  "Frontend": ["HTML5", "CSS3", "JavaScript", "React.js", "Bootstrap", "Tailwind CSS", "EJS", "Figma", "Responsive Design"],
  "Backend": ["Node.js", "Express.js", "REST APIs", "Authentication", "Authorization", "Socket.io", "Multer", "Server-side Rendering", "MVC Architecture", "Session Management", "Error Handling", "Input Validation", "Environment Variables", "Deployment", "Cloud Hosting", "Version Control"],
  "Databases and Services": ["MongoDB", "MongoDB Atlas", "MySQL", "Microsoft SQL Server", "Cloudinary", "MapTiler"],
  "CS Fundamentals": [
    "Data Structures and Algorithms",
    "Object-Oriented Programming",
    "Database Management Systems",
    "Operating Systems",
    "Computer Organization and Assembly Language",
    "Digital Logic Design",
    "Problem Solving",
    "Time and Space Complexity",
    "Programming Fundamentals"
  ],
  "Tools": ["Git", "GitHub", "VS Code", "Cisco Packet Tracer", "SQL Server Management Studio", "MapTiler", "Passport.js", "JOI", "VMware", "Google Colab", "Postman", "Mongoose", "Nodemon"],
  "AI and Machine Learning": ["Python", "Machine Learning", "Data Science", "Scikit-learn", "Data Preprocessing", "Feature Engineering", "Model Evaluation", "Tuning and Optimization", "Logistic Regression", "Classification Models", "Predictive Analytics"]
};

const gh = r => `${CONFIG.links.github}/${r}`;

const PROJECTS = [
  {
    featured: true,
    title: "LinkedIn Clone",
    cat: "Full-Stack Web Development",
    desc: "A full-stack professional network with authentication, profiles, posts and real-time messaging, plus profile-view tracking (a feature LinkedIn locks behind Premium) and cloud image uploads.",
    features: [
      "User authentication and profiles",
      "Social networking and post management",
      "Profile-view tracking without LinkedIn Premium",
      "Real-time communication with Socket.io",
      "Image uploads with Multer and Cloudinary"
    ],
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Socket.io", "Multer", "Cloudinary"],
    repo: gh("LinkedIn-Clone-MERN-Major-Project"),
    image: "data/LinkedIn-Clone.webp"
  },
  {
    featured: true,
    title: "Wanderlust",
    cat: "Full-Stack Web Development",
    desc: "An Airbnb-style listings platform with secure sessions, validated property management, interactive maps and cloud image hosting, structured on clean MVC architecture.",
    features: [
      "Property listing management",
      "Passport.js authentication and sessions",
      "Flash messages and JOI validation",
      "MVC architecture",
      "MapTiler maps and Cloudinary images"
    ],
    tech: ["Node.js", "Express.js", "MongoDB Atlas", "EJS", "Bootstrap", "Cloudinary", "Passport.js", "MapTiler", "JOI"],
    repo: gh("Wanderlust-MERN-Stack-Airbnb-Clone"),
    image: "data/wanderlust.webp"
  },
  {
    title: "BrainBridge Learning Management System",
    cat: "Full-Stack Web Development (MERN)",
    desc: "A role-based Learning Management System: course catalog, enrollment, and separate student and instructor dashboards, backed by a REST API and MongoDB.",
    features: [
      "User authentication and role-based access control",
      "Course catalog, enrollment, and content management",
      "Interactive student and instructor dashboards",
      "RESTful API backend with MongoDB persistence"
    ],
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Tailwind CSS"],
    repo: gh("BrainBridge-LMS-MERN-Stack-Final-Project"),
    image: "data/lms.webp"
  },
  {
    title: "Student Dropout Prediction System",
    cat: "Artificial Intelligence / Machine Learning",
    desc: "A machine-learning early-warning system that flags students at risk of dropping out from academic, behavioral and personal indicators, and outputs a dropout probability and risk class. Built during my AI/ML internship.",
    tech: ["Python", "Logistic Regression", "Google Colab", "Scikit-learn"],
    note: "Prototype results: accuracy 81.55%, precision 67.47%, recall 41.83%, F1 51.64%, ROC-AUC 81.92%. Not deployed in production.",
    repo: gh("Student-Dropout-Risk-Prediction"),
    image: "data/dropout.webp"
  },
  {
    title: "Postify",
    cat: "Full-Stack Development",
    desc: "A full-stack social app covering CRUD, server-side rendering with EJS and clean Express routing.",
    tech: ["JavaScript", "Node.js", "Express.js", "EJS"],
    repo: gh("Postify-Full-Stack-Project"),
    image: "data/postify.webp"
  }
];

const SERVICES = [
  ["Full-Stack Web Apps", "Dashboards, marketplaces, social platforms and SaaS-style products with React, Node/Express and MongoDB, including auth and deployment.", ["React.js", "Node.js", "MongoDB"]],
  ["REST APIs & Backends", "Secure, well-structured APIs with authentication, validation, file uploads and real-time features via Socket.io.", ["Express.js", "JWT/Sessions", "Socket.io"]],
  ["AI / ML Features", "Predictive models, data preprocessing and scoring pipelines in Python that your product can actually use.", ["Python", "Scikit-learn", "Pandas"]],
  ["UI Implementation & Fixes", "Responsive, accessible interfaces from Figma or a rough idea, plus debugging and extending existing Node/React codebases.", ["Tailwind CSS", "Responsive", "Refactoring"]]
];

const EXPERIENCE = [
  { role: "Full-Stack Development Intern", org: "Demeta Technologies",
    desc: "Built responsive interfaces, integrated REST APIs and delivered full-stack features in a collaborative Git workflow." },
  { role: "AI & Machine Learning Intern", org: "Big Brains Learning",
    desc: "Built an end-to-end Student Dropout Prediction System in Python: data cleaning, feature engineering, a tuned Logistic Regression classifier and risk-tier output (ROC-AUC 0.82)." },
  { role: "MERN-Stack Developer (Intensive Training)", org: "Hunarmand Punjab",
    desc: "Built end-to-end MERN applications with authentication, REST APIs, responsive UIs and database integration." }
];

/* `image` = one path, or an array of paths, shown by the "View Certificate" lightbox.
   If the extension is wrong the lightbox automatically tries .jpg/.jpeg/.png/.webp. */
const CERTIFICATES = [
  {
    title: "Rector's Merit Award (2× Recipient)",
    issuer: "University of Management and Technology (UMT)",
    date: "2025 – 2026",
    desc: "Awarded twice for a perfect 4.00 SGPA.",
    skills: ["Academic Excellence", "Computer Science"],
    credentialId: "",
    url: "",
    image: ["data/certificates/rector-1.webp", "data/certificates/rector-2.webp"]
  },
  {
    title: "AI & Machine Learning Internship",
    issuer: "Big Brains Learning",
    date: "October-2026",
    desc: "Built a student dropout prediction system.",
    skills: ["Python", "Scikit-learn", "Machine Learning", "Google Colab"],
    credentialId: "BB-F1EA6E25B273",
    url: "https://bigbrainslearning.com/verify-certificate/BB-F1EA6E25B273",
    image: "data/certificates/ai-ml-internship.webp"
  },
  {
    title: "MERN-Stack Web Development Training",
    issuer: "Hunarmand Punjab",
    date: "June-2026",
    desc: "Intensive MERN training with end-to-end apps.",
    skills: ["MongoDB", "Express.js", "React.js", "Node.js", "REST APIs"],
    credentialId: "",
    url: "",
    image: "data/certificates/mern-hunarmand-punjab.webp"
  },
  {
    title: "Delta Full-Stack Web Development (MERN Stack)",
    issuer: "Apna College",
    date: "March-2026",
    desc: "Four-month MERN stack course.",
    skills: ["MongoDB", "Express.js", "React.js", "Node.js", "Tailwind CSS"],
    credentialId: "",
    url: "",
    image: "data/certificates/delta-mern-apna-college.webp"
  },
  {
    title: "Data Structures & Algorithms in C++",
    issuer: "Apna College",
    date: "October-2026",
    desc: "About 150 lectures of DSA in C++.",
    skills: ["C++", "Data Structures", "Algorithms", "Problem Solving"],
    credentialId: "",
    url: "",
    image: "data/certificates/dsa-cpp-apna-college.webp"
  },
  {
    title: "Web Development Internship",
    issuer: "Demeta Technologies",
    date: "August-2026",
    desc: "Full-stack internship: REST APIs and Git.",
    skills: ["Full-Stack Development", "REST APIs", "Git", "Responsive Design"],
    credentialId: "",
    url: "",
    image: "data/certificates/demeta-internship.webp"
  }
];

/* ==========================================================
   2. ICONS & TEMPLATE HELPERS
   ========================================================== */
const I = {
  github: '<svg class="i" viewBox="0 0 24 24"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>',
  linkedin: '<svg class="i" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>',
  leetcode: '<svg class="i" viewBox="0 0 24 24"><path d="M16.5 6.5 12 2 4.5 9.5a3.5 3.5 0 0 0 0 5L12 22l4.5-4.5"/><path d="M11 12h8.5"/></svg>',
  whatsapp: '<svg class="i" viewBox="0 0 24 24"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/></svg>',
  mail: '<svg class="i" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
  phone: '<svg class="i" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  copy: '<svg class="i" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  send: '<svg class="i" viewBox="0 0 24 24"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
  dl: '<svg class="i" viewBox="0 0 24 24"><path d="M12 3v12m0 0-4-4m4 4 4-4M4 21h16"/></svg>',
  eye: '<svg class="i" viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  ext: '<svg class="i" viewBox="0 0 24 24" style="width:16px;height:16px"><path d="M7 17 17 7M8 7h9v9"/></svg>'
};

const L = CONFIG.links;
const E = CONFIG.education;

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const chips = a => `<ul class="chips">${a.map(t => `<li class="chip">${esc(t)}</li>`).join("")}</ul>`;
const ext = (href, label, icon = "") => `<a href="${href}" target="_blank" rel="noopener noreferrer">${icon}${label}</a>`;

/* glass section head: eyebrow + h2 + optional lead (was added afterwards by enhance.js / premium.js) */
const secHead = (eyebrow, title, lead, style) =>
  `<div class="sec-head glass-panel"${style ? ` style="${style}"` : ""}>${eyebrow ? `<span class="eyebrow">${eyebrow}</span>` : ""}<h2>${title}</h2>${lead ? `<p class="lead">${lead}</p>` : ""}</div>`;

const socialItems = [
  { key: "github", label: "GitHub", href: L.github, external: true },
  { key: "linkedin", label: "LinkedIn", href: L.linkedin, external: true },
  ...(CONFIG.leetcodeUrl ? [{ key: "leetcode", label: "LeetCode", href: CONFIG.leetcodeUrl, external: true }] : []),
  ...(CONFIG.whatsapp ? [{ key: "whatsapp", label: "WhatsApp (+92 318 4637893)", href: `https://wa.me/${CONFIG.whatsapp.replace(/\D/g, "")}`, external: true }] : []),
  ...(CONFIG.email ? [{ key: "email", icon: "mail", label: `Email (${CONFIG.email})`, href: `mailto:${CONFIG.email}`, external: false }] : []),
  ...(CONFIG.phone ? [{ key: "phone", label: "Call (+92 318 4637893)", href: `tel:${CONFIG.phone.replace(/[^\d+]/g, "")}`, external: false }] : [])
];

const socials = `<div class="soc">${socialItems.map(item => `<a class="glass-btn ct-${item.key}" href="${item.href}"${item.external ? ' target="_blank" rel="noopener noreferrer"' : ""} aria-label="${esc(item.label)}" title="${esc(item.label)}">${I[item.icon || item.key]}</a>`).join("")}</div>`;

const card = p => `
<article class="card">
  <div class="shot" role="img" aria-label="${esc(p.title)} screenshot placeholder">
    ${p.image ? `<img loading="lazy" src="${p.image}" alt="${esc(p.title)} screenshot">` : esc(p.title)}
  </div>
  <div class="cb">
    <span class="cat">${esc(p.cat)}</span>
    <h3>${esc(p.title)}</h3>
    <p>${esc(p.desc)}</p>
    ${p.features ? `<ul class="f">${p.features.map(f => `<li>${esc(f)}</li>`).join("")}</ul>` : ""}
    ${chips(p.tech)}
    ${p.note ? `<p class="note">${esc(p.note)}</p>` : ""}
    ${p.repo ? `<div class="lnk">${ext(p.repo, "View on GitHub " + I.ext)}</div>` : ""}
  </div>
</article>`;

/* ---------- navigation + footer ---------- */
const NAV = [
  ["about", "About"], ["projects", "Projects"], ["experience", "Experience"], ["certificates", "Certificates"], ["contact", "Contact"]
];
const linksEl = document.getElementById("links");
if (linksEl) linksEl.innerHTML = NAV.map(([id, n]) => `<li><a href="#${id}" data-s="${id}">${n}</a></li>`).join("");

/* ---------- hero pieces ---------- */
const heroWords = CONFIG.name.trim().split(/\s+/)
  .map((w, i) => `<span class="hw-mask" aria-hidden="true"><span class="hw" style="--wi:${i}">${esc(w)}</span></span>`).join(" ");

/* portrait: one image that fades and de-blurs in (see .pf-media in style.css) */
const pfSrc = esc(CONFIG.profileImage || "data/profile.webp");

const tickerRow = ["React.js", "Node.js", "Express.js", "MongoDB", "Python", "C++", "Scikit-learn", "Socket.io", "Tailwind CSS", "Git & GitHub", "REST APIs", "Data Structures"]
  .map(t => `<span>${esc(t)}</span>`).join("");

/* ---------- compact glass skills ---------- */
const SK_META = {
  "Cloud Computing": ["#22d3ee", '<path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9Z"/>'],
  "Programming Languages": ["#60a5fa", '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>'],
  "Frontend": ["#c084fc", '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/>'],
  "Backend": ["#34d399", '<rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/>'],
  "Databases and Services": ["#fbbf24", '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/>'],
  "CS Fundamentals": ["#f472b6", '<circle cx="12" cy="12" r="3"/><path d="M12 2v4m0 12v4M2 12h4m12 0h4"/>'],
  "Tools": ["#38bdf8", '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>'],
  "AI and Machine Learning": ["#fb923c", '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3m6-3v3M9 20v3m6-3v3M20 9h3m-3 6h3M1 9h3m-3 6h3"/>']
};
const skillsHTML = (() => {
  const entries = Object.entries(SKILLS);
  const total = new Set(entries.flatMap(([, l]) => l)).size;
  const color = c => (SK_META[c] || ["#7db3ff"])[0];
  const tabs = [
    `<button type="button" class="sk-tab on" data-cat="all">All <span>${total}</span></button>`,
    ...entries.map(([c, l]) => `<button type="button" class="sk-tab" data-cat="${esc(c)}" style="--c:${color(c)}">${esc(c)} <span>${l.length}</span></button>`)
  ].join("");
  let n = 0;
  const groups = entries.map(([c, list]) => `
    <section class="sk-group anim" data-cat="${esc(c)}" style="--c:${color(c)}">
      <div class="sk-ghead">
        <span class="sk-gico" aria-hidden="true"><svg class="i" viewBox="0 0 24 24">${(SK_META[c] || [])[1] || ""}</svg></span>
        <h3>${esc(c)}</h3><em>${list.length}</em>
      </div>
      <ul class="sk-chips">${list.map(s => `<li class="sk-chip" style="--i:${n++}">${esc(s)}</li>`).join("")}</ul>
    </section>`).join("");
  return `<div class="sk-shell glass-panel">
    <div class="sk-tabs" id="skTabs" role="tablist" aria-label="Skill categories">${tabs}</div>
    <div class="sk-groups" id="skGroups">${groups}</div>
  </div>`;
})();

/* ==========================================================
   3. PAGE TEMPLATE
   ========================================================== */
const mainContainer = document.getElementById("main") || document.getElementById("app") || document.querySelector("main");
if (mainContainer) {
  mainContainer.innerHTML = `
<section id="intro"><iframe id="heroFrame" src="hero.html" title="Muhammad Tayyab Yahya, introduction"></iframe></section>

<div id="about">
<section id="home">
  <div class="wrap hero">
    <div class="hero-card glass-panel">
      <div class="hero-meta">
        <div class="hero-pill"><span class="pill-dot"></span>Available for freelance &amp; contract projects</div>
        <span class="hero-time" data-time></span>
      </div>
      <h2 class="about-me">About me</h2>
      <p class="hero-roles" aria-label="${esc(CONFIG.roles.join(", "))}">
        <span class="typed-text" id="typedRole">${esc(CONFIG.roles[0] || "")}</span><span class="typed-cursor" id="typedCursor" aria-hidden="true"></span>
      </p>
      <p class="hero-quote">${esc(CONFIG.punchline)}</p>
      ${socials}
    </div>
    <div class="photo-wrap" data-cursor>
      <div class="pf" id="heroPortrait">
        <div class="pf-frame">
          <div class="pf-media">
          <img src="${pfSrc}" alt="Portrait of ${esc(CONFIG.name)}" decoding="async" draggable="false"></div>
          <div class="pf-glow" aria-hidden="true"></div>
          <div class="pf-sheen" aria-hidden="true"></div>
          ${CONFIG.location ? `<small class="pf-tag"><span class="pf-dot" aria-hidden="true"></span>${esc(CONFIG.location)}</small>` : ""}
        </div>
      </div>
      <div class="hchip hc1"><i style="--c:#38bdf8"></i>MERN Stack</div>
      <div class="hchip hc2"><i style="--c:#fb923c"></i>AI / ML</div>
      <div class="hchip hc3"><i style="--c:#fbbf24"></i>${esc(CONFIG.leetcodeSolved)} LeetCode</div>
      <svg class="hbadge" viewBox="0 0 120 120" aria-hidden="true">
        <defs><path id="hbp" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"/></defs>
        <text><textPath href="#hbp" textLength="285">Full-Stack · AI/ML · Problem Solving · </textPath></text>
        <circle cx="60" cy="60" r="5"/>
      </svg>
    </div>
  </div>
  <div class="scroll" aria-hidden="true"></div>
  <div class="ticker" aria-hidden="true"><div class="ticker-track">${tickerRow}${tickerRow}</div></div>
</section>

<section id="about-body">
  <div class="wrap">
    ${secHead("01 — About", "Beyond the Code.", "Building ideas into intelligent digital experiences.")}
    <div class="about">
      <div class="ide-win glass-panel" aria-label="Developer profile summary in code editor">
        <div class="ide-bar">
          <div class="ide-left">
            <div class="ide-dots" aria-hidden="true"><span></span><span></span><span></span></div>
            <div class="ide-tab"><span class="ide-tab-badge">TS</span>tayyab.profile.ts</div>
          </div>
          <button type="button" class="ide-copy" id="copyIdeBtn" aria-label="Copy profile snippet">Copy</button>
        </div>
        <div class="ide-body" id="ideCodeBody">
          ${[
            '<span class="tk-c">// Turning theory into scalable software &amp; intelligent models</span>',
            '<span class="tk-k">const</span> <span class="tk-v">developer</span> <span class="tk-b">= {</span>',
            '  <span class="tk-p">name</span><span class="tk-b">:</span> <span class="tk-s">"Muhammad Tayyab Yahya"</span><span class="tk-b">,</span>',
            '  <span class="tk-p">education</span><span class="tk-b">:</span> <span class="tk-s">"BS Computer Science @ UMT, Lahore"</span><span class="tk-b">,</span>',
            '  <span class="tk-p">engineering</span><span class="tk-b">: [</span><span class="tk-s">"MERN Stack"</span><span class="tk-b">,</span> <span class="tk-s">"C++ / DSA"</span><span class="tk-b">,</span> <span class="tk-s">"REST APIs"</span><span class="tk-b">],</span>',
            '  <span class="tk-p">aiAndData</span><span class="tk-b">: [</span>',
            '    <span class="tk-s">"Machine Learning &amp; Predictive Modeling"</span><span class="tk-b">,</span>',
            '    <span class="tk-s">"Data Preprocessing &amp; Feature Engineering"</span><span class="tk-b">,</span>',
            '    <span class="tk-s">"End-to-End ML Pipelines (Python &amp; Scikit-learn)"</span>',
            '  <span class="tk-b">],</span>',
            '  <span class="tk-p">advocacy</span><span class="tk-b">: {</span>',
            '    <span class="tk-p">channel</span><span class="tk-b">:</span> <span class="tk-s">"@Tayyab-Yahya"</span><span class="tk-b">,</span>',
            '    <span class="tk-p">focus</span><span class="tk-b">:</span> <span class="tk-s">"Simplifying CS, AI/ML &amp; tech career paths"</span>',
            '  <span class="tk-b">},</span>',
            '  <span class="tk-p">northStar</span><span class="tk-b">:</span> <span class="tk-s">"AI/ML Engineer building impactful products"</span>',
            '<span class="tk-b">};</span>'
          ]
            .map((line, idx) => `<div class="ide-line"><span class="ln">${String(idx + 1).padStart(2, "0")}</span><span class="lc">${line}</span></div>`)
            .join("")}
        </div>
        <div class="ide-foot">
          <div class="ide-foot-group"><span><span class="ide-status-dot" aria-hidden="true"></span>main*</span><span>TypeScript</span></div>
          <div class="ide-foot-group"><span>UTF-8</span><span>Ln 16, Col 1</span></div>
        </div>
      </div>

      <div class="stats">
        ${CONFIG.stats.map(s => `<div class="stat glass-panel${s.wide ? " stat-wide" : ""}">
              ${s.tag ? `<span class="stat-tag">${esc(s.tag)}</span>` : ""}
              <b>${esc(s.value)}</b>
              <span>${esc(s.label)}</span>
            </div>`).join("")}
      </div>
    </div>
  </div>
</section>
</div>

<section id="skills">
  <div class="wrap">
    ${secHead("02 — Skills", "My Technical Arsenal.", "Technologies I work with and am learning, through projects and coursework.")}
    ${skillsHTML}
  </div>
</section>

<section id="projects">
  <div class="wrap">
    ${secHead("03 — Projects", "Things I’ve Built.", "A collection of projects through which I’ve explored software engineering, full-stack development, programming fundamentals, and artificial intelligence.")}
    <div class="feat">${PROJECTS.filter(p => p.featured).map(card).join("")}</div>
    <div class="grid">${PROJECTS.filter(p => !p.featured).map(card).join("")}</div>
    <div class="proj-cta glass-panel">
      <div>
        <h3>More work on GitHub.</h3>
        <p>Every repository in one place, pulled live from my GitHub account, so you can see how I code, not just what I show here.</p>
      </div>
      <a class="btn p" href="projects.html">View all projects ${I.ext}</a>
    </div>
  </div>
</section>

<section id="experience" class="alt">
  <div class="wrap">
    ${secHead("04 — Experience", "Experience &amp; Involvement.", "Internships and hands-on engineering work across full-stack and AI/ML.")}
    <div class="tl">
      ${EXPERIENCE.map(item => `
      <div class="ti">
        <div class="ti-card glass-panel">
          <h3>${esc(item.role)}</h3>
          <div class="m">${esc(item.org)}</div>
          <p>${esc(item.desc)}</p>
        </div>
      </div>`).join("")}
    </div>
  </div>
</section>

<section id="certificates">
  <div class="wrap">
    ${secHead("05 — Certificates", "Certificates &amp; Credentials.", "Verified internships, technical certifications, and academic honors earned along my journey.")}
    <div class="certs-grid">
      ${CERTIFICATES.map((c, i) => `
      <article class="cert-card">
        <button type="button" class="cert-view cert-shot" data-cert="${i}" aria-label="Enlarge ${esc(c.title)}">${[].concat(c.image).map(s => `<img loading="lazy" src="${s}" alt="${esc(c.title)} certificate">`).join("")}</button>
        <div class="cert-top">
          <span class="cert-issuer">${esc(c.issuer)}</span>
          ${c.date ? `<span class="cert-date">${esc(c.date)}</span>` : ""}
        </div>
        <h3>${esc(c.title)}</h3>
        <p>${esc(c.desc)}</p>
        ${c.skills ? chips(c.skills) : ""}
        ${(c.credentialId || c.url) ? `
        <div class="cert-foot">
          ${c.credentialId ? `<span class="cert-id">ID: ${esc(c.credentialId)}</span>` : "<span></span>"}
          ${c.url ? `<div class="lnk">${ext(c.url, "Verify Credential " + I.ext)}</div>` : ""}
        </div>` : ""}
      </article>`).join("")}
    </div>
    <p style="margin-top:24px">${ext(L.linkedin.replace(/\/$/, "") + "/details/certifications/", "View all licenses & certifications on LinkedIn " + I.ext)}</p>
  </div>
</section>

<section id="services"><div class="wrap">
${secHead("06 — Services", "What I can do for you.", "From first idea to a live product.")}
<div class="sv-grid">${[...SERVICES, ["Cloud Deployment", "Your app shipped and running on AWS, Azure or another cloud.", ["AWS", "Azure", "Hosting"]], ["Business Websites", "Fast, responsive websites that present your business clearly.", ["Landing pages", "Portfolios", "Responsive"]]].map(([t, d, tags], i) => `<article class="sv" style="--i:${i}"><h3>${t}</h3><p>${d}</p>${chips(tags)}</article>`).join("")}</div>
</div></section>

<section id="contact">
  <div class="wrap ct-grid">
    <div class="ct-info glass-panel">
      <span class="eyebrow">07 — Contact</span>
      <span class="ct-badge">Available for projects &amp; collaborations</span>
      <h2>Let’s build something.</h2>
      <p class="lead">Send a message and it lands in my inbox.</p>
      <div class="cta ct-links">
        ${[["linkedin", "LinkedIn"], ["github", "GitHub"]].map(([k, n]) => `<a class="btn glass-btn ct-btn ct-${k}" href="${L[k]}" target="_blank" rel="noopener noreferrer">${I[k]}<span>${n}</span></a>`).join("")}
        ${CONFIG.whatsapp ? `<a class="btn glass-btn ct-btn ct-whatsapp" href="https://wa.me/${CONFIG.whatsapp.replace(/\D/g, "")}" target="_blank" rel="noopener noreferrer">${I.whatsapp}<span>WhatsApp</span></a>` : ""}
        ${CONFIG.email ? `
        <div class="btn glass-btn ct-btn ct-email ct-email-group">
          <a class="ct-email-main" href="mailto:${CONFIG.email}">${I.mail}<span>${CONFIG.email}</span></a>
          <button type="button" class="ct-email-copy" id="copy" aria-label="Copy email address" title="Copy email">${I.copy}<span>Copy</span></button>
        </div>` : ""}
      </div>
    </div>

    <form class="ct-form" id="contactForm" novalidate>
      <input type="checkbox" name="botcheck" style="display:none" tabindex="-1" autocomplete="off">
      <div class="form-row">
        <div class="field">
          <label for="cName">Your Name</label>
          <input id="cName" name="name" type="text" placeholder="Ali Raza" required autocomplete="name">
        </div>
        <div class="field">
          <label for="cEmail">Your Email</label>
          <input id="cEmail" name="email" type="email" placeholder="ali@example.com" required autocomplete="email">
        </div>
      </div>
      <div class="field">
        <label for="cSubject">Topic / Role <span>Optional</span></label>
        <input id="cSubject" name="subject" type="text" placeholder="e.g., Full-Stack Project, Internship, Collaboration">
      </div>
      <div class="field">
        <label for="cMessage">Your Message <span id="charCount">0 chars</span></label>
        <textarea id="cMessage" name="message" placeholder="Tell me about your idea, project scope, timeline, or anything you'd like to discuss..." required></textarea>
      </div>
      <div class="form-foot">
        <span class="form-hint">Delivered directly to my inbox.</span>
        <button type="submit" class="btn p" id="sendBtn">${I.send}Send Message</button>
      </div>
      <div class="form-status" id="formStatus" role="status" aria-live="polite"></div>
    </form>
  </div>
</section>`;
}

/* ==========================================================
   4. BEHAVIOURS
   ========================================================== */
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(pointer: fine)").matches;

const hd = document.getElementById("hd");
const pg = document.getElementById("progress");
const tp = document.getElementById("top");
const lk = document.getElementById("links");
const bg = document.getElementById("burger");

/* cursor glow inside glass panels (all glass elements exist by now) */
const glassCards = document.querySelectorAll(".glass-panel, .glass-btn, .card, .cert-card, .met, .ct-form");
let pointerRaf = 0, pointerX = -9999, pointerY = -9999;
const updateGlassGlow = () => {
  pointerRaf = 0;
  // read every position first, then write, so layout is computed once
  Array.from(glassCards, el => [el, el.getBoundingClientRect()]).forEach(([el, rect]) => {
    if (rect.bottom < -300 || rect.top > innerHeight + 300 || rect.right < -300 || rect.left > innerWidth + 300) return;
    el.style.setProperty("--mx", `${pointerX - rect.left}px`);
    el.style.setProperty("--my", `${pointerY - rect.top}px`);
  });
};
addEventListener("scroll", () => {
  const y = scrollY;
  const h = document.documentElement.scrollHeight - innerHeight;
  hd.classList.toggle("s", y > 20);
  pg.style.width = "100%"; pg.style.transformOrigin = "0 0";
  pg.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
  tp.classList.toggle("v", y > 600);
  if (!pointerRaf && pointerX > -5000) pointerRaf = requestAnimationFrame(updateGlassGlow);
}, { passive: true });
addEventListener("pointermove", e => {
  pointerX = e.clientX;
  pointerY = e.clientY;
  if (!pointerRaf) pointerRaf = requestAnimationFrame(updateGlassGlow);
}, { passive: true });
/* (back-to-top click is handled in common.js) */

/* role typewriter */
(() => {
  const roles = Array.isArray(CONFIG.roles) ? CONFIG.roles.filter(Boolean) : [];
  const roleEl = document.getElementById("typedRole");
  const cursorEl = document.getElementById("typedCursor");
  if (!roles.length || !roleEl) return;
  let roleIdx = 0, charIdx = roles[0].length, isDeleting = true;
  const tick = () => {
    if (document.hidden) { setTimeout(tick, 400); return; }
    const current = roles[roleIdx];
    charIdx += isDeleting ? -1 : 1;
    roleEl.textContent = current.slice(0, charIdx);
    if (cursorEl) cursorEl.classList.add("is-typing");
    if (isDeleting && charIdx <= 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      if (cursorEl) cursorEl.classList.remove("is-typing");
      setTimeout(tick, 350);
    } else if (!isDeleting && charIdx >= current.length) {
      isDeleting = true;
      if (cursorEl) cursorEl.classList.remove("is-typing");
      setTimeout(tick, 1700);
    } else {
      setTimeout(tick, isDeleting ? 35 : 60);
    }
  };
  setTimeout(tick, 1700);
})();

/* mobile menu */
bg.onclick = () => bg.setAttribute("aria-expanded", String(lk.classList.toggle("open")));
lk.onclick = e => {
  if (e.target.closest("a")) lk.classList.remove("open");
  bg.setAttribute("aria-expanded", "false");
};

/* skills tabs */
(() => {
  const tabBar = document.getElementById("skTabs");
  const wrap = document.getElementById("skGroups");
  if (!tabBar || !wrap) return;
  tabBar.addEventListener("click", e => {
    const btn = e.target.closest(".sk-tab");
    if (!btn) return;
    const sel = btn.dataset.cat;
    tabBar.querySelectorAll(".sk-tab").forEach(t => t.classList.toggle("on", t === btn));
    wrap.classList.toggle("solo", sel !== "all");
    wrap.querySelectorAll(".sk-group").forEach(g => {
      const show = sel === "all" || g.dataset.cat === sel;
      g.hidden = !show;
      g.classList.remove("anim");
      void g.offsetWidth;            // restart chip animation
      if (show) g.classList.add("anim");
    });
  });
})();

/* active nav link */
const navObserver = new IntersectionObserver(es => {
  es.forEach(e => {
    if (e.isIntersecting) document.querySelectorAll(".links a").forEach(a => a.classList.toggle("on", a.dataset.s === e.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
["intro", "skills", "services", ...NAV.map(n => n[0])].forEach(id => { const s = document.getElementById(id); if (s) navObserver.observe(s); });

/* copy buttons */
const flash = async (btn, label, text) => {
  try { await navigator.clipboard.writeText(text); label.textContent = "Copied"; } catch (e) { label.textContent = "Failed"; }
  setTimeout(() => { label.textContent = "Copy"; }, 1800);
};
const cp = document.getElementById("copy");
if (cp) cp.onclick = () => flash(cp, cp.querySelector("span") || cp, CONFIG.email);
const copyIdeBtn = document.getElementById("copyIdeBtn");
const ideCodeBody = document.getElementById("ideCodeBody");
if (copyIdeBtn && ideCodeBody) {
  copyIdeBtn.onclick = () => flash(copyIdeBtn, copyIdeBtn, Array.from(ideCodeBody.querySelectorAll(".lc")).map(el => el.textContent).join("\n"));
}

/* contact form */
(() => {
  const form = document.getElementById("contactForm");
  const msgBox = document.getElementById("cMessage");
  const charCount = document.getElementById("charCount");
  const sendBtn = document.getElementById("sendBtn");
  const statusBox = document.getElementById("formStatus");
  if (!form || !msgBox || !charCount || !sendBtn || !statusBox) return;

  msgBox.addEventListener("input", () => { charCount.textContent = `${msgBox.value.length} chars`; });
  const showStatus = (type, text) => { statusBox.className = `form-status ${type}`; statusBox.textContent = text; };

  form.addEventListener("submit", async e => {
    e.preventDefault();
    const data = new FormData(form);
    if (data.get("botcheck")) return;
    const name = data.get("name").trim();
    const email = data.get("email").trim();
    const subject = data.get("subject").trim() || "Portfolio Inquiry";
    const message = data.get("message").trim();
    if (!name || !email || !message) { showStatus("err", "Please enter your name, email address, and message before sending."); return; }

    const key = CONFIG.contactFormKey.trim();
    if (!key) { showStatus("info", "Preview mode: Paste your free Web3Forms access key into CONFIG.contactFormKey in main.js to deliver messages straight to your inbox."); return; }

    const isCustomUrl = /^https?:\/\//i.test(key);
    const endpoint = isCustomUrl ? key : "https://api.web3forms.com/submit";
    const payload = isCustomUrl
      ? { name, email, subject, message }
      : { access_key: key, from_name: "Portfolio Contact Form", subject: `[Portfolio] ${subject} — from ${name}`, name, email, message };

    sendBtn.disabled = true;
    sendBtn.textContent = "Sending...";
    statusBox.className = "form-status";
    try {
      const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload) });
      const json = await res.json().catch(() => ({}));
      if (res.ok && (isCustomUrl || json.success)) {
        showStatus("ok", `Thanks, ${name}! Your message has been sent directly to my inbox.`);
        form.reset();
        charCount.textContent = "0 chars";
      } else {
        showStatus("err", json.message || "Could not send message right now. Please try again or reach out via LinkedIn.");
      }
    } catch (err) {
      showStatus("err", "Network error while sending. Please check your connection and try again.");
    } finally {
      sendBtn.disabled = false;
      sendBtn.innerHTML = `${I.send}Send Message`;
    }
  });
})();

/* ==========================================================
   5. PORTRAIT: scroll drift, mouse parallax, 3D tilt + spotlight
   ========================================================== */
(() => {
  const wrap = document.querySelector("#home .photo-wrap");
  const pf = document.getElementById("heroPortrait");
  if (!wrap || !pf || reduceMotion) return;

  const DRIFT = 24, PARALLAX = 10;
  let y = 0, raf = 0;
  const drift = () => {
    raf = 0;
    const r = wrap.getBoundingClientRect();
    const base = r.top - y;
    const p = Math.max(0, Math.min(1, (innerHeight - base) / (innerHeight + r.height)));
    y = DRIFT - p * DRIFT * 2;
    wrap.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
  };
  const req = () => { if (!raf) raf = requestAnimationFrame(drift); };
  addEventListener("scroll", req, { passive: true });
  addEventListener("resize", req, { passive: true });
  drift();

  if (!finePointer) return;
  wrap.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    const r = wrap.getBoundingClientRect();
    wrap.style.setProperty("--px", `${(-((e.clientX - r.left) / r.width - 0.5) * 2 * PARALLAX).toFixed(1)}px`);
    wrap.style.setProperty("--py", `${(-((e.clientY - r.top) / r.height - 0.5) * 2 * PARALLAX).toFixed(1)}px`);
  });
  wrap.addEventListener("pointerleave", () => { wrap.style.setProperty("--px", "0px"); wrap.style.setProperty("--py", "0px"); });

  let tr = 0, ev = null;
  pf.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    ev = e;
    pf.classList.add("is-tilting");
    if (tr) return;
    tr = requestAnimationFrame(() => {
      tr = 0;
      const r = pf.getBoundingClientRect();
      const x = (ev.clientX - r.left) / r.width, yy = (ev.clientY - r.top) / r.height;
      pf.style.setProperty("--rx", ((0.5 - yy) * 8).toFixed(2) + "deg");
      pf.style.setProperty("--ry", ((x - 0.5) * 8).toFixed(2) + "deg");
      pf.style.setProperty("--gx", (x * 100).toFixed(1) + "%");
      pf.style.setProperty("--gy", (yy * 100).toFixed(1) + "%");
    });
  }, { passive: true });
  pf.addEventListener("pointerleave", () => {
    pf.classList.remove("is-tilting");
    pf.style.setProperty("--rx", "0deg");
    pf.style.setProperty("--ry", "0deg");
  });
})();

/* ==========================================================
   6. SCROLL REVEAL + COUNT-UP NUMBERS
   ========================================================== */
(() => {
  if (reduceMotion || !("IntersectionObserver" in window)) return;

  const countUp = el => {
    const txt = el.textContent;
    const m = txt.match(/\d[\d,]*\.?\d*/);
    if (!m) return null;
    const raw = m[0];
    const target = parseFloat(raw.replace(/,/g, ""));
    const dec = (raw.split(".")[1] || "").length;
    const comma = raw.includes(",");
    const pre = txt.slice(0, m.index), post = txt.slice(m.index + raw.length);
    const fmt = v => pre + (comma
      ? v.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec })
      : v.toFixed(dec)) + post;
    el.textContent = fmt(0);
    return () => {
      const t0 = performance.now(), dur = 1400;
      const step = now => {
        const k = Math.min(1, (now - t0) / dur);
        el.textContent = fmt(target * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
  };

  document.documentElement.classList.add("rv-on");
  const counters = new Map();
  document.querySelectorAll(".stat:not(.stat-wide) b, .met b").forEach(b => { const run = countUp(b); if (run) counters.set(b, run); });

  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target;
      el.classList.add("in");
      el.querySelectorAll(".stat b, .met b").forEach(b => counters.get(b)?.());
      io.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

  document.querySelectorAll(".sec-head, .stat, .ide-win, .card, .cert-card, .ti, .edu-card, .two > div, .proj-cta, .ct-info, .ct-form, .sk-shell").forEach(el => {
    const sibs = [...el.parentElement.children].filter(c => c.matches(".stat, .card, .cert-card, .ti, .two > div"));
    el.style.setProperty("--rd", `${(Math.max(0, sibs.indexOf(el)) % 6) * 80}ms`);
    el.classList.add("rv");
    io.observe(el);
  });
})();

/* ==========================================================
   7. 3D TILT ON HOVER (mouse only)
   ========================================================== */
(() => {
  if (reduceMotion) return;
  const SEL = ".card, .cert-card, .stat, .sk-group, .ide-win, .edu-card";
  const maxAngle = el => (el.matches(".ide-win, .edu-card") ? 3 : el.matches(".sk-group") ? 6 : 3);
  let cur = null, raf = 0, last = null;
  const reset = el => { el.classList.remove("is-tilting"); el.style.transform = ""; };
  const apply = () => {
    raf = 0;
    if (!cur || !last) return;
    const r = cur.getBoundingClientRect();
    const px = (last.clientX - r.left) / r.width, py = (last.clientY - r.top) / r.height, m = maxAngle(cur);
    cur.style.transform = `perspective(900px) rotateX(${((0.5 - py) * 2 * m).toFixed(2)}deg) rotateY(${((px - 0.5) * 2 * m).toFixed(2)}deg) translateY(-4px) scale3d(1.02, 1.02, 1.02)`;
  };
  document.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    const el = e.target.closest ? e.target.closest(SEL) : null;
    if (el !== cur) {
      if (cur) reset(cur);
      cur = el;
      if (cur) cur.classList.add("is-tilting");
    }
    last = e;
    if (cur && !raf) raf = requestAnimationFrame(apply);
  }, { passive: true });
  const release = () => { if (cur) { reset(cur); cur = null; } };
  document.documentElement.addEventListener("pointerleave", release);
  addEventListener("scroll", release, { passive: true });
})();

/* ==========================================================
   8. CERTIFICATES: "View Certificate" lightbox
   ========================================================== */
(() => {
  const buttons = document.querySelectorAll("#certificates .cert-view");
  if (!buttons.length) return;

  const lb = document.createElement("div");
  lb.className = "lb";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.setAttribute("aria-label", "Certificate preview");
  lb.innerHTML = `
    <div class="lb-backdrop" data-close></div>
    <figure class="lb-panel">
      <button type="button" class="lb-close" data-close aria-label="Close preview">✕</button>
      <div class="lb-stage">
        <img class="lb-img" alt="">
        <p class="lb-msg">This certificate image isn’t available right now.</p>
        <button type="button" class="lb-nav lb-prev" aria-label="Previous picture">‹</button>
        <button type="button" class="lb-nav lb-next" aria-label="Next picture">›</button>
      </div>
      <figcaption class="lb-cap">
        <div><b class="lb-title"></b><span class="lb-sub"></span></div>
        <a class="lb-open-full" target="_blank" rel="noopener noreferrer">Open full size</a>
      </figcaption>
    </figure>`;
  document.body.appendChild(lb);

  const img = lb.querySelector(".lb-img");
  const title = lb.querySelector(".lb-title");
  const sub = lb.querySelector(".lb-sub");
  const full = lb.querySelector(".lb-open-full");
  let imgs = [], k = 0, meta = null, opener = null;

  /* tries the given path first, then the same name with other common extensions */
  const EXTS = [".jpg", ".jpeg", ".png", ".webp", ".JPG", ".JPEG", ".PNG"];
  const candidates = p => {
    if (!p) return [];
    const base = p.replace(/\.(jpe?g|png|webp)$/i, "");
    return [...new Set([p, ...EXTS.map(e => base + e)])];
  };

  const show = n => {
    k = (n + imgs.length) % imgs.length;
    lb.classList.remove("ready", "error");
    lb.classList.add("loading");
    const tries = candidates(imgs[k]);
    let t = 0;
    const next = () => {
      if (t >= tries.length) {
        lb.classList.remove("loading"); lb.classList.add("error");
        console.warn("Certificate image not found. Tried:", tries);
        return;
      }
      img.src = tries[t++];
    };
    img.onload = () => { lb.classList.remove("loading"); lb.classList.add("ready"); full.href = img.src; };
    img.onerror = next;
    img.alt = `${meta.title} certificate`;
    full.removeAttribute("href");
    sub.textContent = meta.issuer + (imgs.length > 1 ? `  ·  ${k + 1} / ${imgs.length}` : "");
    next();
  };
  const open = (c, list, trigger) => {
    meta = c; imgs = list; opener = trigger;
    title.textContent = c.title;
    lb.classList.toggle("single", imgs.length < 2);
    show(0);
    lb.classList.add("open");
    document.documentElement.classList.add("lb-open");
    lb.querySelector(".lb-close").focus();
  };
  const close = () => {
    lb.classList.remove("open");
    document.documentElement.classList.remove("lb-open");
    if (opener) opener.focus();
  };

  lb.addEventListener("click", e => {
    if (e.target.closest("[data-close]")) close();
    else if (e.target.closest(".lb-prev")) show(k - 1);
    else if (e.target.closest(".lb-next")) show(k + 1);
  });
  document.addEventListener("keydown", e => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft" && imgs.length > 1) show(k - 1);
    else if (e.key === "ArrowRight" && imgs.length > 1) show(k + 1);
    else if (e.key === "Tab") {
      const f = [...lb.querySelectorAll("button, a[href]")].filter(el => el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], lastEl = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
      else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
    }
  });

  buttons.forEach(btn => btn.addEventListener("click", () => {
    const c = CERTIFICATES[+btn.dataset.cert];
    if (!c) return;
    const list = [].concat(c.image || []);
    open(c, list.length ? list : [""], btn);
  }));
})();
