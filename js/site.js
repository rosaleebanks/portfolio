/* ==========================================================
   Site engine: builds the menu, footer, and lists from data.js.
   You should not need to edit this file for normal updates.
   To add a page to the menu, add a line to PAGES below.
   ========================================================== */

const PAGES = [
  ["index.html", "Home"],
  ["research.html", "Research &amp; Publications"],
  ["teaching.html", "Teaching"],
  ["service.html", "Service"],
  ["guest-lectures.html", "Guest Lecture"],
  ["content.html", "Content"],
  ["cv.html", "CV"]
];

const CONTACT = {
  email: "Rosalee.Banks@temple.edu",
  linkedin: "https://www.linkedin.com/in/rosaleebanks/",
  temple: "https://liberalarts.temple.edu/directory/rosalee-banks"
};

/* Visitor stats (Statcounter). Off until both values are filled in.
   Rosalee: open the site once with ?me=1 on the end to skip counting
   your own visits in that browser. ?me=0 turns counting back on. */
const STATS = { project: "", security: "" };

function countVisit() {
  const me = new URLSearchParams(location.search).get("me");
  try {
    if (me === "1") localStorage.setItem("skipStats", "1");
    if (me === "0") localStorage.removeItem("skipStats");
    if (localStorage.getItem("skipStats")) return;
  } catch (e) { /* storage is blocked: count as normal */ }
  if (me === "1" || !STATS.project || !STATS.security) return;
  if (location.hostname !== "rosaleebanks.github.io") return;
  window.sc_project = Number(STATS.project);
  window.sc_invisible = 1;
  window.sc_security = STATS.security;
  window.sc_https = 1;
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://statcounter.com/counter/counter_xhtml.js";
  document.head.append(s);
}

/* Turn *text* into italics and escape anything unsafe. */
function fmt(s) {
  const safe = String(s || "")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return safe.replace(/\*(.+?)\*/g, "<em>$1</em>");
}
function maybeLink(text, link) {
  if (!link) return text;
  return /^https?:/.test(link) ? `<a href="${link}" target="_blank" rel="noopener">${text}</a>` : `<a href="${link}">${text}</a>`;
}
function fill(id, html) {
  const el = document.getElementById(id);
  if (el) el.innerHTML = html;
}

/* ---------- Header and footer ---------- */
function buildChrome() {
  const here = location.pathname.split("/").pop() || "index.html";
  const nav = PAGES.map(([href, label]) =>
    `<a href="${href}"${href === here ? ' class="active" aria-current="page"' : ""}>${label}</a>`
  ).join("");

  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <div class="wrap">
      <a class="site-name" href="index.html">Rosalee's Website</a>
      <nav class="site-nav" id="site-nav" aria-label="Main">${nav}</nav>
    </div>`;
  /* Home page: show the corner name only after the big name scrolls away. */
  const bigName = document.querySelector(".home-hero .wordart");
  if (bigName) header.classList.add("name-hidden");
  document.body.prepend(header);
  if (bigName) {
    new IntersectionObserver(([entry]) =>
      header.classList.toggle("name-hidden", entry.isIntersecting),
      { rootMargin: `-${header.offsetHeight}px 0px 0px 0px` }
    ).observe(bigName);
  }

  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="wrap">
      <div>
        <p><strong>Rosalee Banks, M.A.</strong></p>
        <p>Department of Criminal Justice, Temple University</p>
        <p>514 Gladfelter Hall, 1115 Polett Walk, Philadelphia, PA 19122</p>
      </div>
      <div>
        <p><a href="mailto:${CONTACT.email}">${CONTACT.email}</a></p>
        <p><a href="${CONTACT.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
           &nbsp;|&nbsp; <a href="${CONTACT.temple}" target="_blank" rel="noopener">Temple profile</a></p>
        <p>&copy; ${new Date().getFullYear()} Rosalee Banks</p>
      </div>
    </div>`;
  document.body.append(footer);
}

