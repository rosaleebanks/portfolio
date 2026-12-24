/* ==========================================================
   Secret game room: opens from "avid gamer" on the Home sticky note.
   The words are in index.html, the looks are in css/gaming.css.
   ========================================================== */
(function () {
  const FONTS = "https://fonts.googleapis.com/css2?family=Bangers&family=Berkshire+Swash&family=Bowlby+One" +
    "&family=Cinzel+Decorative:wght@700&family=Fredoka:wght@700&family=Lilita+One&family=Limelight&family=Luckiest+Guy" +
    "&family=Orbitron:wght@900&family=Oswald:wght@700&family=Press+Start+2P&family=Rubik+Wet+Paint&family=Sigmar+One&family=Titan+One&family=VT323&family=Zen+Dots&display=swap";

  const opener = document.getElementById("gamer-button");
  const overlay = document.getElementById("game-overlay");
  const win = overlay.querySelector(".game-win");
  const maxBtn = overlay.querySelector(".gel-max");
  const pageTitle = document.title;
  const root = document.documentElement;
  let fontsAsked = false;

  /* The game fonts load only when someone is about to open the window. */
  function loadFonts() {
    if (fontsAsked) return;
    fontsAsked = true;
    const link = document.createElement("link");
    link.rel = "stylesheet"; link.href = FONTS;
    document.head.append(link);
  }

  const isOpen = () => !overlay.hidden;
  const isMax = () => overlay.classList.contains("max");

  /* The page behind can't be clicked or tabbed to. The site tabs work again once maximized. */
  function sync() {
    const header = document.querySelector(".site-header");
    document.querySelectorAll(".home-hero, main, .site-footer").forEach(el => { el.inert = isOpen(); });
    if (header) {
      header.inert = isOpen() && !isMax();
      overlay.style.setProperty("--game-top", header.offsetHeight + "px");
    }
    const bar = innerWidth - root.clientWidth;
    if (isOpen() && bar > 0) document.body.style.paddingRight = bar + "px";
    if (!isOpen()) document.body.style.paddingRight = "";
    root.style.overflow = isOpen() ? "hidden" : "";
  }

  function setMax(on) {
    overlay.classList.toggle("max", on);
    win.setAttribute("aria-modal", String(!on));
    maxBtn.setAttribute("aria-label", on ? "Back to small window" : "Maximize");
    maxBtn.title = on ? "Back to small window" : "Maximize";
    document.title = on ? "Game Room | Rosalee Banks" : pageTitle;
    sync();
  }
  function open() {
    loadFonts();
    overlay.hidden = false;
    setMax(false);
    win.focus({ preventScroll: true });
  }
  /* Maximized has its own address (#gaming), so the Back button and shared links work. */
  function clearAddress() {
    if (location.hash === "#gaming") history.replaceState(null, "", location.pathname + location.search);
  }
  function close() {
    clearAddress();
    overlay.hidden = true;
    setMax(false);
    opener.focus({ preventScroll: true });
  }
  function toggleMax() {
    if (isMax()) { clearAddress(); setMax(false); }
    else { history.pushState(null, "", "#gaming"); setMax(true); }
  }

  opener.addEventListener("pointerenter", loadFonts);
  opener.addEventListener("focus", loadFonts);
  opener.addEventListener("click", open);
  overlay.querySelector(".gel-close").addEventListener("click", close);
  overlay.querySelector(".gel-min").addEventListener("click", () => isMax() ? toggleMax() : close());
  maxBtn.addEventListener("click", toggleMax);
  overlay.querySelector(".game-foot button").addEventListener("click", close);
  overlay.addEventListener("click", e => { if (e.target === overlay) close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && isOpen()) close(); });
  window.addEventListener("resize", () => { if (isOpen()) sync(); });

  function followAddress() {
    if (location.hash === "#gaming") { if (!isOpen()) open(); setMax(true); }
    else if (isOpen() && isMax()) setMax(false);
  }
  window.addEventListener("popstate", followAddress);
  if (document.readyState === "complete") followAddress();
  else window.addEventListener("load", followAddress);
})();
