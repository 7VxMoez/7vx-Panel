/* 7vx Panel website: icons, menu, feature cards and the click-through demo.
   window.DEMO (demo.js) is written by tools/capture_web.py from the real app. */
(function () {
  "use strict";
  var D = window.DEMO, W = D.w, H = D.h;

  var ICONS = {
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/>',
    pointer: '<path d="M9 9l5 12 1.8-5.2L21 14Z"/><path d="M7.2 2.2 8 5.1"/><path d="m5.1 8-2.9-.8"/><path d="M14 4.1 12 6"/><path d="m6 12-1.9 2"/>',
    box: '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
    spark: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 3v4"/><path d="M21 5h-4"/>',
    expand: '<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',
    eye_off: '<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.5 13.5 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><path d="M2 2l20 20"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    external: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    menu: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
    arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V5l8-3 8 3z"/>',
    undo: '<path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-15-6.7L3 13"/>',
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-4-4L6 21"/>',
    keyboard: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 13h.01M18 13h.01M9 15h6"/>',
    phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
    gauge: '<path d="M12 14l4-4"/><path d="M3.3 19a10 10 0 1 1 17.4 0"/>',
    rocket: '<path d="M5 15c-2 1-2 5-2 5s4 0 5-2"/><path d="M9 15l-1-1c1-5 5-10 12-11-1 7-6 11-11 12z"/><circle cx="15" cy="9" r="1.5"/>',
    drive: '<path d="M22 12H2"/><path d="M5.5 5h13L22 12v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z"/><path d="M6 16h.01M10 16h.01"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    pulse: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    youtube: '<path d="M2.5 17a24 24 0 0 1 0-10 2 2 0 0 1 1.4-1.4 50 50 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24 24 0 0 1 0 10 2 2 0 0 1-1.4 1.4 50 50 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/>',
    tiktok: '<path d="M9 12a4 4 0 1 0 4 4V3c.6 2.6 2.4 4.4 5 5"/>',
    discord: '<path d="M8.6 5.4A15 15 0 0 0 5 6.6C2.8 9.8 2.2 13 2.4 16.2c1.4 1.1 2.9 1.8 4.4 2.2l1-1.7"/><path d="M15.4 5.4c1.3.2 2.5.6 3.6 1.2 2.2 3.2 2.8 6.4 2.6 9.6-1.4 1.1-2.9 1.8-4.4 2.2l-1-1.7"/><path d="M7 16c3.2 1.4 6.8 1.4 10 0"/><path d="M8.6 5.4c2.3-.6 4.5-.6 6.8 0"/><circle cx="9" cy="12" r="1.2"/><circle cx="15" cy="12" r="1.2"/>'
  };
  function ico(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + "</svg>";
  }
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  document.querySelectorAll("[data-ico]").forEach(function (e) {
    e.insertAdjacentHTML("afterbegin", ico(e.getAttribute("data-ico")));
  });

  var menuBtn = document.querySelector(".menu-btn"), menu = document.querySelector(".mobile-menu");
  menuBtn.addEventListener("click", function () {
    menu.hidden = !menu.hidden;
    menuBtn.setAttribute("aria-expanded", String(!menu.hidden));
  });
  menu.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { menu.hidden = true; menuBtn.setAttribute("aria-expanded", "false"); }
  });

  // ------------------------------------------------------------------ demo
  var frame = document.getElementById("demo-frame"), win = document.getElementById("win");
  var current = "", history = [], scroller = null, toasts = null, loadingTimer = 0;
  var ALIAS = { display: "display_game" };
  var TITLES = { loading: "Loading screen" };

  function src(name) { return "assets/pages/" + name + ".webp"; }
  function page(name) { return name.split("_")[0]; }

  function toast(text) {
    var t = el("div", "w-toast", "<p></p>");
    t.firstChild.textContent = text;
    toasts.innerHTML = "";
    toasts.appendChild(t);
    setTimeout(function () { t.remove(); }, 3200);
  }

  function spot(s, dx, dy, parent) {
    var b = el("button", "hs" + (s.off ? " off" : ""));
    b.type = "button";
    b.style.cssText = "left:" + (s.r[0] + dx) + "px;top:" + (s.r[1] + dy) + "px;width:" + s.r[2] + "px;height:" + s.r[3] + "px";
    var label = s.go === "back" ? "Back" : s.go ? "Open " + (TITLES[s.go] || s.go.replace("_", " ")) : (s.t || "Control");
    b.setAttribute("aria-label", label);
    if (!s.go) b.tabIndex = -1;
    b.addEventListener("click", function () {
      if (s.go === "back") { if (history.length) show(history.pop(), false); }
      else if (s.go === "loading") loading();
      else if (s.go) show(s.go, true);
      else if (!s.off) toast((s.t ? "“" + s.t + "” works" : "This control works") + " in the real app. This demo never touches your PC.");
    });
    parent.appendChild(b);
  }

  function show(name, remember) {
    name = ALIAS[name] || name;
    var state = D.states[name];
    if (!state) return;
    var keep = scroller && page(current) === page(name) && /pending|keys/.test(name + current) ? scroller.scrollTop : 0;
    if (remember && current && current !== name) history.push(current);
    current = name;
    clearTimeout(loadingTimer);
    win.innerHTML = "";

    var chrome = el("img", "w-chrome");
    chrome.src = src(state.img);
    chrome.alt = "7vx Panel, " + name.replace("_", " ") + " screen";
    win.appendChild(chrome);
    state.spots.forEach(function (s) { spot(s, 0, 0, win); });

    var v = state.view;
    scroller = el("div", "w-scroll");
    scroller.style.cssText = "left:" + v[0] + "px;top:" + v[1] + "px;width:" + v[2] + "px;height:" + v[3] + "px";
    var inner = el("div", "w-inner");
    inner.style.cssText = "width:" + state.size[0] + "px;height:" + (state.scroll ? state.size[1] : v[3]) + "px";
    if (state.scroll) {
      var whole = el("img");
      whole.src = src(state.scroll);
      whole.alt = "";
      whole.style.cssText = "width:" + state.size[0] + "px;height:" + state.size[1] + "px";
      inner.appendChild(whole);
      scroller.classList.add("solid");
    }
    state.inner.forEach(function (s) { spot(s, 0, 0, inner); });
    scroller.appendChild(inner);
    win.appendChild(scroller);
    scroller.scrollTop = keep;
    toasts = el("div", "w-toasts");
    win.appendChild(toasts);
  }

  function loading() {
    var cover = el("button", "w-loading", '<img src="' + src("loading") + '" alt="7vx loading screen">');
    cover.type = "button";
    cover.setAttribute("aria-label", "Close the loading screen");
    function done() {
      clearTimeout(loadingTimer);
      cover.remove();
      toast("In the app this screen closes when PUBG is up.");
    }
    cover.addEventListener("click", done);
    win.appendChild(cover);
    loadingTimer = setTimeout(done, 4500);
  }

  function fit() {
    var full = document.fullscreenElement === frame;
    var aw = full ? window.innerWidth : frame.clientWidth;
    var scale = full ? Math.min(aw / W, window.innerHeight / H) : aw / W;
    win.style.transform = "scale(" + scale + ")";
    win.style.left = full ? (aw - W * scale) / 2 + "px" : "0";
    win.style.top = full ? (window.innerHeight - H * scale) / 2 + "px" : "0";
  }
  new ResizeObserver(fit).observe(frame);
  document.addEventListener("fullscreenchange", fit);
  document.getElementById("fs-btn").addEventListener("click", function () {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (frame.requestFullscreen) frame.requestFullscreen();
  });
  show("library", false);
  fit();

  // ------------------------------------------------------------------ feature cards
  [["library", "grid", "Library", "Your GameLoop apps on one screen. Open PUBG, Android Settings or the Play Store, or install an APK."],
   ["display_game", "monitor", "Display & Graphics", "Resolution, render detail, PUBG's frame rate and quality, with four quick presets."],
   ["display_engine", "cpu", "Engine & hardware", "Vulkan or OpenGL, how many cores and how much memory GameLoop gets, and a lite Android."],
   ["display_picture", "image", "Picture", "Sharper textures, VSync and edge smoothing on NVIDIA cards, plus GameLoop's frame generation."],
   ["keys", "keyboard", "Mouse & Keys", "Your own key profiles or GameLoop's keys. Change or free any key, set the wheel order and mouse speed."],
   ["display_overlay", "pulse", "Overlay & benchmark", "FPS, frame time, CPU and GPU on top of the game, key names over the buttons, and a 60-second test."],
   ["device", "phone", "Device", "Choose the phone PUBG sees, and put GameLoop's own one back when you like."],
   ["performance", "gauge", "Performance", "Game Mode, recording, mouse, graphics card and power plan, each one undoable."],
   ["boost", "rocket", "Game Boost", "Quiet the Android inside GameLoop so PUBG comes first."],
   ["storage", "drive", "Backups & cleaner", "Keep copies of PUBG's settings and clear GameLoop's logs and web caches."],
   ["pccheck", "search", "PC Check", "Virtualization, Game Mode and free memory at a glance, with safe fixes."],
   ["health", "shield", "Health & Setup", "What still needs doing before you play, and a report if you need help."]
  ].forEach(function (f) {
    var card = el("button", "card", '<div class="card-top"><span class="card-ico">' + ico(f[1]) + "</span></div><h3>" + f[2] +
      "</h3><p>" + f[3] + '</p><span class="open">Open in the demo ' + ico("arrow") + "</span>");
    card.type = "button";
    card.addEventListener("click", function () {
      show(f[0], true);
      document.getElementById("demo").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    document.getElementById("feature-grid").appendChild(card);
  });
})();