/* ---------- News carousel ---------- */
function isExternal(url) { return /^https?:\/\//.test(url); }

function buildCarousel() {
  const box = document.getElementById("news-carousel");
  if (!box) return;
  const track = box.querySelector(".carousel-track");
  const dots = box.querySelector(".carousel-dots");
  track.innerHTML = SITE.news.map(n => {
    const ext = isExternal(n.link) ? ' target="_blank" rel="noopener"' : "";
    return `<a class="news-card" href="${n.link}"${ext}>
      <div class="news-img"><img src="${n.image}" alt="${fmt(n.alt || n.title)}" loading="lazy"></div>
      <div class="news-body">
        <span class="label">${fmt(n.when)}</span>
        <h3>${fmt(n.title).replace(/\n/g, "<br>")}</h3>
        <span class="go">${isExternal(n.link) ? "Read the article" : "Learn more"} &rarr;</span>
      </div>
    </a>`;
  }).join("");
  const cards = [...track.children];
  dots.innerHTML = cards.map((_, i) =>
    `<button aria-label="Go to news item ${i + 1}"></button>`).join("");
  const dotBtns = [...dots.children];

  const step = () => cards[0].getBoundingClientRect().width + 24;
  box.querySelector(".prev").addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
  box.querySelector(".next").addEventListener("click", () => track.scrollBy({ left: step(), behavior: "smooth" }));
  dotBtns.forEach((b, i) => b.addEventListener("click", () =>
    track.scrollTo({ left: cards[i].offsetLeft - track.offsetLeft, behavior: "smooth" })));

  const update = () => {
    const i = Math.round(track.scrollLeft / step());
    dotBtns.forEach((b, j) => b.classList.toggle("on", j === i));
    box.querySelector(".prev").disabled = track.scrollLeft < 5;
    box.querySelector(".next").disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 5;
  };
  track.addEventListener("scroll", () => requestAnimationFrame(update));
  window.addEventListener("resize", update);
  update();
}

/* ---------- Lists from data.js ---------- */
function buildLists() {
  const gallery = document.getElementById("gallery");
  if (gallery && SITE.photos && SITE.photos.length) {
    gallery.innerHTML = SITE.photos.map(ph =>
      `<figure><img src="${ph.src}" alt="${fmt(ph.caption)}" loading="lazy"><figcaption>${fmt(ph.caption)}</figcaption></figure>`
    ).join("");
    document.getElementById("gallery-section").hidden = false;
  }

  buildCarousel();

  const shops = document.getElementById("shop-links");
  if (shops && SITE.shops) {
    shops.innerHTML = SITE.shops.filter(x => x.link).map(x =>
      `<a class="button" href="${x.link}" target="_blank" rel="noopener">Shop my ${fmt(x.name)} &#10022;</a>`
    ).join("");
  }

  fill("publications", SITE.publications.map(p =>
    `<li>${fmt(p.authors).replace("Banks, R.", "<strong>Banks, R.</strong>")} (${fmt(p.year)}).
      ${maybeLink(fmt(p.title), p.link)}. ${fmt(p.venue)}</li>`
  ).join(""));

  fill("talks", SITE.talks.map(t =>
    `<li>${fmt(t.authors).replace("Banks, R.", "<strong>Banks, R.</strong>")} (${fmt(t.date)}).
      ${maybeLink(fmt(t.title), t.link)}. ${fmt(t.event)}</li>`
  ).join(""));

  fill("media", SITE.media.map(m =>
    `<li><em>${fmt(m.outlet)}</em> (${fmt(m.date)}). ${maybeLink(fmt(m.title), m.link)}.</li>`
  ).join(""));

  fill("courses", SITE.courses.map(c =>
    `<div class="card">
      <span class="label">${fmt(c.term)}</span>
      <h3>${fmt(c.code)} ${fmt(c.name)}</h3>
      <p class="meta">Temple University &middot; ${fmt(c.format)}</p>
      <p>${fmt(c.text)}</p>
    </div>`
  ).join(""));

  fill("creations", (SITE.creations || []).map(c => {
    const inner = `
      <span class="label">${fmt(c.type)} &middot; ${fmt(c.year)}</span>
      <h3>${fmt(c.title)}</h3>
      <p class="meta">${fmt(c.where)}</p>
      <p>${fmt(c.text)}</p>
      ${c.link ? '<span class="go">See it &rarr;</span>' : ""}`;
    return c.link
      ? `<a class="tile create-card" href="${c.link}" target="_blank" rel="noopener">${inner}</a>`
      : `<div class="tile create-card">${inner}</div>`;
  }).join(""));

  fill("ta-courses", SITE.taCourses.map(c => `<li>${fmt(c)}</li>`).join(""));
}

/* ---------- Photo pop-up windows: the red button closes one ---------- */
function buildPopups() {
  document.querySelectorAll(".popups").forEach(box => {
    box.querySelectorAll(".popup").forEach(win => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "popup-close";
      btn.setAttribute("aria-label", "Close photo");
      win.prepend(btn);
      btn.addEventListener("click", () => {
        win.classList.add("closing");
        setTimeout(() => {
          win.classList.add("closed");
          const next = box.querySelector(".popup:not(.closed) .popup-close");
          if (next) next.focus({ preventScroll: true });
          else box.classList.add("all-closed");
        }, 200);
      });
    });
  });
}

function startSite() {
  buildChrome();
  buildPopups();
  if (typeof SITE !== "undefined") buildLists();
  countVisit();
}
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startSite);
} else {
  startSite();
}
