/* Builds the page from js/content.js. You normally don't need to edit this file. */
(() => {
  const S = window.SITE;
  const root = document.getElementById("site");
  if (!root) return;

  // This script is always loaded fresh, but a browser may still hold an older copy of the page and its stylesheets.
  // Make sure the stylesheets match this script, so new markup never meets old styles.
  const STYLE_VERSION = "17";
  const restyled = [];
  document.querySelectorAll('link[rel="stylesheet"]').forEach(l => {
    const href = l.getAttribute("href") || "";
    if (/^css\//.test(href) && !href.includes("v=" + STYLE_VERSION)) { l.href = href.split("?")[0] + "?v=" + STYLE_VERSION; restyled.push(l); }
  });
  if (!S) {
    // content.js did not load: almost always a typo in it (a missing quote, comma or bracket).
    root.innerHTML = '<p style="padding:3rem 1.5rem;max-width:40rem;margin:auto">The page content could not be loaded. There is a typo in <b>js/content.js</b>: look for a missing quote, comma or bracket near the last line you edited. The browser console (F12) names the exact line.</p>';
    return;
  }
  const draft = !!S.draft;

  /* ---------- small helpers ---------- */
  const el = (tag, attrs, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === undefined || v === null || v === false) continue;
      if (k === "class") n.className = v;
      else if (k === "text") n.textContent = v;
      else n.setAttribute(k, v);
    }
    for (const k of kids.flat(Infinity)) if (k) n.append(k);
    return n;
  };
  const slug = s => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const ext = url => /^https?:/.test(url) ? { rel: "noopener" } : {};
  // *word* in a text from content.js is shown in red. Everything else stays plain text.
  const rich = text => String(text == null ? "" : text).split(/\*([^*\s](?:[^*]*[^*\s])?)\*/)
    .map((t, i) => i % 2 ? el("em", { class: "hl", text: t }) : t);
  // ["Label", "Text"] shows both; ["Text"] alone shows the text without a label.
  const facts = (list, cls) => el("dl", { class: "facts" + (cls ? " " + cls : "") },
    (list || []).map(([k, v]) => v === undefined
      ? el("div", { class: "solo" }, el("dd", {}, rich(k)))
      : el("div", {}, el("dt", { text: k }), el("dd", {}, rich(v)))));

  /* ---------- video frames ---------- */
  const ytOk = id => /^[\w-]{11}$/.test(id || "");
  const ytFrame = (id, title) => el("iframe", {
    src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`,
    title, allow: "autoplay; encrypted-media; picture-in-picture", allowfullscreen: "",
  });
  // Silent loops play only while they are on screen. A visitor who asked for reduced motion starts them by hand.
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const loopWatch = "IntersectionObserver" in window ? new IntersectionObserver(entries => entries.forEach(e => {
    const v = e.target;
    if (e.isIntersecting && !v.dataset.held) v.play().catch(() => {});
    else v.pause();
  }), { threshold: 0.35 }) : null;

  function frame(m, name) {
    m = m || {};
    const title = m.title || name || "Video";
    const box = el("div", { class: "slot" });
    if (m.loop) {
      // loop: a short silent clip that plays by itself. file or youtube, if set, is the full clip behind the button.
      const v = el("video", { src: m.loop, poster: m.poster || null, preload: m.poster ? "none" : "metadata", muted: "", "aria-label": title + ", silent loop" });
      v.muted = true; v.loop = true; v.playsInline = true;
      const toggle = el("button", { class: "loop-btn loop-toggle", type: "button" });
      const label = () => {
        const word = v.paused ? "Play" : "Pause";
        toggle.textContent = word; toggle.setAttribute("aria-label", word + " loop: " + title);
      };
      toggle.addEventListener("click", () => {
        if (v.paused) { delete v.dataset.held; v.play().catch(() => {}); }
        else { v.dataset.held = "1"; v.pause(); }
      });
      v.addEventListener("play", label); v.addEventListener("pause", label); label();
      v.addEventListener("error", () => {
        if (draft && !box.querySelector(".slot-miss")) box.append(el("p", { class: "slot-miss", text: "Loop file not found: " + m.loop }));
      });
      if (calm || !loopWatch) v.dataset.held = "1";
      if (loopWatch) loopWatch.observe(v);
      box.append(v, toggle);
      if (m.file || ytOk(m.youtube)) {
        const more = el("button", { class: "loop-btn loop-full", type: "button", text: "Full clip", "aria-label": "Play the full clip: " + title });
        more.addEventListener("click", () => {
          if (loopWatch) loopWatch.unobserve(v);
          v.pause();
          let full;
          if (m.file) {
            full = el("video", { src: m.file, poster: m.poster || null, "aria-label": title });
            full.controls = true; full.playsInline = true; full.autoplay = true;
          } else full = ytFrame(m.youtube, title);
          box.classList.remove("looping");
          box.replaceChildren(full);
        });
        box.append(more);
      }
      box.classList.add("filled", "looping");
    } else if (m.file) {
      const v = el("video", { src: m.file, poster: m.poster || null, preload: "metadata", "aria-label": title });
      v.controls = true; v.muted = true; v.loop = true; v.playsInline = true;
      box.append(v); box.classList.add("filled");
    } else if (ytOk(m.youtube)) {
      // Nothing is requested from YouTube until the visitor clicks.
      const b = el("button", { class: "yt" + (m.poster ? " has-poster" : ""), type: "button", "aria-label": "Play video: " + title },
        el("span", { class: "yt-go", "aria-hidden": "true" }),
        el("span", { class: "yt-cap" }, el("span", { class: "yt-title", text: title }), el("small", { text: "Loads from YouTube" })));
      if (m.poster) b.style.backgroundImage = `url("${encodeURI(m.poster)}")`;
      b.addEventListener("click", () => {
        box.replaceChildren(ytFrame(m.youtube, title));
      });
      box.append(b); box.classList.add("filled");
    } else if (draft) {
      box.append(
        el("p", { class: "slot-name", text: name || title }),
        m.hint ? el("p", { class: "slot-hint", text: m.hint }) : null,
        el("span", { class: "soon", lang: "ja", "aria-hidden": "true", text: "準備中" }));
    } else {
      return null;   // published page: no empty frames
    }
    return box;
  }

  /* ---------- section shell ---------- */
  function section(id, data, cls, ...kids) {
    return el("section", { class: "band" + (cls ? " " + cls : ""), id, "data-tl": data.title },
      el("div", { class: "wrap sec" },
        el("div", { class: "rail" }, data.jp ? el("span", { class: "jp", lang: "ja", "aria-hidden": "true", text: data.jp }) : null),
        el("div", { class: "body" },
          data.banner
            ? el("h2", { class: "banner" }, el("img", { class: "banner-art", src: data.banner, alt: "" }),
                data.logo ? el("img", { class: "banner-logo", src: data.logo, alt: data.title }) : el("span", { text: data.title }))
            : el("h2", { text: data.title }),
          kids)));
  }

  function credit(item, wide) {
    const note = item.mine
      ? el("p", { class: "mine" }, rich(item.mine))
      : (draft && item.todo ? el("p", { class: "draft" }, el("b", { text: "To fill in: " }), item.todo) : null);
    const text = [
      el("h3", { text: item.title }),
      facts(item.facts),
      item.about ? el("p", { class: "about" }, rich(item.about)) : null,
      note,
      item.link && item.link[1] ? el("p", { class: "more" }, el("a", { href: item.link[1], ...ext(item.link[1]), text: item.link[0] })) : null,
    ];
    const media = frame(item.video, item.title + " video");
    return el("article", { class: "credit" + (wide && media ? " wide" : ""), id: slug(item.title), "data-mark": item.title },
      media, wide ? el("div", {}, text) : text);
  }

  const P = S.person, N = S.inari || S.natsu;   // "natsu" was the name of this block in older content files
  const out = [];

  /* ---------- intro ---------- */
  // Older content files had the roles in "name" and the name in "tagline"; both shapes work.
  const who = Array.isArray(P.name) ? (P.tagline || "") : P.name;
  const roles = P.roles || (Array.isArray(P.name) ? P.name : []);
  // About text and the list beside it live in the intro. Older content files kept them in a separate "about" block.
  const legacy = S.about || {};
  const aboutText = P.about || legacy.paragraphs || [];
  const kit = P.kit || [...(P.facts || []), ...(legacy.kit || [])];
  const kitRows = list => list.flatMap(([k, v]) => v === undefined ? [el("dd", { class: "solo" }, rich(k))] : [el("dt", { text: k }), el("dd", {}, rich(v))]);
  const reel = frame(S.showreel, S.showreel && S.showreel.title);
  out.push(el("section", { class: "hero", id: "intro", "data-tl": "Intro" },
    el("div", { class: "wrap stage" },
      P.art ? null : el("span", { class: "disc", "aria-hidden": "true" }),
      el("div", { class: "hero-scene" },
        P.art ? el("img", { class: "hero-art", src: P.art, alt: "", "aria-hidden": "true" }) : null,
        el("div", { class: "hero-top" },
        el("div", { class: "pitch" },
          el("p", { class: "roles" }, roles.map((r, i) =>
            el("span", { class: "role" }, i ? el("i", { class: "rule", "aria-hidden": "true" }) : null, el("span", { class: "t", text: r })))),
          P.statement ? el("p", { class: "statement" }, rich(P.statement)) : null),
        el("a", { class: "hero-title" + (N.logo ? " with-logo" : ""), href: "#inari", "aria-label": N.title + ", my horror game in development" },
          N.logo ? el("img", { class: "game-logo", src: N.logo, alt: "" }) : el("span", { class: "romaji", "aria-hidden": "true", text: N.title }),
          el("span", { class: "kanji", lang: "ja", "aria-hidden": "true", text: N.jp })))),
      aboutText.length || kit.length ? el("div", { class: "hero-about" },
        el("div", { class: "about-text" }, aboutText.map(t => el("p", {}, rich(t)))),
        el("dl", { class: "kit" }, kitRows(kit))) : null),
    reel ? el("div", { class: "wrap reel" }, reel) : null));

  /* ---------- Project Inari ---------- */
  out.push(section("inari", N, "",
    el("p", { class: "intro" }, el("strong", {}, rich(N.lead), " "), rich(N.text)),
    facts(N.facts, "row"),
    (g => g ? el("div", { class: "feature" }, g) : null)(frame(N.gameplay, "Gameplay capture")),
    N.systems && N.systems.length ? [
      el("h3", { class: "sub", text: "Systems" }),
      el("div", { class: "systems" }, N.systems.map(s =>
        el("div", { id: "sys-" + slug(s.title), "data-mark": s.title },
          frame(s, s.title), el("h4", { text: s.title }), el("p", {}, rich(s.text))))),
    ] : null,
    N.more && N.more.length ? [
      el("h3", { class: "sub", text: "Also in the project" }),
      el("table", { class: "rest" },
        el("thead", {}, el("tr", {}, ["System", "What it covers", "State"].map(t => el("th", { scope: "col", text: t })))),
        el("tbody", {}, N.more.map(([a, b, c]) => el("tr", {}, el("th", { scope: "row", text: a }), el("td", {}, rich(b)), el("td", { text: c }))))),
    ] : null));

  /* ---------- studio and recent work ---------- */
  for (const [id, data] of [["studio", S.studio], ["recent", S.recent]]) {
    if (!data || !data.items || !data.items.length) continue;
    out.push(section(id, data, "",
      data.text ? el("p", { class: "intro" }, rich(data.text)) : null,
      el("div", { class: "credits" }, data.items.map(i => credit(i, data.items.length === 1)))));
  }

  /* ---------- music ---------- */
  const M = S.music;
  if (M) {
    const T = M.trailers || {};
    const posters = (T.posters || []).filter(t => t.poster).map(t => {
      const img = el("img", { src: t.poster, alt: (t.title || "Campaign") + " poster", loading: "lazy" });
      return el("figure", { class: "poster" },
        t.link ? el("a", { href: t.link, ...ext(t.link) }, img) : img,
        T.showTitles && t.title ? el("figcaption", { text: t.title }) : null,
        t.audio ? el("audio", { src: t.audio, controls: "", preload: "none", "aria-label": "Music for " + (t.title || "this campaign") }) : null);
    });
    const bands = M.bands || (M.band ? [M.band] : []);
    out.push(section("music", M, "",
      T.title || posters.length ? [
        el("h3", { class: "sub first", text: T.title || "Trailer music" }),
        T.text ? el("p", { class: "sub-text" }, rich(T.text)) : null,
        posters.length ? el("div", { class: "posters" }, posters) : null,
      ] : null,
      bands.length ? [
        el("h3", { class: "sub", text: M.bandsTitle || "Band music" }),
        el("div", { class: "credits trio" }, bands.map(b => credit(b, false))),
      ] : null));
  }

  /* ---------- career ---------- */
  const K = S.career;
  if (K && K.items && K.items.length) out.push(section("career", K, "",
    K.text ? el("p", { class: "intro" }, rich(K.text)) : null,
    el("ol", { class: "career" + (K.items.some(i => i.text) ? "" : " brief") }, K.items.map(i => el("li", {},
      el("p", { class: "when", text: i.period }),
      el("div", { class: "what" }, el("h3", { text: i.title }), i.org ? el("p", { class: "org", text: i.org }) : null),
      i.text ? el("p", { class: "how" }, rich(i.text)) : null)))));

  /* ---------- top bar: name on the left, contact icons on the right; stays in view while scrolling ---------- */
  const ICONS = {
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 7.5 12 13.5l8.5-6"/></svg>',
    linkedin: '<span class="ico-in" aria-hidden="true">in</span>',
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8.5h3.2L8.6 6h6.8l1.4 2.5H20a1 1 0 0 1 1 1V18a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13.5" r="3.4"/></svg>',
    link: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 15 19 5M12 5h7v7M19 14v5H5V5h5"/></svg>',
  };
  const iconFor = url => /^mailto:/.test(url) ? "mail" : /linkedin\.com/.test(url) ? "linkedin" : /instagram\.com/.test(url) ? "instagram" : "link";
  const ways = (S.contact && S.contact.ways) || [];
  const bar = el("header", { class: "bar" },
    el("div", { class: "wrap bar-in" },
      el("h1", { class: "who" + (P.mark ? " marked" : "") }, el("a", { href: "#intro" },
        P.mark ? el("img", { class: "mark", src: P.mark, alt: "" }) : null, who)),
      el("nav", { class: "bar-links", "aria-label": "Contact" }, ways.map(([label, text, url, icon]) => {
        const a = el("a", { class: "ico", href: url, ...ext(url), title: label + ": " + text, "aria-label": label + ": " + text });
        const builtIn = () => { a.innerHTML = ICONS[iconFor(url)]; };
        if (icon) {
          // your own icon file; if it cannot be loaded, the built-in pictogram is shown instead
          const img = el("img", { src: icon, alt: "" });
          img.addEventListener("error", builtIn);
          a.append(img);
        } else builtIn();
        return a;
      }))));
  document.body.insertBefore(bar, root);

  root.replaceChildren(...out);

  const F = S.footer || {};
  if (F.logo) document.getElementById("foot").before(
    el("div", { class: "wrap sign" }, el("img", { src: F.logo, alt: F.logoAlt || "", loading: "lazy" })));
  document.getElementById("foot").replaceChildren(
    el("span", { text: F.copyright || "" }),
    el("span", {}, (F.links || []).map(([t, u]) => el("a", { href: u, text: t }))));
  if (draft) document.body.prepend(el("p", { class: "draft-bar", text: "Draft view: empty frames and notes are visible. Set draft to false in js/content.js before sharing the link." }));

  /* ---------- scroll animations ---------- */
  const motion = matchMedia("(prefers-reduced-motion: no-preference)").matches && "IntersectionObserver" in window;
  const heroEl = root.querySelector(".hero");
  if (motion) {
    document.documentElement.classList.add("motion");
    const watch = [];
    // headings rise out of a mask
    root.querySelectorAll(".body > h2").forEach(h => {
      const span = el("span", {}); span.append(...h.childNodes); h.append(span); watch.push(h);
    });
    // the red Japanese labels are written in, one character after the other
    root.querySelectorAll(".rail .jp").forEach(j => {
      const chars = [...j.textContent]; j.textContent = "";
      chars.forEach((c, i) => { const s = el("i", { text: c }); s.style.setProperty("--i", i); j.append(s); });
      watch.push(j);
    });
    // everything else fades up, neighbours one after the other; video frames open like a shutter
    const groups = [".hero-about > *", ".reel", ".body > .intro", ".facts.row", ".feature", ".sub", ".sub-text",
      ".systems > div", ".rest tbody tr", ".credit", ".poster", ".career li", ".ways > div"];
    root.querySelectorAll(groups.join(",")).forEach(n => {
      n.classList.add("rv");
      const sibs = [...n.parentElement.children].filter(c => c.tagName === n.tagName);
      n.style.setProperty("--d", Math.min(sibs.indexOf(n), 8));
      watch.push(n);
    });
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    watch.forEach(n => io.observe(n));
  }

  /* ---------- timeline ---------- */
  const sections = [...root.querySelectorAll(":scope > section[data-tl]")];
  const marked = [...root.querySelectorAll("[data-mark]")];
  const track = document.getElementById("tlTrack"), marks = document.getElementById("tlMarks");
  const head = document.getElementById("tlHead"), now = document.getElementById("tlNow");
  const top = n => n.getBoundingClientRect().top + scrollY;

  const blocks = sections.map(s => {
    const a = el("a", { class: "tl-block", href: "#" + s.id }, el("span", { text: s.dataset.tl }));
    track.append(a); return a;
  });
  const dots = marked.map(m => {
    const a = el("a", { class: "tl-mark", href: "#" + m.id, title: m.dataset.mark, "aria-label": "Jump to " + m.dataset.mark });
    marks.append(a); return a;
  });

  // The role lines shrink until the longest one fits its column.
  const rolesEl = root.querySelector(".roles");
  function fitRoles() {
    if (!rolesEl) return;
    rolesEl.style.fontSize = "";
    const avail = rolesEl.clientWidth, base = parseFloat(getComputedStyle(rolesEl).fontSize);
    let widest = 0;
    rolesEl.querySelectorAll(".t").forEach(t => {
      const r = document.createRange(); r.selectNodeContents(t);
      widest = Math.max(widest, r.getBoundingClientRect().width);
    });
    if (widest > avail && avail > 0) rolesEl.style.fontSize = Math.floor(base * avail / widest * 100) / 100 + "px";
  }

  let starts = [], H = 1;
  function layout() {
    fitRoles();
    H = document.documentElement.scrollHeight;
    starts = sections.map((s, i) => i === 0 ? 0 : top(s));
    blocks.forEach((a, i) => {
      const end = i + 1 < starts.length ? starts[i + 1] : H;
      a.style.left = (starts[i] / H * 100) + "%";
      a.style.width = ((end - starts[i]) / H * 100) + "%";
      a.classList.remove("tight");
      a.classList.toggle("tight", a.scrollWidth > a.clientWidth + 1);
    });
    // Items that sit side by side on the page would stack on one spot, so keep markers a few pixels apart.
    const w = marks.clientWidth; let last = -Infinity;
    dots.forEach((d, i) => {
      const x = Math.max(top(marked[i]) / H * w, last + 12);
      d.style.left = x + "px"; last = x;
    });
    update();
  }
  function update() {
    const vh = innerHeight, max = H - vh;
    const f = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    const y = scrollY + vh * f;                 // reading point: slides from top to bottom of the viewport
    if (motion && heroEl && scrollY < heroEl.offsetHeight) heroEl.style.setProperty("--sy", scrollY);   // the red disc drifts while the intro scrolls away
    head.style.left = (y / H * 100) + "%";
    let cur = 0;
    starts.forEach((s, i) => { if (s <= y + 1) cur = i; });
    blocks.forEach((a, i) => {
      a.classList.toggle("on", i === cur);
      if (i === cur) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
    now.textContent = sections[cur].dataset.tl;
  }
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", layout);
  new ResizeObserver(layout).observe(document.body);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  restyled.forEach(l => l.addEventListener("load", layout));
  layout();

  // If the page was opened with #section in the address, go there now that it exists.
  if (location.hash === "#natsu") history.replaceState(null, "", "#inari");   // old links keep working
  if (location.hash.length > 1) { const t = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (t) t.scrollIntoView(); }
})();
