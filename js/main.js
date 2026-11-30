(function () {
  "use strict";

  var stops = Array.prototype.slice.call(document.querySelectorAll(".stop"));
  var links = document.querySelectorAll(".trail a");
  var bar = document.getElementById("bar");
  var index = 0;

  // Shrink a page that is taller than the screen, so laptops never need to scroll.
  // Phones keep full-size text and may scroll inside the page instead.
  function fit() {
    var page = stops[index];
    var box = page.querySelector(".wrap");
    box.style.zoom = "";
    if (window.innerWidth < 861 || page.classList.contains("long")) return;
    var style = getComputedStyle(page);
    var room = page.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
    var height = box.getBoundingClientRect().height;
    if (height > room) box.style.zoom = Math.max(0.6, room / height - 0.005);
  }

  function indexFromAddress() {
    var found = stops.findIndex(function (s) { return "#" + s.id === location.hash; });
    return found < 0 ? 0 : found;
  }

  function render(moveFocus) {
    index = indexFromAddress();
    var page = stops[index];
    stops.forEach(function (s) { s.classList.toggle("on", s === page); });
    links.forEach(function (a) {
      if (a.getAttribute("href") === "#" + page.id) a.setAttribute("aria-current", "step");
      else a.removeAttribute("aria-current");
    });
    bar.style.transform = "scaleX(" + index / (stops.length - 1) + ")";
    window.scrollTo(0, 0);
    page.scrollTop = 0;
    fit();
    var title = page.querySelector("h1, h2");
    if (moveFocus && title) {
      title.setAttribute("tabindex", "-1");
      title.focus({ preventScroll: true });
    }
  }

  // Each switcher shows one panel at a time.
  document.querySelectorAll("[data-switch]").forEach(function (box) {
    var buttons = box.querySelectorAll("button[data-show]");
    function show(id) {
      buttons.forEach(function (b) {
        var on = b.dataset.show === id;
        b.setAttribute("aria-pressed", String(on));
        document.getElementById(b.dataset.show).hidden = !on;
      });
      if (box.hasAttribute("data-view")) box.setAttribute("data-view", id);
    }
    buttons.forEach(function (b) {
      b.addEventListener("click", function () { show(b.dataset.show); fit(); });
    });
    show(buttons[0].dataset.show);
  });

  // Presenter keys: right and left arrows (or a clicker's page keys) turn the page.
  document.addEventListener("keydown", function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    var dir = 0;
    if (e.key === "ArrowRight" || e.key === "PageDown") dir = 1;
    if (e.key === "ArrowLeft" || e.key === "PageUp") dir = -1;
    var next = stops[index + dir];
    if (!dir || !next || !welcome.hidden || viewer.open) return;
    e.preventDefault();
    location.hash = next.id;
  });

  // Browsers only allow sound after a click, so the visitor chooses at the welcome screen.
  var welcome = document.getElementById("welcome");
  var music = document.getElementById("music");
  var toggle = document.getElementById("sound");
  var behind = document.querySelectorAll(".trail, main");
  music.volume = 0.5;

  function showSound() {
    var on = !music.paused;
    toggle.setAttribute("aria-pressed", String(on));
    toggle.querySelector(".state").textContent = on ? "Music on" : "Music off";
  }
  function play() { music.play().catch(showSound); }
  music.addEventListener("play", showSound);
  music.addEventListener("pause", showSound);
  toggle.addEventListener("click", function () {
    if (music.paused) play(); else music.pause();
  });

  function enter(withSound) {
    if (withSound) play();
    welcome.hidden = true;
    behind.forEach(function (el) { el.inert = false; });
    document.body.classList.add("entered");
    fit();
    // Clear the door leaves even if the browser skipped their animation.
    setTimeout(function () {
      document.querySelectorAll(".leaf").forEach(function (leaf) { leaf.remove(); });
    }, 2300);
  }
  document.getElementById("enter-sound").addEventListener("click", function () { enter(true); });
  document.getElementById("enter-quiet").addEventListener("click", function () { enter(false); });

  toggle.hidden = false;
  welcome.hidden = false;
  behind.forEach(function (el) { el.inert = true; });
  document.getElementById("enter-sound").focus();

  // Click a photo to see it large.
  var viewer = document.getElementById("viewer");
  document.querySelectorAll("main figure img").forEach(function (img) {
    if (/\.svg$/.test(img.getAttribute("src"))) return;
    img.tabIndex = 0;
    function open() {
      var big = viewer.querySelector("img");
      big.src = img.getAttribute("src");
      big.alt = img.alt;
      var caption = img.closest("figure").querySelector("figcaption");
      viewer.querySelector("p").textContent = caption ? Array.prototype.map.call(caption.childNodes, function (n) { return n.textContent.trim(); }).filter(Boolean).join(" · ") : "";
      viewer.showModal();
    }
    img.addEventListener("click", open);
    img.addEventListener("keydown", function (e) { if (e.key === "Enter") open(); });
  });
  viewer.addEventListener("click", function (e) { if (e.target === viewer) viewer.close(); });

  document.body.classList.add("paged");
  window.addEventListener("hashchange", function () { render(true); });
  window.addEventListener("resize", fit);
  window.addEventListener("load", fit);
  document.addEventListener("toggle", fit, true);
  if (document.fonts) document.fonts.ready.then(fit);
  render(false);
})();
