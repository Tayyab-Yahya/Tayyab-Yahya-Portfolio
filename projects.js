/* projects.js — fetches every public repo from GitHub and renders it live (projects.html only). */
(() => {
  const USER = "Tayyab-Yahya";
  const HIDE = [];                       // repo names to hide, e.g. ["Tayyab-Yahya"]
  const TTL = 10 * 60 * 1000;            // re-fetch from GitHub when data is older than 10 min
  const KEY = "ghRepos:" + USER;
  const COLORS = {
    JavaScript: "#f1e05a", TypeScript: "#3178c6", Python: "#3572A5", "C++": "#f34b7d", C: "#9aa4b2",
    HTML: "#e34c26", CSS: "#563d7c", EJS: "#a91e50", "Jupyter Notebook": "#DA5B0B", Java: "#b07219", Shell: "#89e051"
  };
  const ICON_EXT = '<svg class="i" viewBox="0 0 24 24" style="width:14px;height:14px"><path d="M7 17 17 7M8 7h9v9"/></svg>';
  const ICON_REPO = '<svg class="i" viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg>';

  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  const rel = ts => {
    const s = (new Date(ts).getTime() - Date.now()) / 1000, a = Math.abs(s);
    for (const [u, sec] of [["year", 31536000], ["month", 2592000], ["week", 604800], ["day", 86400], ["hour", 3600], ["minute", 60]]) {
      if (a >= sec) return rtf.format(Math.round(s / sec), u);
    }
    return "just now";
  };

  const st = { repos: [], q: "", lang: "all", sort: "pushed", forks: false, synced: 0, status: "loading", err: "" };

  /* ---------- data ---------- */
  const readCache = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } };
  const writeCache = data => { try { localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), data })); } catch (e) {} };
  const slim = r => ({
    name: r.name, url: r.html_url, desc: r.description, lang: r.language, stars: r.stargazers_count,
    forks: r.forks_count, pushed: r.pushed_at, created: r.created_at, home: r.homepage,
    topics: r.topics || [], fork: r.fork, archived: r.archived
  });

  async function fetchRepos() {
    let all = [];
    for (let page = 1; page <= 5; page++) {
      const res = await fetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=pushed&page=${page}`, {
        headers: { Accept: "application/vnd.github+json" }
      });
      if (!res.ok) throw new Error(res.status === 403 || res.status === 429 ? "rate" : "http");
      const d = await res.json();
      all = all.concat(d);
      if (d.length < 100) break;
    }
    return all.map(slim);
  }

  async function load(force) {
    const cache = readCache();
    if (cache && !st.repos.length) { st.repos = cache.data; st.synced = cache.t; }
    if (cache && Date.now() - cache.t < TTL && !force) { st.status = "live"; render(); return; }
    st.status = "loading"; render();
    try {
      st.repos = await fetchRepos();
      st.synced = Date.now();
      writeCache(st.repos);
      st.status = "live";
    } catch (e) {
      st.err = e.message;
      st.status = st.repos.length ? "stale" : "error";
    }
    render();
  }

  /* ---------- rendering ---------- */
  const base = () => st.repos.filter(r => !HIDE.includes(r.name) && (st.forks || !r.fork));

  function card(r, i) {
    const live = /^https?:\/\//i.test(r.home || "") ? r.home : "";
    return `<article class="repo" style="--i:${i}">
      <div class="repo-top"><h3>${ICON_REPO}${esc(r.name)}</h3>${r.fork ? '<span class="badge">Fork</span>' : ""}${r.archived ? '<span class="badge">Archived</span>' : ""}</div>
      <p class="repo-desc">${r.desc ? esc(r.desc) : "<em>No description provided.</em>"}</p>
      ${r.topics.length ? `<ul class="chips">${r.topics.slice(0, 4).map(t => `<li class="chip">${esc(t)}</li>`).join("")}</ul>` : ""}
      <div class="repo-meta">
        ${r.lang ? `<span><i class="ldot" style="--c:${COLORS[r.lang] || "#94a3b8"}"></i>${esc(r.lang)}</span>` : ""}
        <span title="Stars">★ ${r.stars}</span><span title="Forks">⑂ ${r.forks}</span>
        <span title="Last pushed">Updated ${rel(r.pushed)}</span>
      </div>
      <div class="repo-links">
        <a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">Code ${ICON_EXT}</a>
        ${live ? `<a href="${esc(live)}" target="_blank" rel="noopener noreferrer">Live demo ${ICON_EXT}</a>` : ""}
      </div>
    </article>`;
  }

  const skeleton = () => Array.from({ length: 6 }, () => `<div class="repo sh" aria-hidden="true">
      <div class="sh-line" style="width:55%;height:16px"></div><div class="sh-line"></div><div class="sh-line" style="width:80%"></div>
      <div class="sh-line" style="width:40%;margin-top:auto"></div></div>`).join("");

  function renderSync() {
    const box = $("sync"), txt = $("syncText");
    box.dataset.state = st.status;
    $("refresh").disabled = st.status === "loading";
    txt.textContent =
      st.status === "loading" ? "Syncing with GitHub…" :
      st.status === "live" ? `Live from GitHub · synced ${rel(st.synced)}` :
      st.status === "stale" ? `${st.err === "rate" ? "GitHub rate limit reached" : "GitHub is unreachable"}. Showing saved data from ${rel(st.synced)}.` :
      "Couldn’t reach GitHub.";
  }

  function render() {
    renderSync();
    const list = base();

    // stats
    const stars = list.reduce((n, r) => n + r.stars, 0);
    const langs = new Set(list.map(r => r.lang).filter(Boolean));
    const last = list.reduce((m, r) => (r.pushed > m ? r.pushed : m), "");
    $("stats").innerHTML = list.length ? [
      [list.length, "Repositories"], [stars, "Total stars"], [langs.size, "Languages"], [last ? rel(last) : "–", "Last push"]
    ].map(([v, l]) => `<div class="met"><b>${esc(v)}</b><span>${l}</span></div>`).join("") : "";

    // language tabs
    const counts = {};
    list.forEach(r => { if (r.lang) counts[r.lang] = (counts[r.lang] || 0) + 1; });
    if (st.lang !== "all" && !counts[st.lang]) st.lang = "all";
    $("langTabs").innerHTML =
      `<button type="button" class="sk-tab${st.lang === "all" ? " on" : ""}" data-l="all">All <span>${list.length}</span></button>` +
      Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([l, n]) =>
        `<button type="button" class="sk-tab${st.lang === l ? " on" : ""}" data-l="${esc(l)}">${esc(l)} <span>${n}</span></button>`).join("");

    // filter + sort
    const q = st.q.trim().toLowerCase();
    let out = list.filter(r =>
      (st.lang === "all" || r.lang === st.lang) &&
      (!q || [r.name, r.desc, r.lang, ...r.topics].some(v => v && String(v).toLowerCase().includes(q))));
    const by = {
      pushed: (a, b) => b.pushed.localeCompare(a.pushed),
      stars: (a, b) => b.stars - a.stars || b.pushed.localeCompare(a.pushed),
      created: (a, b) => b.created.localeCompare(a.created),
      name: (a, b) => a.name.localeCompare(b.name)
    };
    out.sort(by[st.sort]);

    // grid
    const grid = $("grid");
    if (st.status === "loading" && !st.repos.length) {
      grid.innerHTML = skeleton(); $("count").textContent = "";
    } else if (st.status === "error") {
      grid.innerHTML = `<div class="pg-msg"><h3>Couldn’t load projects right now</h3>
        <p>GitHub didn’t respond. Try again in a minute, or <a href="https://github.com/${USER}?tab=repositories" target="_blank" rel="noopener noreferrer">open my GitHub profile</a>.</p></div>`;
      $("count").textContent = "";
    } else if (!out.length) {
      grid.innerHTML = `<div class="pg-msg"><h3>No matching projects</h3><p>Try a different search or language filter.</p></div>`;
      $("count").textContent = "0 projects";
    } else {
      grid.innerHTML = out.map(card).join("");
      $("count").textContent = `${out.length} ${out.length === 1 ? "project" : "projects"}`;
    }
  }

  /* ---------- events ---------- */
  $("q").addEventListener("input", e => { st.q = e.target.value; render(); });
  $("sort").addEventListener("change", e => { st.sort = e.target.value; render(); });
  $("forks").addEventListener("change", e => { st.forks = e.target.checked; render(); });
  $("langTabs").addEventListener("click", e => {
    const b = e.target.closest(".sk-tab");
    if (b) { st.lang = b.dataset.l; render(); }
  });
  $("refresh").addEventListener("click", () => load(true));

  // Keep data fresh while the tab is open, and when the visitor comes back to it
  const maybeRefresh = () => { if (!document.hidden && Date.now() - st.synced > TTL && st.status !== "loading") load(true); };
  setInterval(() => { maybeRefresh(); if (st.status === "live" || st.status === "stale") renderSync(); }, 60000);
  document.addEventListener("visibilitychange", maybeRefresh);

  /* ---------- page chrome (nav, progress, glow) — back-to-top is handled in common.js ---------- */
  const hd = $("hd"), pg = $("progress"), tp = $("top"), lk = $("links"), bg = $("burger");
  addEventListener("scroll", () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    hd.classList.toggle("s", y > 20);
    pg.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    tp.classList.toggle("v", y > 600);
  }, { passive: true });
  bg.onclick = () => bg.setAttribute("aria-expanded", String(lk.classList.toggle("open")));
  lk.onclick = e => { if (e.target.closest("a")) { lk.classList.remove("open"); bg.setAttribute("aria-expanded", "false"); } };

  let raf = 0, ev = null;
  addEventListener("pointermove", e => {
    ev = e;
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      const el = ev.target.closest && ev.target.closest(".glass-panel, .met, .repo");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${ev.clientX - r.left}px`);
      el.style.setProperty("--my", `${ev.clientY - r.top}px`);
    });
  }, { passive: true });

  load(false);
})();
