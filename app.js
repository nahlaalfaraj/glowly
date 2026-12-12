/* GLOWLY prototype – app shell: navigation, routing, event delegation */
(function () {
  const St = Store;
  const App = window.App;
  App.hist = [];
  App.canPrint = (() => { try { return window.self === window.top; } catch (e) { return false; } })();

  const NAV = [["home", "home", "Home"], ["explore", "compass", "Explore"], ["reels", "reels", "Reels"], ["ai-beauty", "sparkle", "AI Beauty"], ["profile", "user", "Profile"]];
  const section = (route) => route.startsWith("salon-") ? "explore" : ["finder", "skin", "report"].includes(route) || route.startsWith("report-") ? "ai-beauty" : route;

  App.renderNav = function () {
    const owner = St.S.mode === "owner", cur = section(App.route || "home");
    document.getElementById("nav").innerHTML = `
      <div class="brand"><a href="#home" aria-label="GLOWLY home" style="padding:0"><img src="glowly-logo.png" alt="GLOWLY"></a></div>
      ${NAV.map(([r, ic, l]) => `<a href="#${r}" class="${cur === r ? "active" : ""}" ${cur === r ? 'aria-current="page"' : ""}>${icon(ic)}<span>${r === "profile" && owner ? "My Salon" : l}</span><i class="dot"></i></a>`).join("")}
      <div class="side-extra"><span class="mode-pill ${owner ? "owner" : ""}">${icon(owner ? "store" : "user")}${owner ? "Salon Owner demo" : "Customer demo"}</span>
        <p>Your Beauty, Your Way.<br>University of Hail student prototype – sample data only.</p></div>`;
  };

  let current = null;
  App.render = function () {
    const route = App.route, main = document.getElementById("main");
    if (current && current.unmount) current.unmount();
    let name = route, param = null;
    const m = route.match(/^(salon|report)-(.+)$/); if (m) { name = m[1]; param = m[2]; }
    const view = Views[name] || Views.home;
    current = view;
    document.body.classList.toggle("reels-mode", name === "reels");
    const owner = St.S.mode === "owner";
    const top = name === "reels" ? "" : `<header class="topbar"><a href="#home"><img class="logo" src="glowly-logo.png" alt="GLOWLY"></a>
      <button class="mode-pill ${owner ? "owner" : ""}" data-act="switch-mode" title="Switch demo account">${icon(owner ? "store" : "user")}${owner ? "Owner demo" : "Customer demo"} ${icon("swap")}</button></header>`;
    main.innerHTML = top + `<div class="fade-in">${view.render(param)}</div>`;
    if (view.mount) view.mount(main);
    App.renderNav();
  };
  App.refresh = function () { const y = window.scrollY; App.render(); window.scrollTo(0, y); };
  App.go = function (route, replace) {
    if (("#" + route) === location.hash) return App.refresh();
    if (replace) { history.replaceState(null, "", "#" + route); onHash(); } else location.hash = route;
  };
  function onHash() {
    const r = (location.hash || "#home").slice(1) || "home";
    UI.closeSheet(true);
    if (App.route !== r) { App.route = r; App.hist.push("#" + r); if (App.hist.length > 30) App.hist.shift(); App.render(); window.scrollTo(0, 0); }
  }
  window.addEventListener("hashchange", onHash);

  // one delegated handler for every [data-act] and [data-go] element
  document.addEventListener("click", (ev) => {
    const go = ev.target.closest("[data-go]"); if (go) { ev.preventDefault(); return App.go(go.dataset.go); }
    const el = ev.target.closest("[data-act]"); if (!el) return;
    const fn = Actions[el.dataset.act]; if (fn) { if (el.tagName === "A") ev.preventDefault(); fn(el, ev); }
  });
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") UI.closeSheet();
    if ((ev.key === "Enter" || ev.key === " ") && ev.target.matches('[tabindex="0"][data-act]')) { ev.preventDefault(); ev.target.click(); }
  });

  onHash();
})();
