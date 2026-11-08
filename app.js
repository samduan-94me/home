/* =====================================================================
   94me site engine — shared by samduan.94me.fyi and home.94me.fyi.
   It reads window.SITE (from profile.js or sites.js) and builds the page.
   You normally only edit the data file, not this one.
   ===================================================================== */

(() => {
  const S = window.SITE || {};
  const $ = (id) => document.getElementById(id);

  /* ---------- tiny DOM helper ---------- */
  function h(tag, attrs = {}, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else if (k === "html") n.innerHTML = v; // only used for our own icon SVGs
      else n.setAttribute(k, v === true ? "" : v);
    }
    for (const c of kids.flat()) if (c != null && c !== false) n.append(c instanceof Node ? c : String(c));
    return n;
  }

  /* ---------- icons (inline SVG) ---------- */
  const P = {
    linkedin: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.84-2.05 3.78-2.05C20.6 8.65 21 11.2 21 14.5V21h-4v-5.8c0-1.4 0-3.2-1.95-3.2s-2.25 1.5-2.25 3.1V21H9z",
    github: "M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z",
    mail: "M3 5h18v14H3zM3 6l9 7 9-7",
    chat: "M4 4h16v12H8l-4 4z",
    sun: "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 1v3M12 20v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M1 12h3M20 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1",
    moon: "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z",
    arrow: "M7 17 17 7M8 7h9v9",
    star: "M12 2l3 7 7 .6-5.3 4.7 1.6 7.2L12 17.8 5.7 21.5l1.6-7.2L2 9.6 9 9z",
    play: "M8 5v14l11-7z",
    link: "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1",
  };
  const FILLED = new Set(["linkedin", "github", "star", "play"]);
  const icon = (name) => h("span", {
    html: `<svg class="i" viewBox="0 0 24 24" aria-hidden="true" ${FILLED.has(name)
      ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"'}><path d="${P[name] || P.link}"/></svg>`,
    style: "display:contents",
  });

  /* ---------- link detection ---------- */
  function detect(item) {
    let u;
    try { u = new URL(item.url, location.href); } catch { return { kind: "link", label: "Link" }; }
    const host = u.hostname.replace(/^(www|m)\./, "");
    const p = u.pathname.split("/").filter(Boolean);

    if (item.kind === "site" || host.endsWith("94me.fyi")) return { kind: "site", label: "Site", host };

    const ytId = host === "youtu.be" ? p[0]
      : host.endsWith("youtube.com") ? (u.searchParams.get("v") || (["shorts", "embed", "live"].includes(p[0]) && p[1])) : null;
    if (ytId) return { kind: "video", label: "YouTube", embed: `https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1`, thumb: `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg` };

    if (host === "vimeo.com" && /^\d+$/.test(p[0] || "")) return { kind: "video", label: "Vimeo", embed: `https://player.vimeo.com/video/${p[0]}${p[1] ? `?h=${p[1]}` : ""}` };
    if (host === "loom.com" && ["share", "embed"].includes(p[0]) && p[1]) return { kind: "video", label: "Loom", embed: `https://www.loom.com/embed/${p[1]}` };
    if (host === "scratch.mit.edu" && p[0] === "projects" && /^\d+$/.test(p[1] || "")) return { kind: "game", label: "Scratch", embed: `https://scratch.mit.edu/projects/${p[1]}/embed` };
    if (host === "github.com" && p.length >= 2) return { kind: "repo", label: "GitHub", repo: `${p[0]}/${p[1].replace(/\.git$/, "")}` };

    const chats = { "discord.gg": "Discord", "discord.com": "Discord", "slack.com": "Slack", "zoom.us": "Zoom", "meet.google.com": "Meet", "teams.microsoft.com": "Teams", "t.me": "Telegram", "chat.whatsapp.com": "WhatsApp" };
    for (const [d, name] of Object.entries(chats)) if (host === d || host.endsWith("." + d)) return { kind: "chat", label: name };

    if (/\.(png|jpe?g|gif|webp|svg)$/i.test(u.pathname)) return { kind: "image", label: "Image" };
    return { kind: "link", label: host };
  }

  /* ---------- cards ---------- */
  function frame(src, title, game) {
    return h("div", { class: `media${game ? " game" : ""}` },
      h("iframe", { src, title, loading: "lazy", allowfullscreen: true, allow: "autoplay; fullscreen; picture-in-picture; encrypted-media" }));
  }

  function siteShot(item, info) {
    const shot = h("div", { class: "site-shot" },
      h("div", { class: "bar" }, h("i"), h("i"), h("i"), h("code", {}, info.host || item.url)),
      h("div", { class: "face" }, item.emoji || (item.title || "?").trim().charAt(0).toUpperCase()));
    // Opt-in live preview: a scaled-down iframe of the real site
    if (item.preview && item.status !== "soon") {
      const f = h("iframe", { src: item.url, title: `${item.title} preview`, loading: "lazy", tabindex: "-1", "aria-hidden": "true" });
      shot.append(f);
      new ResizeObserver(([e]) => { f.style.transform = `scale(${e.contentRect.width / 1280})`; }).observe(shot);
    }
    return shot;
  }

  function card(item) {
    const info = detect(item);
    const title = item.title || info.label;
    let top = null;

    if (info.thumb) {
      top = h("button", { class: "media poster", "aria-label": `Play ${title}`, onclick: (e) => e.currentTarget.replaceWith(frame(info.embed, title)) },
        h("img", { src: info.thumb, alt: "", loading: "lazy" }), h("span", { class: "play" }, icon("play")));
    } else if (info.embed) top = frame(info.embed, title, info.kind === "game");
    else if (info.kind === "image") top = h("img", { class: "media", src: item.url, alt: title, loading: "lazy", style: "object-fit:cover" });
    else if (info.kind === "site") top = siteShot(item, info);

    const status = item.status === "soon" ? h("span", { class: "badge" }, "Coming soon")
      : info.kind === "site" ? h("span", { class: "badge live" }, "Live") : null;

    const stats = h("div", { class: "stats" });
    const body = h("div", { class: "card-body" },
      h("div", { class: "meta" }, item.owner || info.label, status),
      h("h3", {}, h("a", { href: item.url, target: "_blank", rel: "noopener" }, title)),
      item.note && h("p", {}, item.note),
      item.tags?.length && h("div", { class: "tags" }, item.tags.map((t) => h("span", { class: "tag" }, t))),
      stats);

    const el = h("article", { class: `card kind-${info.kind}${item.status === "soon" ? " soon" : ""}`, "data-tags": (item.tags || []).join("|") }, top, body);
    if (info.repo) fillRepo(info.repo, stats, body);
    if (info.kind === "site") stats.append(h("span", {}, icon("arrow"), "Visit"));
    return el;
  }

  async function fillRepo(repo, stats, body) {
    stats.append(h("span", {}, icon("github"), repo));
    try {
      const r = await (await fetch(`https://api.github.com/repos/${repo}`)).json();
      if (!r.full_name) return;
      if (r.description && !body.querySelector("p")) body.insertBefore(h("p", {}, r.description), stats);
      stats.replaceChildren(...[
        r.language && h("span", {}, h("i", { class: "dot-lang" }), r.language),
        h("span", {}, icon("star"), r.stargazers_count),
        h("span", {}, "Updated " + new Date(r.pushed_at).toLocaleDateString(undefined, { month: "short", year: "numeric" })),
      ].filter(Boolean));
    } catch { /* offline or rate-limited: keep the simple version */ }
  }

  /* ---------- page ---------- */
  function linkButton(l) {
    const guess = /linkedin\.com/.test(l.url) ? "linkedin" : /github\.com/.test(l.url) ? "github" : /^mailto:/.test(l.url) ? "mail" : "link";
    return h("a", { class: "btn", href: l.url, target: /^mailto:/.test(l.url) ? null : "_blank", rel: "noopener" }, icon(l.icon || guess), l.label);
  }

  function build() {
    document.title = S.title || S.name || "94me";
    $("brand").replaceChildren(S.brand || S.name || "94me", S.brandSuffix ? h("span", {}, S.brandSuffix) : "");

    // Hero
    const av = $("avatar");
    if (S.avatar && /[./]/.test(S.avatar)) av.replaceChildren(h("img", { src: S.avatar, alt: S.name }));
    else av.textContent = S.avatar || (S.name || "?").split(/\s+/).map((w) => w[0]).join("").slice(0, 2);
    $("eyebrow").textContent = S.eyebrow || "";
    $("name").textContent = S.name || "";
    $("role").textContent = S.role || "";
    $("bio").textContent = S.bio || "";
    $("links").replaceChildren(...(S.links || []).map(linkButton));

    // Chat button in the top bar
    if (S.chat?.url) $("chat").replaceChildren(h("a", { class: "btn primary", href: S.chat.url, target: "_blank", rel: "noopener" }, icon("chat"), h("span", { class: "label-long" }, S.chat.label || "Chat")));

    // Sections
    const sections = (S.sections || []).filter((s) => s.items?.length);
    $("nav").replaceChildren(...sections.map((s) => h("a", { href: `#${s.id}` }, s.title)), S.contact ? h("a", { href: "#contact" }, "Contact") : "");
    $("sections").replaceChildren(...sections.map((s) =>
      h("section", { class: `section layout-${s.layout || "grid"}`, id: s.id },
        h("div", { class: "section-head" }, h("h2", {}, s.title), s.intro && h("p", {}, s.intro)),
        h("div", { class: "grid" }, s.items.map(card)))));

    // Tag filters
    const tags = [...new Set(sections.flatMap((s) => s.items.flatMap((i) => i.tags || [])))];
    if (tags.length > 1) {
      const chips = ["All", ...tags].map((t) => h("button", { class: "chip", "aria-pressed": String(t === "All"), onclick: () => filter(t) }, t));
      $("filters").replaceChildren(...chips);
    }

    // Contact block
    if (S.contact) {
      $("contact").replaceChildren(
        h("div", {}, h("h2", {}, S.contact.title || "Get in touch"), S.contact.text && h("p", {}, S.contact.text)),
        h("div", { class: "links" },(S.contact.links || []).map(linkButton)));
    } else $("contact").remove();

    $("footer-left").textContent = S.footer || `© ${new Date().getFullYear()} ${S.name || ""}`;

    // Optional embedded chat widget (any provider's <script src>)
    if (S.chatWidget?.src) {
      const s = h("script", { src: S.chatWidget.src, async: true, ...(S.chatWidget.attrs || {}) });
      document.body.append(s);
    }
  }

  function filter(tag) {
    document.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c.textContent === tag)));
    document.querySelectorAll(".card").forEach((c) => { c.hidden = tag !== "All" && !c.dataset.tags.split("|").includes(tag); });
    document.querySelectorAll(".section").forEach((s) => { s.hidden = !s.querySelector(".card:not([hidden])"); });
  }

  /* ---------- light / dark toggle ---------- */
  function theme() {
    const root = document.documentElement;
    const btn = $("theme");
    const isDark = () => root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    const paint = () => { btn.replaceChildren(icon(isDark() ? "sun" : "moon")); btn.setAttribute("aria-label", isDark() ? "Switch to light mode" : "Switch to dark mode"); };
    try { const t = localStorage.getItem("theme"); if (t) root.dataset.theme = t; } catch {}
    btn.addEventListener("click", () => {
      root.dataset.theme = isDark() ? "light" : "dark";
      try { localStorage.setItem("theme", root.dataset.theme); } catch {}
      paint();
    });
    paint();
  }

  theme();
  build();
})();
