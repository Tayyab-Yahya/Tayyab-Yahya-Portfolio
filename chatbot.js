/* chatbot.js — portfolio assistant widget.
   Load AFTER script.js and enhance.js. It reads CONFIG, SKILLS, PROJECTS, EXPERIENCE, CERTIFICATES
   and SERVICES from script.js, so its answers always match what is on the page.

   Two modes:
   1. Built-in (default): answers instantly from your data, no server, no cost, nothing to configure.
   2. AI mode (optional): paste the URL of the Cloudflare Worker from worker.js into ENDPOINT and
      visitors get free-form AI answers. If the worker is down, it quietly falls back to mode 1. */
(() => {
  if (typeof CONFIG === "undefined") return;

  /* ---------- settings ---------- */
  const ENDPOINT = "https://portfolio-chatbot.htayyab009.workers.dev";       // e.g. "https://tayyab-chat.your-name.workers.dev"  (leave "" for built-in mode)
  const AVAILABLE = true;    // false → the assistant says you are not taking new projects right now

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(pointer: fine)").matches;

  /* ---------- data (all from script.js) ---------- */
  const SK = typeof SKILLS !== "undefined" ? SKILLS : {};
  const PR = typeof PROJECTS !== "undefined" ? PROJECTS : [];
  const EX = typeof EXPERIENCE !== "undefined" ? EXPERIENCE : [];
  const CE = typeof CERTIFICATES !== "undefined" ? CERTIFICATES : [];
  const SV = typeof SERVICES !== "undefined" ? SERVICES : [];
  const ED = CONFIG.education || {};
  const LK = CONFIG.links || {};
  const SHORT = (CONFIG.name || "Tayyab").split(/\s+/)[1] || CONFIG.name || "Tayyab";
  const MONO = CONFIG.monogram || SHORT.slice(0, 2).toUpperCase();

  /* ---------- small helpers ---------- */
  const el = (tag, cls, txt) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  };
  const escH = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const store = {
    get: k => { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) {} }
  };

  /* normalise text so keyword matching is forgiving: " what s his tech stack " */
  const norm = s => " " + String(s).toLowerCase().replace(/[^a-z0-9+#]+/g, " ").trim() + " ";
  const hit = (q, kw) => (kw.endsWith("*") ? q.includes(" " + kw.slice(0, -1)) : q.includes(" " + kw + " "));
  const hasAny = (q, list) => list.some(k => hit(q, k));
  const score = (q, kws) => kws.reduce((n, k) => n + (hit(q, k) ? (k.includes(" ") ? 2 : 1) : 0), 0);
  const list = a => a.join(", ");

  /* ---------- rich text (bold, links, emails) built with DOM nodes, never innerHTML ---------- */
  const RICH = /(\*\*[^*\n]+\*\*|https?:\/\/[^\s)<>]*[^\s)<>.,;!?]|[\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g;
  const fillRich = (node, text) => {
    String(text).split(RICH).forEach(part => {
      if (!part) return;
      if (/^\*\*[^*\n]+\*\*$/.test(part)) node.appendChild(el("strong", "", part.slice(2, -2)));
      else if (/^https?:\/\//.test(part)) {
        const a = el("a", "tc-a", part.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""));
        a.href = part; a.target = "_blank"; a.rel = "noopener noreferrer";
        node.appendChild(a);
      } else if (/^[\w.+-]+@[\w-]+(?:\.[\w-]+)+$/.test(part)) {
        const a = el("a", "tc-a", part);
        a.href = "mailto:" + part;
        node.appendChild(a);
      } else node.appendChild(document.createTextNode(part));
    });
  };
  const mkLink = (label, href) => {
    const a = el("a", "tc-link", label);
    a.href = href;
    if (/^https?:/i.test(href)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    if (/\.pdf$/i.test(href)) a.setAttribute("download", "");
    return a;
  };

  /* ==========================================================
     KNOWLEDGE: skills, projects
     ========================================================== */
  const keysOf = name => {
    const n = norm(name).trim();
    return [...new Set([n, n.replace(/ js$/, ""), n.replace(/ css$/, "")])].filter(k => k.length > 1);
  };
  const skillMap = new Map();                     // "React.js" -> { name, cats: [...], keys: [...] }
  Object.entries(SK).forEach(([cat, items]) => items.forEach(name => {
    if (!skillMap.has(name)) skillMap.set(name, { name, cats: [], keys: keysOf(name) });
    skillMap.get(name).cats.push(cat);
  }));
  const findSkills = q => [...skillMap.values()].filter(s => s.keys.some(k => q.includes(" " + k + " ")));

  // extra names visitors use for a project; the first word of a title also works ("wanderlust", "postify")
  const PROJECT_ALIASES = {
    linkedin: ["linkedin clone", "linkedin project"],
    wanderlust: ["airbnb"],
    brainbridge: ["brain bridge", "lms", "learning management"],
    dropout: ["dropout", "early warning", "risk prediction"]
  };
  const projKeys = p => {
    const t = norm(p.title).trim();
    const keys = new Set([t]);
    const fw = t.split(" ")[0];
    if (!["linkedin", "student"].includes(fw)) keys.add(fw);     // "linkedin" alone means the profile link
    Object.entries(PROJECT_ALIASES).forEach(([k, arr]) => { if (t.includes(k)) arr.forEach(a => keys.add(a)); });
    return [...keys];
  };
  const PK = PR.map(p => ({ p, keys: projKeys(p) }));
  const projectsUsing = names => {
    const wanted = new Set(names.flatMap(n => keysOf(n)));
    return PR.filter(p => (p.tech || []).some(t => keysOf(t).some(k => wanted.has(k))));
  };

  const CORE = ["React.js", "Node.js", "Express.js", "MongoDB", "Python", "Scikit-learn"].filter(s => skillMap.has(s));
  const internCount = EX.filter(e => /intern/i.test(e.role)).length;
  const semester = String(ED.semester || "").replace(/\s*\(.*\)\s*$/, "").replace(/^currently in\s+/i, "");

  /* ==========================================================
     ANSWER ENGINE (built-in mode)
     ========================================================== */
  const A = (text, links, next) => ({ text, links: links && links.length ? links : null, next: next || null });

  const DEFAULT_CHIPS = ["What can he build for me?", "Show his projects", "What’s his tech stack?", "Where has he worked?", "How can I contact him?"];
  const CONTACT_LINKS = () => {
    const out = [];
    if (CONFIG.email) out.push(["Email", "mailto:" + CONFIG.email]);
    if (CONFIG.whatsapp) out.push(["WhatsApp", "https://wa.me/" + String(CONFIG.whatsapp).replace(/\D/g, "")]);
    if (LK.linkedin) out.push(["LinkedIn", LK.linkedin]);
    if (LK.github) out.push(["GitHub", LK.github]);
    out.push(["Contact form", "#contact"]);
    return out;
  };

  const aboutText = () => [
    `**${CONFIG.name}** is a ${(CONFIG.roles || []).slice(0, 2).join(" and ")} based in ${CONFIG.location}.`,
    ED.degree ? `He is pursuing a ${ED.degree}${ED.cgpa ? ` (CGPA ${ED.cgpa})` : ""} at ${String(ED.institution || "").replace(/\.$/, "")}.` : "",
    `He has built ${PR.length} full-stack and AI projects${internCount ? `, completed ${internCount} internships` : ""}${CONFIG.leetcodeSolved ? ` and solved ${CONFIG.leetcodeSolved} LeetCode problems` : ""}.`,
    AVAILABLE ? "He is open to freelance and contract work." : ""
  ].filter(Boolean).join(" ");

  const R = {
    greet: () => A(`Hi! 👋 I’m ${SHORT}’s portfolio assistant. Ask me about his projects, skills, experience, or what he can build for you.`, null, DEFAULT_CHIPS),
    thanks: () => A(`Happy to help! Anything else you’d like to know about ${SHORT}’s work?`, null, DEFAULT_CHIPS),
    bye: () => A(`Thanks for stopping by! If you’d like to work together, you can reach ${SHORT} at ${CONFIG.email}.`, CONTACT_LINKS()),

    whoareyou: () => A(
      `I’m ${SHORT}’s portfolio assistant, ${ENDPOINT ? "an AI that answers" : "an automated helper that answers"} questions using the information on this site.\n\n${aboutText()}`,
      null, DEFAULT_CHIPS),

    about: () => A(aboutText(), null, ["Show his projects", "What’s his tech stack?", "Is he available for hire?"]),

    hire: () => {
      const svc = SV.map(s => `• ${s[0]}`).join("\n");
      const intro = AVAILABLE
        ? `${SHORT} is currently open to freelance and contract projects.`
        : `${SHORT} isn’t taking on new projects right now, but you’re welcome to get in touch.`;
      return A(
        `${intro}${svc ? `\n\nWhat he can build:\n${svc}` : ""}\n\nPricing and timelines depend on the scope, so the quickest route is to send your requirements through the contact form or by email and he’ll follow up.`,
        CONTACT_LINKS(), ["Show his projects", "What’s his tech stack?", "Why hire him?"]);
    },

    whyhire: () => A(
      `Why teams work with ${SHORT}:\n` +
      `• Complete delivery: ${PR.length} full-stack and AI projects with authentication, REST APIs, real-time features and cloud media handling.\n` +
      `• Applied AI/ML: a machine-learning dropout-risk model built during his AI/ML internship.\n` +
      `• Strong fundamentals: ${ED.cgpa ? `${ED.cgpa} CGPA` : "a BS in Computer Science"}${CONFIG.leetcodeSolved ? ` and ${CONFIG.leetcodeSolved} LeetCode problems solved` : ""}.\n` +
      `• Hands-on experience: ${EX.map(e => e.role).slice(0, 3).join("; ")}.`,
      CONTACT_LINKS(), ["Show his projects", "Where has he worked?", "How can I contact him?"]),

    years: () => A(
      `${SHORT} doesn’t list a years-of-experience figure. He is a ${ED.degree || "Computer Science"} student${semester ? ` (currently in his ${semester})` : ""} who has completed ${internCount || "several"} internships plus intensive MERN training and built ${PR.length} projects. The quickest way to judge his level is to look at the projects and GitHub.`,
      [["Projects", "#projects"], ["GitHub", LK.github]].filter(l => l[1]), ["Show his projects", "Where has he worked?", "Is he available for hire?"]),

    projects: () => A(
      `${SHORT} has built ${PR.length} main projects:\n${PR.map(p => `• **${p.title}** (${p.cat})`).join("\n")}\n\nAsk me about any of them, or browse every repository on GitHub.`,
      [["All projects (live from GitHub)", "projects.html"], ["GitHub", LK.github]].filter(l => l[1]),
      PR.slice(0, 3).map(p => `About ${p.title.split(" ").slice(0, 2).join(" ")}`)),

    project: p => {
      const feats = (p.features || []).slice(0, 3);
      return A(
        `**${p.title}** (${p.cat})\n${p.desc}` +
        (feats.length ? `\n\nHighlights: ${feats.join("; ")}.` : "") +
        `\n\nBuilt with: ${list(p.tech || [])}.` +
        (p.note ? `\n\nNote: ${p.note}` : ""),
        p.repo ? [["View on GitHub", p.repo]] : null,
        ["Show his projects", "What’s his tech stack?", "Is he available for hire?"]);
    },

    projectsUsing: ents => {
      const names = ents.map(s => s.name);
      const found = projectsUsing(names);
      const label = list(names);
      if (!found.length) {
        return A(`None of ${SHORT}’s showcased projects list ${label} directly, but it is part of his skill set. Here are all his projects if you’d like to look.`,
          [["Projects", "#projects"]], ["Show his projects", "What’s his tech stack?"]);
      }
      return A(`${SHORT} used ${label} in:\n${found.map(p => `• **${p.title}**`).join("\n")}`,
        null, found.slice(0, 3).map(p => `About ${p.title.split(" ").slice(0, 2).join(" ")}`));
    },

    skills: () => {
      const rows = Object.entries(SK).map(([cat, items]) => `• ${cat} (${items.length}): ${list(items.slice(0, 5))}${items.length > 5 ? "…" : ""}`);
      return A(
        `${SHORT}’s core stack: ${list(CORE)}.\n\n${rows.join("\n")}\n\nAsk about a category (for example “frontend skills”) or a specific technology.`,
        [["About section", "#about"]], ["Frontend skills", "Backend skills", "AI and ML skills"]);
    },

    cat: cat => {
      const items = SK[cat] || [];
      let extra = "";
      if (/AI|Machine/i.test(cat)) {
        const ml = PR.filter(p => /machine learning|artificial/i.test(p.cat));
        if (ml.length) extra = `\n\nHe applied this in: ${ml.map(p => p.title).join(", ")}.`;
      }
      return A(`**${cat}** (${items.length}): ${list(items)}.${extra}`, [["About section", "#about"]], ["Show his projects", "What’s his tech stack?", "Is he available for hire?"]);
    },

    skill: ents => {
      const shown = ents.slice(0, 4);
      const line = s => {
        const used = projectsUsing([s.name]).map(p => p.title);
        return { s, used };
      };
      if (shown.length === 1) {
        const { s, used } = line(shown[0]);
        return A(
          `Yes. **${s.name}** is part of ${SHORT}’s ${s.cats.join(" and ")} skills.` +
          (used.length ? ` He has used it in: ${list(used)}.` : ` It is a listed skill, though it isn’t tied to one of his showcased projects.`),
          [["About section", "#about"]], ["Show his projects", "What’s his tech stack?", "Is he available for hire?"]);
      }
      return A(
        `Yes, all of these are in ${SHORT}’s skill set:\n` +
        shown.map(x => { const { s, used } = line(x); return `• **${s.name}**${used.length ? `: ${list(used)}` : " (listed skill)"}`; }).join("\n"),
        [["About section", "#about"]], ["Show his projects", "What’s his tech stack?", "Is he available for hire?"]);
    },

    unknownSkill: name => A(
      `${name} isn’t in ${SHORT}’s listed skills, so I won’t claim it. His core stack is ${list(CORE)}. If your project needs ${name}, describe it through the contact form and he’ll tell you honestly whether it’s a good fit.`,
      CONTACT_LINKS(), ["What’s his tech stack?", "Show his projects", "Is he available for hire?"]),

    experience: () => A(
      EX.map(e => `• **${e.role}**, ${e.org}\n  ${e.desc}`).join("\n\n"),
      [["Experience section", "#experience"]], ["Show his certificates", "Show his projects", "Is he available for hire?"]),

    certs: () => {
      const verify = CE.filter(c => c.url).map(c => [`Verify: ${c.issuer}`, c.url]);
      return A(
        `${SHORT} holds ${CE.length} credentials:\n${CE.map(c => `• ${c.title}, ${c.issuer}${c.date ? ` (${c.date})` : ""}`).join("\n")}\n\nEach one has a “View Certificate” button in the Certificates section.`,
        [["Certificates section", "#certificates"], ...verify], ["Where has he worked?", "Education & CGPA", "Show his projects"]);
    },

    education: () => {
      const lines = [`**${ED.degree}** at ${String(ED.institution || "").replace(/\.$/, "")}.`];
      if (ED.cgpa) lines.push(`CGPA: ${ED.cgpa}${semester ? `, currently in his ${semester}` : ""}.`);
      if (ED.perfectSgpa) lines.push(`${ED.perfectSgpa} semesters with a perfect 4.00 SGPA${ED.rectorAwards ? `, and ${ED.rectorAwards} Rector’s Merit Awards` : ""}.`);
      if (ED.note) lines.push(ED.note);
      return A(lines.join("\n"), [["About section", "#about"]], ["LeetCode & DSA", "Show his certificates", "What is he learning now?"]);
    },

    leetcode: () => A(
      `${SHORT} has solved ${CONFIG.leetcodeSolved || "many"} LeetCode problems and practises data structures and algorithms regularly. He also completed a C++ Data Structures & Algorithms course.`,
      [CONFIG.leetcodeUrl && ["LeetCode profile", CONFIG.leetcodeUrl], LK.github && ["GitHub", LK.github]].filter(Boolean),
      ["Education & CGPA", "Show his projects", "Why hire him?"]),

    learning: () => {
      const L = CONFIG.learning || {};
      return A(
        `${L.inProgress && L.inProgress.length ? `Currently learning: ${list(L.inProgress)}.` : ""}` +
        `${L.completed && L.completed.length ? `\n\nCompleted so far:\n${L.completed.map(c => `• ${c[0]} (${c[1]})`).join("\n")}` : ""}`,
        [["About section", "#about"]], ["Show his certificates", "Show his projects", "Is he available for hire?"]);
    },

    contact: () => A(
      `You can reach ${SHORT} at ${CONFIG.email}${CONFIG.phone ? `, by phone or WhatsApp on ${CONFIG.phone}` : ""}, or send a message through the contact form at the bottom of the page.`,
      CONTACT_LINKS(), ["Download resume", "Is he available for hire?", "Show his projects"]),

    resume: () => A(
      `Here’s ${SHORT}’s résumé as a PDF.`,
      CONFIG.resumeUrl ? [["Download résumé", CONFIG.resumeUrl], ...CONTACT_LINKS().slice(0, 1)] : CONTACT_LINKS(),
      ["Show his projects", "Where has he worked?", "How can I contact him?"]),

    content: () => A(`${SHORT} creates technical content that explains Computer Science, AI/ML and career topics for students and developers.`,
      null, ["Show his projects", "Why hire him?", "How can I contact him?"]),

    location: () => A(
      `${SHORT} is based in ${CONFIG.location}. To discuss how to work together, send your requirements through the contact form or by email.`,
      CONTACT_LINKS(), ["Is he available for hire?", "Show his projects"]),

    fallback: () => A(
      `I don’t have a reliable answer to that from ${SHORT}’s portfolio information. I can tell you about his projects, skills, experience, certificates, education or availability, or you can ask him directly.`,
      CONTACT_LINKS(), DEFAULT_CHIPS)
  };

  /* keyword table: [intent, keywords]. "word*" matches any word starting with it. Phrases score double. */
  const INTENTS = [
    ["whoareyou", ["who are you", "what are you", "are you a bot", "are you ai", "are you real", "are you human", "are you chatgpt", "are you claude", "your name"]],
    ["about", ["who is", "introduce", "introduction", "summary", "overview", "background", "bio", "yourself", "himself", "describe", "profile", "name", "tell me about tayyab", "tell me about him", "tell me about you", "tell me more", "about tayyab", "about him", "about you", "what do you do", "what does he do"]],
    ["hire", ["hire", "hiring", "available", "availability", "freelance", "contract", "services", "service", "pricing", "price", "cost", "budget", "quote", "charge", "charges", "fee", "fees", "rates", "hourly", "timeline", "deadline", "turnaround", "open to", "what can he build", "what can you build", "can you build", "can he build", "build me", "build for me", "need a", "looking for", "help me", "work with you", "work with him", "work together", "collaborate", "collaboration", "how long does", "delivery time"]],
    ["whyhire", ["why hire", "why should", "why you", "why him", "strength*", "unique", "stand out", "advantage", "good fit", "qualif*", "convince", "best developer", "worth hiring", "should i hire", "should we hire"]],
    ["years", ["years", "how many years", "how long", "experience level", "how experienced", "seniority", "senior", "junior", "fresher", "how much experience"]],
    ["projects", ["project*", "built", "portfolio", "samples", "examples", "demo", "clone", "repo*", "applications", "apps", "showcase", "featured", "source code", "his work", "your work", "past work", "previous work", "see his work"]],
    ["skills", ["mern", "skill*", "stack", "technolog*", "tech", "expertise", "tech stack", "frameworks", "libraries", "capabilities"]],
    ["experience", ["experience", "intern*", "job", "jobs", "employ*", "company", "companies", "worked", "work history", "career", "roles", "position*", "professional", "trainee", "work experience"]],
    ["certs", ["certificate*", "certification*", "credential*", "course*", "award*", "badge", "verify", "verification", "rector*", "training", "licenses"]],
    ["education", ["education", "degree", "university", "umt", "gpa", "cgpa", "grade*", "semester", "academic*", "study*", "student", "college", "major", "transcript", "sgpa", "marks"]],
    ["leetcode", ["leetcode", "dsa", "algorithm*", "competitive", "problem solving", "data structures", "contest*", "competitive programming", "coding challenges"]],
    ["learning", ["learning", "learn", "in progress", "roadmap", "upskilling", "exploring", "currently learning", "next step"]],
    ["content", ["content", "creator", "followers", "audience", "community", "teach*", "tutorial*", "youtube", "blog", "social media"]],
    ["resume", ["resume", "cv", "curriculum", "r sum"]],
    ["contact", ["contact", "email", "mail", "phone", "call", "whatsapp", "linkedin", "github", "reach", "message", "connect", "number", "socials", "social", "get in touch", "talk to", "speak to", "dm"]],
    ["location", ["location", "based", "lahore", "pakistan", "timezone", "time zone", "country", "city", "relocate", "where is he", "where are you", "where do you", "where does he"]]
  ];
  const CAT_KWS = {
    "Programming Languages": ["language*", "coding languages"],
    "Frontend": ["frontend", "front end", "client side", "user interface"],
    "Backend": ["backend", "back end", "server side", "api", "apis"],
    "Databases and Services": ["database*", "db", "data storage"],
    "CS Fundamentals": ["fundamentals", "computer science", "cs"],
    "Tools": ["tools", "tooling", "dev tools"],
    "AI and Machine Learning": ["ai", "ml", "machine learning", "artificial intelligence", "data science", "deep learning"]
  };
  const GREET = ["hi", "hello", "hey", "hii", "yo", "sup", "salam", "assalam o alaikum", "assalamualaikum", "good morning", "good afternoon", "good evening"];
  const THANKS = ["thanks", "thank you", "thx", "thanks a lot", "appreciate it", "cheers", "great", "awesome", "cool", "nice", "perfect", "got it"];
  const BYE = ["bye", "goodbye", "see you", "see ya", "cya", "good night", "take care"];

  const bestIntent = q => {
    let best = { id: null, score: 0 };
    INTENTS.forEach(([id, kws]) => { const s = score(q, kws); if (s > best.score) best = { id, score: s }; });
    Object.entries(CAT_KWS).forEach(([cat, kws]) => {
      if (!SK[cat]) return;
      const s = score(q, kws);
      if (s > best.score) best = { id: "cat", cat, score: s };
    });
    return best;
  };
  const catIn = q => Object.keys(CAT_KWS).find(cat => SK[cat] && score(q, CAT_KWS[cat]) > 0);

  // "do you know angular?" → pulls out "angular" so we can say honestly that it isn't listed
  const unknownSkill = q => {
    const m = q.match(/ (?:know|use|uses|using|used|experience with|experience in|familiar with|work with|works with|working with|proficient in|skilled in|good at|expert in|expertise in|comfortable with) (?:any |the |in |with )?([a-z0-9+# ]{2,30}?) $/);
    if (!m) return "";
    const name = m[1].trim();
    return name && name.split(" ").length <= 3 && !/^(him|he|you|tayyab|it|that|this|what|how|about)$/.test(name) ? name : "";
  };

  // technologies visitors often ask about that are NOT in the skills data: the assistant must say so, not guess
  const NOT_LISTED = ["mobile", "flutter", "react native", "android", "ios", "swift", "kotlin", "java", "php", "laravel", "django", "flask", "angular", "vue", "svelte", "nextjs", "nuxt", "wordpress", "shopify", "unity", "c#", "dotnet", "ruby", "rails", "golang", "rust", "docker", "kubernetes", "aws", "azure", "gcp", "firebase", "graphql", "typescript", "redis", "postgresql", "postgres", "tensorflow", "pytorch", "keras", "opencv", "nlp", "llm", "langchain"];
  const PRETTY = { mobile: "Mobile app development", aws: "AWS", ios: "iOS", gcp: "GCP", nlp: "NLP", llm: "LLM", php: "PHP", graphql: "GraphQL", typescript: "TypeScript", pytorch: "PyTorch", tensorflow: "TensorFlow", opencv: "OpenCV", postgresql: "PostgreSQL", nextjs: "Next.js", dotnet: ".NET", langchain: "LangChain" };
  const pretty = n => PRETTY[n] || n.replace(/\b\w/g, c => c.toUpperCase());

  const SKILL_CUE = /\b(know|knows|use|uses|using|used|experience|experienced|familiar|proficient|skilled|good at|expert|expertise|comfortable|work with|works with|working with|worked with)\b/;

  const answer = raw => {
    const q = norm(raw);
    const words = q.trim().split(/\s+/).length;
    if (words <= 4) {
      if (hasAny(q, GREET)) return R.greet();
      if (hasAny(q, THANKS)) return R.thanks();
      if (hasAny(q, BYE)) return R.bye();
    }
    const pm = PK.find(x => x.keys.some(k => q.includes(" " + k + " ")));
    if (pm) return R.project(pm.p);

    const ents = findSkills(q);
    const unlisted = !ents.length && NOT_LISTED.find(t => q.includes(" " + t + " "));
    if (unlisted) return R.unknownSkill(pretty(unlisted));
    const best = bestIntent(q);
    if (ents.length && best.id === "projects") return R.projectsUsing(ents);
    if (ents.length && (best.score === 0 || SKILL_CUE.test(q))) return R.skill(ents);
    if (best.id === "skills") { const c = catIn(q); return c ? R.cat(c) : R.skills(); }
    if (best.id === "cat") return R.cat(best.cat);
    if (best.id) return R[best.id]();
    const unk = unknownSkill(q);
    return unk ? R.unknownSkill(pretty(unk)) : R.fallback();
  };

  /* ==========================================================
     AI MODE: the context sent with each request (single source of truth = your data)
     ========================================================== */
  const CONTEXT = (() => {
    const out = [];
    const add = (h, v) => { if (v && String(v).trim()) out.push(`${h}: ${v}`); };
    add("Name", CONFIG.name);
    add("Roles", (CONFIG.roles || []).join("; "));
    add("Location", CONFIG.location);
    add("Availability", AVAILABLE ? "Open to freelance and contract projects" : "Not taking new projects right now");
    add("Email", CONFIG.email);
    add("Phone/WhatsApp", CONFIG.phone);
    add("LinkedIn", LK.linkedin);
    add("GitHub", LK.github);
    add("LeetCode", CONFIG.leetcodeUrl);
    add("About", (CONFIG.about || []).join(" "));
    add("LeetCode problems solved", CONFIG.leetcodeSolved);
    out.push("\nEDUCATION");
    add("Degree", ED.degree); add("Institution", ED.institution); add("CGPA", ED.cgpa); add("Semester", ED.semester);
    add("Perfect 4.00 SGPA semesters", ED.perfectSgpa); add("Rector's Merit Awards", ED.rectorAwards); add("Note", ED.note);
    out.push("\nSKILLS");
    Object.entries(SK).forEach(([c, items]) => add(c, list(items)));
    out.push("\nPROJECTS");
    PR.forEach(p => {
      out.push(`- ${p.title} (${p.cat}): ${p.desc}`);
      if (p.features) out.push(`  Features: ${p.features.join("; ")}`);
      if (p.tech) out.push(`  Tech: ${list(p.tech)}`);
      if (p.note) out.push(`  Note: ${p.note}`);
      if (p.repo) out.push(`  Repo: ${p.repo}`);
    });
    out.push("\nEXPERIENCE");
    EX.forEach(e => out.push(`- ${e.role}, ${e.org}: ${e.desc}`));
    out.push("\nCERTIFICATES");
    CE.forEach(c => out.push(`- ${c.title}, ${c.issuer}${c.date ? ` (${c.date})` : ""}${c.url ? ` verify: ${c.url}` : ""}`));
    out.push("\nSERVICES");
    SV.forEach(s => out.push(`- ${s[0]}: ${s[1]}`));
    if (CONFIG.learning) {
      out.push("\nLEARNING");
      add("In progress", list(CONFIG.learning.inProgress || []));
      add("Completed", (CONFIG.learning.completed || []).map(c => `${c[0]} (${c[1]})`).join("; "));
    }
    return out.join("\n").slice(0, 12000);
  })();

  let history = [];       // [{ role: "user" | "assistant", content }]

  const askModel = async () => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 20000);
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.slice(-8), context: CONTEXT }),
        signal: ctrl.signal
      });
      if (!res.ok) throw new Error("bad status");
      const data = await res.json();
      if (!data || !data.reply) throw new Error("empty reply");
      return String(data.reply).slice(0, 1500);
    } finally {
      clearTimeout(timer);
    }
  };

  /* ==========================================================
     UI
     ========================================================== */
  const ICON_CHAT = '<svg class="i tc-i-chat" viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M9 9h.01M12 9h.01M15 9h.01"/></svg>';
  const ICON_X = '<svg class="i tc-i-x" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg>';
  const ICON_SEND = '<svg class="i" viewBox="0 0 24 24"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>';
  const ICON_RESET = '<svg class="i" viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>';

  const host = document.createElement("div");
  host.id = "tcRoot";
  host.innerHTML = `
    <button type="button" class="tc-launch" id="tcLaunch" aria-label="Chat with ${escH(SHORT)}’s assistant" aria-expanded="false" aria-controls="tcPanel">${ICON_CHAT}${ICON_X}</button>
    <div class="tc-nudge" id="tcNudge" aria-hidden="true">Ask me about ${escH(SHORT)} 👋</div>
    <section class="tc-panel" id="tcPanel" role="dialog" aria-label="Chat with ${escH(SHORT)}’s assistant">
      <header class="tc-head">
        <span class="tc-avatar" aria-hidden="true">${escH(MONO)}</span>
        <div class="tc-title"><b>${escH(SHORT)}’s Assistant</b><small><i class="tc-dot"></i>Online</small></div>
        <button type="button" class="tc-hbtn" id="tcReset" aria-label="Start a new chat" title="New chat">${ICON_RESET}</button>
        <button type="button" class="tc-hbtn" id="tcClose" aria-label="Close chat">${ICON_X.replace(' tc-i-x', "")}</button>
      </header>
      <div class="tc-list" id="tcList" role="log" aria-live="polite" data-lenis-prevent></div>
      <form class="tc-form" id="tcForm" autocomplete="off">
        <input class="tc-in" id="tcIn" type="text" maxlength="300" placeholder="Ask about projects, skills, hiring…" aria-label="Your question">
        <button type="submit" class="tc-send" id="tcSend" aria-label="Send question">${ICON_SEND}</button>
      </form>
    </section>`;
  document.body.appendChild(host);

  const $ = id => host.querySelector("#" + id);
  const launch = $("tcLaunch"), nudge = $("tcNudge"), panel = $("tcPanel"), box = $("tcList");
  const form = $("tcForm"), input = $("tcIn"), sendBtn = $("tcSend");

  let log = [];
  try { log = JSON.parse(store.get("tcLog") || "[]"); if (!Array.isArray(log)) log = []; } catch (e) { log = []; }
  const saveLog = () => store.set("tcLog", JSON.stringify(log.slice(-30)));

  const toBottom = () => box.scrollTo({ top: box.scrollHeight, behavior: reduce ? "auto" : "smooth" });

  const clearChips = () => box.querySelectorAll(".tc-chips").forEach(n => n.remove());
  const showChips = labels => {
    clearChips();
    if (!labels || !labels.length) return;
    const row = el("div", "tc-chips");
    labels.forEach(t => {
      const b = el("button", "tc-chip", t);
      b.type = "button";
      b.addEventListener("click", () => send(t));
      row.appendChild(b);
    });
    box.appendChild(row);
    toBottom();
  };

  const addMsg = (role, text, links, persist = true) => {
    const m = el("div", "tc-msg " + (role === "me" ? "me" : "bot"));
    if (role === "me") m.textContent = text; else fillRich(m, text);
    if (links && links.length) {
      const row = el("div", "tc-links");
      links.forEach(([label, href]) => row.appendChild(mkLink(label, href)));
      m.appendChild(row);
    }
    box.appendChild(m);
    toBottom();
    if (persist) { log.push({ r: role, t: text, l: links || null }); saveLog(); }
  };

  const showTyping = () => {
    const t = el("div", "tc-typing");
    t.setAttribute("aria-label", "Assistant is typing");
    t.innerHTML = "<i></i><i></i><i></i>";
    box.appendChild(t);
    toBottom();
    return t;
  };

  let busy = false;
  const setBusy = v => { busy = v; sendBtn.disabled = v; };

  async function send(text) {
    text = String(text || "").trim().slice(0, 300);
    if (!text || busy) return;
    setBusy(true);
    clearChips();
    addMsg("me", text);
    history.push({ role: "user", content: text });
    const typing = showTyping();
    const t0 = performance.now();

    let ans = null;
    if (ENDPOINT) {
      try { ans = { text: await askModel() }; } catch (e) { ans = null; }     // any failure → built-in answer
    }
    if (!ans) {
      ans = answer(text);
      await wait(Math.max(0, 450 + Math.random() * 300 - (performance.now() - t0)));
    }

    typing.remove();
    addMsg("bot", ans.text, ans.links);
    history.push({ role: "assistant", content: ans.text });
    if (ans.next) showChips(ans.next);
    setBusy(false);
    if (fine) input.focus();
  }

  const welcome = () => {
    const a = R.greet();
    addMsg("bot", a.text, null, false);
    showChips(a.next);
  };

  const restore = () => {
    log.forEach(m => addMsg(m.r, m.t, m.l, false));
    history = log.map(m => ({ role: m.r === "me" ? "user" : "assistant", content: m.t }));
    toBottom();
  };

  /* ---------- open / close ---------- */
  const isOpen = () => panel.classList.contains("open");
  const open = () => {
    if (isOpen()) return;
    panel.classList.add("open");
    launch.classList.add("on");
    launch.setAttribute("aria-expanded", "true");
    nudge.classList.remove("show");
    store.set("tcNudge", "1");
    if (!box.children.length) { if (log.length) restore(); else welcome(); }
    if (fine) setTimeout(() => input.focus(), 260);
  };
  const close = () => {
    if (!isOpen()) return;
    panel.classList.remove("open");
    launch.classList.remove("on");
    launch.setAttribute("aria-expanded", "false");
  };
  const reset = () => {
    log = []; history = []; saveLog();
    box.innerHTML = "";
    welcome();
    if (fine) input.focus();
  };

  launch.addEventListener("click", () => (isOpen() ? close() : open()));
  nudge.addEventListener("click", open);
  $("tcClose").addEventListener("click", () => { close(); launch.focus(); });
  $("tcReset").addEventListener("click", reset);
  form.addEventListener("submit", e => { e.preventDefault(); const v = input.value; input.value = ""; send(v); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && isOpen() && !document.documentElement.classList.contains("pal-open")) { close(); launch.focus(); } });

  // links to page sections ("#contact") should reveal the page, so tuck the panel away
  box.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("a");
    if (a && (a.getAttribute("href") || "").startsWith("#")) close();
  });

  // gentle one-time hint, only if the visitor hasn't opened the chat yet
  if (!store.get("tcNudge")) {
    setTimeout(() => { if (!isOpen()) nudge.classList.add("show"); }, 4500);
    setTimeout(() => { nudge.classList.remove("show"); store.set("tcNudge", "1"); }, 13000);
  }

  window.portfolioChat = { open, close };
})();
