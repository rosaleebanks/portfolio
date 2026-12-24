/* ==========================================================
   Secret pop-ups on the Home sticky note: "avid gamer" and "ceramics".
   The words are in index.html, the looks are in css/gaming.css and css/ceramics.css.
   To add another one, copy a line in ROOMS and an overlay in index.html.
   ========================================================== */
(function () {
  const ROOMS = [
    { hash: "#gaming", button: "gamer-button", overlay: "game-overlay", title: "Game Room | Rosalee Banks",
      fonts: "family=Bangers&family=Berkshire+Swash&family=Bowlby+One" +
        "&family=Cinzel+Decorative:wght@700&family=Fredoka:wght@700&family=Lilita+One&family=Limelight&family=Luckiest+Guy" +
        "&family=Orbitron:wght@900&family=Oswald:wght@700&family=Press+Start+2P&family=Rubik+Wet+Paint&family=Sigmar+One&family=Titan+One&family=VT323&family=Zen+Dots" },
    { hash: "#ceramics", button: "ceramics-button", overlay: "ceramics-overlay", title: "My Art | Rosalee Banks",
      fonts: "family=Abril+Fatface&family=Bowlby+One&family=Permanent+Marker&family=Shantell+Sans:wght@400;600;700&family=Shrikhand&family=Special+Elite&family=VT323" }
  ];
  const pageTitle = document.title;
  const root = document.documentElement;

  function setUp(room) {
    const opener = document.getElementById(room.button);
    const overlay = document.getElementById(room.overlay);
    const win = overlay.querySelector(".game-win");
    const maxBtn = overlay.querySelector(".gel-max");
    let fontsAsked = false;

    /* The fonts load only when someone is about to open the window. */
    function loadFonts() {
      if (fontsAsked) return;
      fontsAsked = true;
      const link = document.createElement("link");
      link.rel = "stylesheet"; link.href = "https://fonts.googleapis.com/css2?" + room.fonts + "&display=swap";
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
      document.title = on ? room.title : pageTitle;
      sync();
    }
    function open() {
      loadFonts();
      overlay.hidden = false;
      setMax(false);
      win.focus({ preventScroll: true });
    }
    /* Maximized has its own address, so the Back button and shared links work. */
    function clearAddress() {
      if (location.hash === room.hash) history.replaceState(null, "", location.pathname + location.search);
    }
    function close() {
      clearAddress();
      overlay.hidden = true;
      setMax(false);
      opener.focus({ preventScroll: true });
    }
    function toggleMax() {
      if (isMax()) { clearAddress(); setMax(false); }
      else { history.pushState(null, "", room.hash); setMax(true); }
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

    return { hash: room.hash, isOpen, isMax, open, close, setMax };
  }

  const rooms = ROOMS.map(setUp);

  function followAddress() {
    const wanted = rooms.find(r => r.hash === location.hash);
    rooms.forEach(r => {
      if (r === wanted || !r.isOpen()) return;
      if (wanted) r.close(); else if (r.isMax()) r.setMax(false);
    });
    if (wanted) { if (!wanted.isOpen()) wanted.open(); wanted.setMax(true); }
  }
  window.addEventListener("popstate", followAddress);
  if (document.readyState === "complete") followAddress();
  else window.addEventListener("load", followAddress);
})();
