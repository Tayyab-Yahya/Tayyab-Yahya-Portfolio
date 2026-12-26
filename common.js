/* common.js — shared by index.html and projects.html.
   Merged from premium.js + loader.js + neural.js + cursor.js (+ the orbs that enhance.js used to create).
   Load AFTER the Lenis CDN script (and after main.js / projects.js). */

/* ==========================================================
   1. PREMIUM: smooth scroll, theme, command palette, local time, prefetch
   ========================================================== */
(() => {
  const root = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isIndex = !!document.getElementById("home");
  const $ = (s, r = document) => r.querySelector(s);

  const SITE = typeof CONFIG !== "undefined"
    ? { github: CONFIG.links.github, linkedin: CONFIG.links.linkedin, leetcode: CONFIG.leetcodeUrl, email: CONFIG.email, resume: CONFIG.resumeUrl }
    : { github: "https://github.com/Tayyab-Yahya", linkedin: "https://www.linkedin.com/in/tayyab-yahya-1a419735a/", leetcode: "https://leetcode.com/u/TayyabYahya/", email: "fullstacktayyab@gmail.com", resume: "data/M-Tayyab-Yahya.pdf" };

  /* ---------- smooth scroll (Lenis) ---------- */
  let lenis = null;
  if (!reduce && typeof Lenis !== "undefined") {
    lenis = new Lenis({ duration: 1.05, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    let locked = null;
    const sync = () => {
      const lock = ["is-loading", "lb-open", "pal-open"].some(c => root.classList.contains(c));
      if (lock === locked) return;
      locked = lock;
      lock ? lenis.stop() : lenis.start();
    };
    new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ["class"] });
    sync();
  }
  const scrollToEl = el => lenis ? lenis.scrollTo(el, { offset: -72, duration: 1.3 }) : el.scrollIntoView({ behavior: "smooth" });

  document.addEventListener("click", e => {
    if (e.target.closest && e.target.closest("#top")) {          // back-to-top
      e.stopPropagation();
      lenis ? lenis.scrollTo(0, { duration: 1.3 }) : scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || a.getAttribute("href") === "#") return;
    const el = document.getElementById(a.getAttribute("href").slice(1));
    if (!el) return;
    e.preventDefault();
    scrollToEl(el);
    history.replaceState(null, "", a.getAttribute("href"));
  }, true);

  /* ---------- theme ---------- */
  const getTheme = () => (root.dataset.theme === "light" ? "light" : "dark");
  const applyTheme = t => {
    root.dataset.theme = t;
    try { localStorage.setItem("theme", t); } catch (e) {}
    let m = $('meta[name="theme-color"]');
    if (!m) { m = document.createElement("meta"); m.name = "theme-color"; document.head.appendChild(m); }
    m.content = t === "light" ? "#f4f2ed" : "#05070b";
  };
  const setTheme = (t, x = innerWidth - 60, y = 34) => {
    if (t === getTheme()) return;
    if (!document.startViewTransition || reduce) { applyTheme(t); return; }
    root.classList.add("theme-vt");
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const vt = document.startViewTransition(() => applyTheme(t));
    vt.ready.then(() => root.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
      { duration: 700, easing: "cubic-bezier(.16,1,.3,1)", pseudoElement: "::view-transition-new(root)" }
    )).catch(() => {});
    vt.finished.finally(() => root.classList.remove("theme-vt"));
  };
  const toggleTheme = (x, y) => setTheme(getTheme() === "dark" ? "light" : "dark", x, y);
  applyTheme(getTheme());

  const SEARCH = '<svg class="i" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
  const SUN = '<svg class="i ico-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const MOON = '<svg class="i ico-moon" viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  const mac = /Mac|iPhone|iPad/.test(navigator.platform);

  const nav = $("header nav");
  if (nav) {
    const tools = document.createElement("div");
    tools.className = "nav-tools";
    tools.innerHTML = `
      <button type="button" class="nt-btn nt-search" id="palBtn" aria-label="Open command palette">${SEARCH}<span class="nt-label">Search</span><kbd class="nt-kbd">${mac ? "⌘K" : "Ctrl K"}</kbd></button>
      <button type="button" class="nt-btn" id="themeBtn" aria-label="Toggle light and dark theme" title="Toggle theme (T)">${SUN}${MOON}</button>`;
    nav.appendChild(tools);
    $("#themeBtn").addEventListener("click", e => {
      const r = e.currentTarget.getBoundingClientRect();
      toggleTheme(r.left + r.width / 2, r.top + r.height / 2);
    });
  }

  /* ---------- command palette ---------- */
  const goSection = id => { const el = document.getElementById(id); isIndex && el ? scrollToEl(el) : (location.href = `index.html#${id}`); };
  const openUrl = u => window.open(u, "_blank", "noopener");
  const cmds = [
    ...[["home", "Home"], ["about", "About"], ["projects", "Projects"], ["experience", "Experience"], ["certificates", "Certificates"], ["education", "Education"], ["contact", "Contact"]]
      .map(([id, n]) => ({ label: n, hint: "Go to section", run: () => goSection(id) })),
    { label: "All projects (live from GitHub)", hint: "Page", run: () => { location.href = "projects.html"; } },
    { label: "Toggle light / dark theme", hint: "T", run: () => toggleTheme() },
    { label: "Download résumé", hint: "PDF", run: () => { const a = document.createElement("a"); a.href = SITE.resume; a.download = ""; document.body.appendChild(a); a.click(); a.remove(); } },
    { label: "Send an email", hint: SITE.email, run: () => { location.href = "mailto:" + SITE.email; } },
    { label: "Copy email address", hint: "Clipboard", run: () => navigator.clipboard && navigator.clipboard.writeText(SITE.email) },
    { label: "GitHub", hint: "External", run: () => openUrl(SITE.github) },
    { label: "LinkedIn", hint: "External", run: () => openUrl(SITE.linkedin) },
    { label: "LeetCode", hint: "External", run: () => openUrl(SITE.leetcode) },
  ];

  const pal = document.createElement("div");
  pal.className = "pal";
  pal.setAttribute("role", "dialog");
  pal.setAttribute("aria-modal", "true");
  pal.setAttribute("aria-label", "Command palette");
  pal.innerHTML = `<div class="pal-bd"></div>
    <div class="pal-box">
      <input class="pal-in" type="text" placeholder="Search sections and actions…" aria-label="Search commands" autocomplete="off" spellcheck="false">
      <ul class="pal-list" role="listbox" data-lenis-prevent></ul>
      <div class="pal-foot"><span>↑↓ navigate</span><span>↵ select</span><span>Esc close</span></div>
    </div>`;
  document.body.appendChild(pal);
  const palIn = $(".pal-in", pal), palList = $(".pal-list", pal);
  let shown = [], idx = 0, palOpener = null;

  const renderPal = () => {
    const q = palIn.value.trim().toLowerCase();
    shown = cmds.filter(c => !q || (c.label + " " + c.hint).toLowerCase().includes(q));
    idx = Math.min(idx, Math.max(0, shown.length - 1));
    palList.innerHTML = shown.length
      ? shown.map((c, i) => `<li class="pal-item${i === idx ? " on" : ""}" role="option" data-i="${i}"><span>${c.label}</span><small>${c.hint}</small></li>`).join("")
      : '<li class="pal-empty">No results</li>';
  };
  const openPal = () => {
    palOpener = document.activeElement;
    palIn.value = ""; idx = 0; renderPal();
    pal.classList.add("open"); root.classList.add("pal-open");
    palIn.focus();
  };
  const closePal = () => {
    pal.classList.remove("open"); root.classList.remove("pal-open");
    if (palOpener && palOpener.focus) palOpener.focus();
  };
  const runCmd = i => { const c = shown[i]; if (!c) return; closePal(); setTimeout(c.run, 60); };

  palIn.addEventListener("input", () => { idx = 0; renderPal(); });
  palList.addEventListener("mousemove", e => {
    const li = e.target.closest(".pal-item");
    if (li && +li.dataset.i !== idx) { palList.querySelector(".on")?.classList.remove("on"); idx = +li.dataset.i; li.classList.add("on"); }
  });
  palList.addEventListener("click", e => { const li = e.target.closest(".pal-item"); if (li) runCmd(+li.dataset.i); });
  $(".pal-bd", pal).addEventListener("click", closePal);
  $("#palBtn")?.addEventListener("click", openPal);

  const typing = t => t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable);
  document.addEventListener("keydown", e => {
    const open = pal.classList.contains("open");
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); open ? closePal() : openPal(); return; }
    if (open) {
      if (e.key === "Escape") closePal();
      else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        if (!shown.length) return;
        idx = (idx + (e.key === "ArrowDown" ? 1 : -1) + shown.length) % shown.length;
        renderPal();
        palList.querySelector(".on")?.scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter") { e.preventDefault(); runCmd(idx); }
      return;
    }
    if (e.key.toLowerCase() === "t" && !e.ctrlKey && !e.metaKey && !e.altKey && !typing(e.target) && !root.classList.contains("lb-open")) toggleTheme();
  });

  /* ---------- local time (hero + footer) ---------- */
  const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Karachi" });
  const tickTime = () => document.querySelectorAll("[data-time]").forEach(el => { el.textContent = `Lahore · ${fmt.format(new Date())} GMT+5`; });
  tickTime();
  setInterval(tickTime, 30000);
  document.querySelectorAll("[data-year]").forEach(el => { el.textContent = new Date().getFullYear(); });

  /* ---------- footer: fade/slide in when it scrolls into view ---------- */
  const ft = $("footer.ft");
  if (ft && !reduce && "IntersectionObserver" in window) {
    ft.classList.add("ft-pre");
    const fio = new IntersectionObserver(es => {
      if (es.some(e => e.isIntersecting)) { ft.classList.remove("ft-pre"); fio.disconnect(); }
    }, { threshold: 0.15 });
    fio.observe(ft);
  }

  /* ---------- speed touches ---------- */
  document.querySelectorAll("img").forEach(img => { img.decoding = "async"; });
  const prefetched = new Set();
  document.addEventListener("pointerover", e => {                 // page is already loading when you click
    const a = e.target.closest && e.target.closest('a[href$=".html"]');
    if (!a || prefetched.has(a.href) || a.origin !== location.origin) return;
    prefetched.add(a.href);
    const l = document.createElement("link");
    l.rel = "prefetch"; l.href = a.href;
    document.head.appendChild(l);
  }, { passive: true });
})();

