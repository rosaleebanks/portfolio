/* ==========================================================
   Site engine: builds the menu, footer, and lists from data.js.
   You should not need to edit this file for normal updates.
   To add a page to the menu, add a line to PAGES below.
   ========================================================== */

const PAGES = [
  ["index.html", "Home"],
  ["research.html", "Research"],
  ["publications.html", "Publications"],
  ["teaching.html", "Teaching"],
  ["service.html", "Service"],
  ["cv.html", "CV"]
];

const CONTACT = {
  email: "Rosalee.Banks@temple.edu",
  linkedin: "https://www.linkedin.com/in/rosaleebanks/",
  temple: "https://liberalarts.temple.edu/directory/rosalee-banks"
};

/* Turn *text* into italics and escape anything unsafe. */
function fmt(s) {
  const safe = String(s || "")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return safe.replace(/\*(.+?)\*/g, "<em>$1</em>");
}
function maybeLink(text, link) {
  return link ? `<a href="${link}" target="_blank" rel="noopener">${text}</a>` : text;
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
      <a class="site-name" href="index.html">Rosalee Banks</a>
      <button class="menu-toggle" aria-expanded="false" aria-controls="site-nav">Menu</button>
      <nav class="site-nav" id="site-nav" aria-label="Main">${nav}</nav>
    </div>`;
  document.body.prepend(header);
  header.querySelector(".menu-toggle").addEventListener("click", e => {
    const nav = header.querySelector(".site-nav");
    const open = nav.classList.toggle("open");
    e.currentTarget.setAttribute("aria-expanded", open);
  });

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

/* ---------- Lists from data.js ---------- */
function buildLists() {
  const gallery = document.getElementById("gallery");
  if (gallery && SITE.photos && SITE.photos.length) {
    gallery.innerHTML = SITE.photos.map(ph =>
      `<figure><img src="${ph.src}" alt="${fmt(ph.caption)}" loading="lazy"><figcaption>${fmt(ph.caption)}</figcaption></figure>`
    ).join("");
    document.getElementById("gallery-section").hidden = false;
  }

  const homeNews = document.getElementById("news");
  if (homeNews) {
    const limit = Number(homeNews.dataset.limit || SITE.news.length);
    homeNews.innerHTML = SITE.news.slice(0, limit).map(n =>
      `<li><span class="when">${fmt(n.when)}</span><span>${fmt(n.text)}</span></li>`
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

  fill("ta-courses", SITE.taCourses.map(c => `<li>${fmt(c)}</li>`).join(""));
}

document.addEventListener("DOMContentLoaded", () => {
  buildChrome();
  if (typeof SITE !== "undefined") buildLists();
});