/* ==========================================================
   2. PAGE LOADER (curtain). Needs #loader markup and the is-loading class on <html>.
   ========================================================== */
(() => {
  const root = document.documentElement;
  const ld = document.getElementById("loader");
  const release = () => root.classList.remove("is-loading");

  if (!ld) { release(); return; }
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { ld.remove(); release(); return; }

  const num = ld.querySelector(".ld-num");
  const bar = ld.querySelector(".ld-bar i");
  let seen = false;
  try { seen = sessionStorage.getItem("ld") === "1"; sessionStorage.setItem("ld", "1"); } catch (e) {}
  if (seen) ld.classList.add("quick");
  const MIN = seen ? 450 : 1300;   // minimum time the loader is shown (ms): short on repeat visits
  const MAX = 6000;                // never block longer than this
  const t0 = performance.now();
  let loaded = document.readyState === "complete";
  let p = 0, finished = false;
  if (!loaded) addEventListener("load", () => { loaded = true; }, { once: true });

  const finish = () => {
    if (finished) return;
    finished = true;
    if (num) num.textContent = "100";
    if (bar) bar.style.transform = "scaleX(1)";
    ld.classList.add("out");
    setTimeout(release, 350);          // hero animations start as the curtain opens
    setTimeout(() => ld.remove(), 1100);
  };
  const tick = now => {
    if (finished) return;
    const elapsed = now - t0;
    const target = loaded && elapsed > MIN ? 100 : Math.min(92, (elapsed / MIN) * 92);
    p += (target - p) * 0.12;
    if (target === 100 && p > 99.4) p = 100;
    if (num) num.textContent = String(Math.round(p)).padStart(3, "0");
    if (bar) bar.style.transform = `scaleX(${(p / 100).toFixed(3)})`;
    if (p >= 100 || elapsed > MAX) finish();
    else requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();

/* ==========================================================
   3. AMBIENT BACKGROUND ORBS (hidden by CSS when reduced motion is on)
   ========================================================== */
["o1", "o2", "o3"].forEach(c => {
  const d = document.createElement("div");
  d.className = `orb ${c}`;
  d.setAttribute("aria-hidden", "true");
  document.body.appendChild(d);
});

/* ==========================================================
   4. NEURAL-NETWORK BACKGROUND on #bg-3d (2D canvas, theme-aware, pauses when the tab is hidden)
   ========================================================== */
(() => {
  const canvas = document.getElementById("bg-3d");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const root = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const weak = (navigator.hardwareConcurrency || 8) <= 4;
  let W = 0, H = 0, L = 150, nodes = [], adj = [], pulses = [];
  const links = [];
  const mouse = { x: -9999, y: -9999, nx: 0, ny: 0, tx: 0, ty: 0 };

  const sprite = stops => {
    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const s = c.getContext("2d");
    const g = s.createRadialGradient(32, 32, 0, 32, 32, 32);
    stops.forEach(([o, col]) => g.addColorStop(o, col));
    s.fillStyle = g; s.fillRect(0, 0, 64, 64);
    return c;
  };
  const sprDark = sprite([[0, "rgba(255,255,255,1)"], [0.25, "rgba(147,197,253,.85)"], [0.6, "rgba(59,130,246,.25)"], [1, "rgba(59,130,246,0)"]]);
  const sprLight = sprite([[0, "rgba(29,78,216,.95)"], [0.3, "rgba(37,99,235,.45)"], [1, "rgba(37,99,235,0)"]]);

  const build = () => {
    let n = Math.round(Math.min(115, Math.max(34, (W * H) / 17000)));
    if (weak) n = Math.round(n * 0.7);
    nodes = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.22, vy: (Math.random() - 0.5) * 0.22,
      r: 1.1 + Math.random() * 1.5, d: 0.5 + Math.random() * 0.5,
      a: 0, ph: Math.random() * 6.28, sx: 0, sy: 0, fade: 1
    }));
    adj = nodes.map(() => []);
    pulses = [];
  };

  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    W = innerWidth; H = innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    L = W < 600 ? 105 : W < 1100 ? 135 : 155;
    build();
  };
  let rt;
  addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(resize, 150); }, { passive: true });
  addEventListener("pointermove", e => {
    mouse.x = e.clientX; mouse.y = e.clientY;
    mouse.tx = (e.clientX / W) * 2 - 1; mouse.ty = (e.clientY / H) * 2 - 1;
  }, { passive: true });
  root.addEventListener("mouseleave", () => { mouse.x = mouse.y = -9999; });

  const fire = (i, gen, exclude) => {
    nodes[i].a = 1;
    const nb = adj[i].filter(j => j !== exclude);
    if (!nb.length) return;
    const k = Math.min(nb.length, 1 + ((Math.random() * 2) | 0));
    for (let c = 0; c < k; c++) pulses.push({ i, j: nb[(Math.random() * nb.length) | 0], t: 0, gen });
  };

  let last = performance.now(), fireIn = 600, acc = 0, frames = 0, degraded = 0;

  const frame = (now, still) => {
    const raw = now - last;
    const dt = still ? 0 : Math.min(2.5, raw / 16.67);
    last = now;
    const light = root.dataset.theme === "light";
    const spr = light ? sprLight : sprDark;
    ctx.clearRect(0, 0, W, H);

    mouse.nx += (mouse.tx - mouse.nx) * 0.05;
    mouse.ny += (mouse.ty - mouse.ny) * 0.05;
    const sy = 0, hh = H + 40;

    for (const n of nodes) {
      n.x += n.vx * dt; n.y += n.vy * dt;
      if (n.x < -20) n.x = W + 20; else if (n.x > W + 20) n.x = -20;
      if (n.y < -20) n.y = H + 20; else if (n.y > H + 20) n.y = -20;
      n.sx = n.x + mouse.nx * 14 * n.d;
      n.sy = ((((n.y - sy * 0.18 * n.d) % hh) + hh) % hh) - 20 + mouse.ny * 10 * n.d;
      n.a *= Math.pow(0.955, dt);
      n.fade = Math.max(0, Math.min(1, Math.min(n.sx + 20, W + 20 - n.sx, n.sy + 20, H + 20 - n.sy) / 50));
      const md = Math.hypot(n.sx - mouse.x, n.sy - mouse.y);
      if (md < 170) n.a = Math.max(n.a, 0.6 * (1 - md / 170));
    }

    links.length = 0;
    adj.forEach(a => (a.length = 0));
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j], dx = a.sx - b.sx, dy = a.sy - b.sy;
        if (dx > L || dx < -L || dy > L || dy < -L) continue;
        const d2 = dx * dx + dy * dy;
        if (d2 < L * L) { links.push(i, j, Math.sqrt(d2)); adj[i].push(j); adj[j].push(i); }
      }
    }
    const boost = light ? 1.25 : 1;
    const calm = light ? "37,99,235" : "59,130,246";
    const lit = light ? "29,78,216" : "125,179,255";
    for (let k = 0; k < links.length; k += 3) {
      const a = nodes[links[k]], b = nodes[links[k + 1]], d = links[k + 2];
      const act = (a.a + b.a) * 0.5;
      const alpha = (Math.pow(1 - d / L, 1.5) * 0.3 + act * 0.35) * Math.min(a.fade, b.fade) * boost;
      if (alpha < 0.01) continue;
      ctx.strokeStyle = `rgba(${act > 0.15 ? lit : calm},${alpha.toFixed(3)})`;
      ctx.lineWidth = 0.6 + act * 1;
      ctx.beginPath(); ctx.moveTo(a.sx, a.sy); ctx.lineTo(b.sx, b.sy); ctx.stroke();
    }

    if (mouse.x > -5000) {
      for (const n of nodes) {
        const d = Math.hypot(n.sx - mouse.x, n.sy - mouse.y);
        if (d < 150) {
          ctx.strokeStyle = `rgba(${light ? "29,78,216" : "147,197,253"},${((1 - d / 150) * 0.45 * n.fade).toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath(); ctx.moveTo(mouse.x, mouse.y); ctx.lineTo(n.sx, n.sy); ctx.stroke();
        }
      }
    }

    if (!still) {
      fireIn -= dt * 16.67;
      if (fireIn <= 0 && pulses.length < 50) { fireIn = 260 + Math.random() * 420; fire((Math.random() * nodes.length) | 0, 0, -1); }
    }
    ctx.globalCompositeOperation = light ? "source-over" : "lighter";
    for (let p = pulses.length - 1; p >= 0; p--) {
      const q = pulses[p], a = nodes[q.i], b = nodes[q.j];
      const d = Math.hypot(b.sx - a.sx, b.sy - a.sy);
      if (d > L * 1.25) { pulses.splice(p, 1); continue; }
      q.t += (dt * 2.6) / Math.max(30, d);
      if (q.t >= 1) {
        b.a = 1;
        if (q.gen < 3 && Math.random() < 0.6) fire(q.j, q.gen + 1, q.i);
        pulses.splice(p, 1);
        continue;
      }
      const x = a.sx + (b.sx - a.sx) * q.t, y = a.sy + (b.sy - a.sy) * q.t;
      const t2 = Math.max(0, q.t - 0.16);
      ctx.strokeStyle = light ? "rgba(29,78,216,.6)" : "rgba(147,197,253,.55)";
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(a.sx + (b.sx - a.sx) * t2, a.sy + (b.sy - a.sy) * t2); ctx.lineTo(x, y); ctx.stroke();
      ctx.globalAlpha = Math.min(a.fade, b.fade);
      ctx.drawImage(spr, x - 8, y - 8, 16, 16);
      ctx.globalAlpha = 1;
    }

    for (const n of nodes) {
      const s = n.r * (1 + n.a * 1.4);
      const tw = 0.55 + 0.25 * Math.sin(now * 0.001 + n.ph);
      const gs = s * 7 + n.a * 14;
      ctx.globalAlpha = Math.min(1, (tw + n.a) * (0.5 + 0.5 * n.d)) * n.fade * (light ? 0.75 : 1);
      ctx.drawImage(spr, n.sx - gs / 2, n.sy - gs / 2, gs, gs);
    }
    ctx.globalCompositeOperation = "source-over";
    for (const n of nodes) {
      ctx.globalAlpha = n.fade * (0.6 + 0.4 * n.d);
      ctx.fillStyle = light ? (n.a > 0.3 ? "#1e3a8a" : "#2563eb") : (n.a > 0.3 ? "#e0efff" : "#93c5fd");
      ctx.beginPath(); ctx.arc(n.sx, n.sy, n.r * (1 + n.a * 0.5) * 0.7, 0, 6.2832); ctx.fill();
    }
    ctx.globalAlpha = 1;

    // adaptive quality: if frames are slow, quietly drop a quarter of the nodes (max 3 times)
    if (!still) {
      acc += raw; frames++;
      if (frames === 90) {
        if (acc / 90 > 24 && nodes.length > 28 && degraded < 3) {
          nodes.length = Math.max(28, Math.floor(nodes.length * 0.75));
          adj = adj.slice(0, nodes.length);
          pulses.length = 0; degraded++;
        }
        acc = 0; frames = 0;
      }
    }
  };

  resize();
  if (reduce) { frame(performance.now(), true); return; }
  const loop = now => {
    frame(now, false);
  };
  Loop.add(loop);
})();

/* ==========================================================
   5. CURSOR: glowing core + ring, ring grows on links; a single soft ripple on click (mouse only)
   ========================================================== */
(() => {
  if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const root = document.documentElement;
  const mk = cls => { const d = document.createElement("div"); d.className = cls; d.innerHTML = "<i></i>"; d.setAttribute("aria-hidden", "true"); return d; };
  const ring = mk("cur-ring"), dot = mk("cur-dot");
  document.body.append(ring, dot);
  root.classList.add("has-cursor");

  const HOVER = "a, button, [role='button'], .btn, .sk-tab, .sk-chip, .repo, .card, .cert-card, .hchip, label, summary, select, input[type='checkbox'], .lb-backdrop, .pal-item, .pal-bd";
  const TEXT = "input:not([type='checkbox']):not([type='range']), textarea";

  let x = -100, y = -100, rx = x, ry = y, started = false;

  addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    x = e.clientX; y = e.clientY;
    dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;   // core follows instantly
    if (!started) { started = true; rx = x; ry = y; root.classList.add("cur-on"); }
    const t = e.target;
    root.classList.toggle("cur-text", !!(t.closest && t.closest(TEXT)));
    root.classList.toggle("cur-hover", !!(t.closest && t.closest(HOVER)));
    root.classList.toggle("cur-label", !!(t.closest && t.closest("[data-cursor]")));
  }, { passive: true });

  root.addEventListener("mouseleave", () => root.classList.remove("cur-on"));
  root.addEventListener("mouseenter", () => { if (started) root.classList.add("cur-on"); });

  addEventListener("pointerdown", e => {
    if (e.pointerType !== "mouse") return;
    root.classList.add("cur-down");
    const rp = document.createElement("div");
    rp.className = "cur-ripple";
    rp.style.left = e.clientX + "px"; rp.style.top = e.clientY + "px";
    document.body.appendChild(rp);
    rp.addEventListener("animationend", () => rp.remove());
    setTimeout(() => rp.remove(), 1000);   // safety: never leave a click mark behind
  });
  addEventListener("pointerup", () => root.classList.remove("cur-down"));

  let last = performance.now();
  const loop = now => {
    const dt = Math.min(50, now - last); last = now;
    const k = 1 - Math.exp(-dt / 40);            // snappy follow (~40 ms)
    rx += (x - rx) * k; ry += (y - ry) * k;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
    return Math.abs(x - rx) + Math.abs(y - ry) > .1;
  };
  const job = Loop.add(loop);
  addEventListener("pointermove", () => job.wake(), { passive: true });
})();
