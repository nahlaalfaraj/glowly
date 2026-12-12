/* GLOWLY prototype – Home, Explore & compare, Salon profile */
(function () {
  const St = Store, { esc, sar } = UI;
  const greeting = () => { const h = new Date().getHours(); return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening"; };
  const reelPoster = (r) => r.videoKey ? art.snapshot(r.scene || "skin") : art.snapshot(r.scene, 9);
  window.UI.reelThumb = (r) => {
    const s = St.salon(r.salonId); if (!s) return "";
    return `<div class="reel-thumb" data-act="open-reel" data-id="${r.id}" tabindex="0" aria-label="${esc(r.title)}">
      <img src="${reelPoster(r)}" alt=""><span class="play">${icon("play", "fill")}</span>
      <div class="cap">${esc(r.title)}<div style="font-weight:600;opacity:.85">${esc(s.name)}</div></div></div>`;
  };

  // ================= HOME =================
  Views.home = {
    render() {
      const S = St.S, salons = S.salons;
      const featured = [...salons].sort((a, b) => b.rating - a.rating).slice(0, 5);
      const nearby = [...salons].sort((a, b) => St.distance(a) - St.distance(b)).slice(0, 4);
      const popularCats = ["hair-coloring", "nail-art", "cleansing-facial", "party-makeup", "keratin", "brows-lashes", "bridal-makeup"];
      const minFor = (c) => { let m = Infinity; salons.forEach(s => s.services.filter(v => v.cat === c).forEach(v => m = Math.min(m, St.finalPrice(s, v)))); return m; };
      const offers = salons.flatMap(s => s.offers.map(o => ({ s, o }))).slice(0, 6);
      const first = S.user.name.split(" ")[0];
      return `
      <section class="hero fade-in">
        <svg class="spark" width="60" height="60" viewBox="0 0 24 24" style="right:18px;top:14px">${'<path fill="#fff" d="M12 2c.7 5 3 7.3 8 8-5 .7-7.3 3-8 8-.7-5-3-7.3-8-8 5-.7 7.3-3 8-8z"/>'}</svg>
        <div class="greet">${greeting()}, ${esc(first)}</div>
        <div class="muted small">Find your glow – discover salons, compare prices and book.</div>
        <button class="loc-btn" data-act="pick-area">${icon("pin")}${esc(St.area(S.area).name)}, Saudi Arabia ${icon("right")}</button>
        <form class="search" data-form="home-search" role="search">
          ${icon("search")}<input name="q" placeholder="Search salons or services (e.g. balayage)" aria-label="Search">
          <button class="btn primary" type="submit">Search</button>
        </form>
      </section>
      <div class="quick">
        <button data-go="skin"><span class="qi">${icon("camera")}</span><span class="qt">AI Skin Analysis</span><span class="qd">Demo photo check & service ideas</span></button>
        <button data-go="finder"><span class="qi">${icon("sparkle")}</span><span class="qt">Smart Beauty Finder</span><span class="qd">Match salons to your budget</span></button>
        <button data-go="reels" class="hide-sm"><span class="qi">${icon("reels")}</span><span class="qt">GLOWLY Reels</span><span class="qd">Watch salons' latest work</span></button>
      </div>

      <section class="section"><div class="section-head"><h2 class="h2">Featured salons</h2><a class="link" href="#explore">See all</a></div>
        <div class="hscroll">${featured.map(s => UI.salonCard(s)).join("")}</div></section>

      <section class="section"><div class="section-head"><h2 class="h2">Trending Reels</h2><a class="link" href="#reels">Watch</a></div>
        <div class="hscroll">${S.reels.slice(0, 8).map(UI.reelThumb).join("")}</div></section>

      <section class="section"><div class="section-head"><h2 class="h2">Popular services</h2></div>
        <div class="hscroll">${popularCats.map(c => `<button class="svc-tile" data-act="explore-cat" data-cat="${c}"><span class="ic">${icon(St.cat(c).icon)}</span>${esc(St.cat(c).name)}<span class="from">${isFinite(minFor(c)) ? "from " + sar(minFor(c)) : ""}</span></button>`).join("")}</div></section>

      <section class="section"><div class="section-head"><h2 class="h2">Special offers & packages</h2></div>
        <div class="hscroll">${offers.map(({ s, o }, i) => { const v = s.services.find(x => x.id === o.serviceId);
          return `<div class="offer-card ${["", "alt", "alt2"][i % 3]}" data-act="${v ? "service-sheet" : "open-salon"}" data-id="${v ? v.id : s.id}" tabindex="0">
            <div class="xs" style="font-weight:800;opacity:.9">${icon("gift")} ${esc(s.name)}</div><div class="t" style="margin-top:8px">${esc(o.title)}</div>
            <div class="s">${v ? esc(v.name) + " · " : ""}until ${esc(o.ends)}</div></div>`; }).join("")}</div></section>

      <section class="section"><div class="section-head"><h2 class="h2">Nearby salons</h2><span class="xs muted">from ${esc(St.area(S.area).name)}</span></div>
        <div class="grid c2">${nearby.map(UI.listCard).join("")}</div></section>
      <p class="footer-note">GLOWLY prototype · University of Hail Software Engineering seminar project · all salons and prices are fictional sample data.</p>`;
    },
    mount(root) {
      root.querySelector('[data-form="home-search"]').addEventListener("submit", (e) => {
        e.preventDefault(); App.explore = Object.assign(App.blankExplore(), { q: e.target.q.value.trim() }); App.go("explore");
      });
    },
  };
  Actions["pick-area"] = () => {
    UI.sheet("Choose your location", `<p class="small muted">City: Hail, Saudi Arabia. Choose an area to sort salons by distance.</p>
      <div class="stack">${St.D.areas.map(a => `<button class="item" style="width:100%;text-align:left" data-act="set-area" data-id="${a.id}">${icon("pin")}<span class="grow"><b>${esc(a.name)}</b></span>${St.S.area === a.id ? icon("check") : ""}</button>`).join("")}</div>`);
  };
  Actions["set-area"] = (el) => { St.S.area = el.dataset.id; St.save(); UI.closeSheet(); UI.toast("Location updated"); App.refresh(); };
  Actions["explore-cat"] = (el) => { App.explore = Object.assign(App.blankExplore(), { cat: el.dataset.cat, compare: el.dataset.cat }); App.go("explore"); };

  // ================= EXPLORE =================
  App.blankExplore = () => ({ q: "", cat: "", area: "", maxPrice: 3000, minRating: 0, sort: "recommended", compare: "" });
  App.explore = App.blankExplore();
  function exploreResults(f) {
    const q = f.q.toLowerCase();
    let list = St.S.salons.filter(s => {
      if (q) {
        const hay = [s.name, s.short, s.about, St.area(s.area).name, ...s.services.map(v => v.name + " " + St.cat(v.cat).name), ...s.tags].join(" ").toLowerCase();
        if (!q.split(/\s+/).every(w => hay.includes(w))) return false;
      }
      if (f.area && s.area !== f.area) return false;
      if (s.rating < f.minRating) return false;
      const svcs = f.cat ? s.services.filter(v => v.cat === f.cat) : s.services;
      if (!svcs.length) return false;
      if (!svcs.some(v => St.finalPrice(s, v) <= f.maxPrice)) return false;
      return true;
    });
    const priceKey = (s) => { const svcs = f.cat ? s.services.filter(v => v.cat === f.cat) : s.services; return Math.min(...svcs.map(v => St.finalPrice(s, v))); };
    const sorts = { recommended: (a, b) => (b.rating * 2 - St.distance(b) * 0.1) - (a.rating * 2 - St.distance(a) * 0.1), price: (a, b) => priceKey(a) - priceKey(b), rating: (a, b) => b.rating - a.rating, distance: (a, b) => St.distance(a) - St.distance(b) };
    return list.sort(sorts[f.sort]);
  }
  function compareTable(c) {
    const rows = St.S.salons.flatMap(s => s.services.filter(v => v.cat === c).map(v => ({ s, v, p: St.finalPrice(s, v) }))).sort((a, b) => a.p - b.p);
    if (!rows.length) return UI.empty("No salon offers this service yet.");
    return `<div class="table-wrap"><table class="cmp"><thead><tr><th>Salon</th><th>Service</th><th>Price</th><th>Rating</th><th>Location</th><th></th></tr></thead><tbody>
      ${rows.map((r, i) => `<tr class="${i === 0 ? "best" : ""}"><td><a href="#salon-${r.s.id}"><b>${esc(r.s.name)}</b></a>${i === 0 ? `<div class="xs" style="color:var(--pink);font-weight:800">Lowest price</div>` : ""}</td>
        <td>${esc(r.v.name)}</td><td>${UI.priceOf(r.s, r.v)}</td><td>${UI.stars(r.s.rating)}</td><td class="small">${esc(St.area(r.s.area).name)}<div class="xs muted">${St.distance(r.s)} km</div></td>
        <td><button class="btn sm soft" data-act="book" data-salon="${r.s.id}" data-service="${r.v.id}">Book</button></td></tr>`).join("")}
      </tbody></table></div>`;
  }
  Views.explore = {
    render() {
      const f = App.explore, res = exploreResults(f);
      const ratingOpts = [[0, "Any"], [4, "4.0+"], [4.5, "4.5+"], [4.8, "4.8+"]];
      return `
      <h1 class="h1" style="margin-top:8px">Explore salons</h1>
      <form class="search" data-form="explore-search" style="margin-top:14px" role="search">${icon("search")}
        <input name="q" value="${esc(f.q)}" placeholder="Search salons, services, areas" aria-label="Search"><button class="btn primary" type="submit">Search</button></form>
      <div class="card pad" style="margin-top:14px">
        <div class="grid c2" style="gap:12px">
          <label class="field"><span>Service type</span><select class="input" data-filter="cat"><option value="">All services</option>
            ${St.D.categories.map(c => `<option value="${c.id}" ${f.cat === c.id ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select></label>
          <label class="field"><span>Location</span><select class="input" data-filter="area"><option value="">All of Hail</option>
            ${St.D.areas.filter(a => a.id !== "center").map(a => `<option value="${a.id}" ${f.area === a.id ? "selected" : ""}>${esc(a.name)}</option>`).join("")}</select></label>
          <label class="field"><span>Max price: <b id="mp">${f.maxPrice >= 3000 ? "Any" : sar(f.maxPrice)}</b></span>
            <input type="range" min="50" max="3000" step="50" value="${f.maxPrice}" data-filter="maxPrice" aria-label="Maximum price"></label>
          <div class="field"><span>Minimum rating</span><div class="chips">${ratingOpts.map(([v, l]) => `<button type="button" class="chip ${f.minRating === v ? "on" : ""}" data-rating="${v}">${l}</button>`).join("")}</div></div>
        </div>
        <div class="row between wrap" style="margin-top:12px">
          <label class="row small"><span class="muted">Sort by</span><select class="input" style="width:auto;padding:7px 10px" data-filter="sort">
            ${[["recommended", "Recommended"], ["price", "Lowest price"], ["rating", "Highest rating"], ["distance", "Nearest"]].map(([v, l]) => `<option value="${v}" ${f.sort === v ? "selected" : ""}>${l}</option>`).join("")}</select></label>
          <button class="btn sm ghost" data-act="clear-filters">${icon("refresh")}Clear filters</button>
        </div>
      </div>
      <div class="section-head" style="margin-top:18px"><div class="h3">${res.length} salon${res.length === 1 ? "" : "s"} found</div></div>
      ${res.length ? `<div class="grid c2 c3">${res.map(s => UI.salonCard(s, true, f.cat)).join("")}</div>` : UI.empty("No salons match these filters.", `<button class="btn soft" data-act="clear-filters">Clear filters</button>`)}

      <section class="section card pad" id="compare">
        <div class="section-head"><div><h2 class="h2">Compare a service</h2><div class="small muted">See the same service across salons – price, rating and location.</div></div></div>
        <select class="input" data-compare style="max-width:340px"><option value="">Choose a service…</option>
          ${St.D.categories.map(c => `<option value="${c.id}" ${f.compare === c.id ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select>
        <div style="margin-top:12px" id="cmp-out">${f.compare ? compareTable(f.compare) : `<div class="small muted">Pick a service to compare prices.</div>`}</div>
      </section>`;
    },
    mount(root) {
      const f = App.explore;
      root.querySelector('[data-form="explore-search"]').addEventListener("submit", (e) => { e.preventDefault(); f.q = e.target.q.value.trim(); App.refresh(); });
      root.querySelectorAll("[data-filter]").forEach(el => {
        const k = el.dataset.filter;
        el.addEventListener(k === "maxPrice" ? "input" : "change", () => {
          f[k] = k === "maxPrice" ? +el.value : el.value;
          if (k === "maxPrice") { root.querySelector("#mp").textContent = f.maxPrice >= 3000 ? "Any" : sar(f.maxPrice); clearTimeout(this._t); this._t = setTimeout(() => App.refresh(), 250); }
          else App.refresh();
        });
      });
      root.querySelectorAll("[data-rating]").forEach(b => b.addEventListener("click", () => { f.minRating = +b.dataset.rating; App.refresh(); }));
      root.querySelector("[data-compare]").addEventListener("change", (e) => { f.compare = e.target.value; root.querySelector("#cmp-out").innerHTML = f.compare ? compareTable(f.compare) : ""; });
      if (f.compare && App.scrollToCompare) { App.scrollToCompare = false; root.querySelector("#compare").scrollIntoView({ behavior: "smooth" }); }
    },
  };
  Actions["clear-filters"] = () => { App.explore = App.blankExplore(); App.refresh(); };

  // ================= SALON PROFILE =================
  App.salonTab = "services";
  Views.salon = {
    render(id) {
      const s = St.salon(id);
      if (!s) return `<button class="back" data-act="back">${icon("back")}Back</button>${UI.empty("Salon not found.")}`;
      const tab = App.salonTab, reels = St.S.reels.filter(r => r.salonId === s.id);
      const isOwnerPreview = St.S.mode === "owner";
      const tabs = [["services", "Services"], ["portfolio", "Portfolio"], ["reels", `Reels (${reels.length})`], ["reviews", "Reviews"], ["offers", "Offers"], ["about", "About"]];
      let body = "";
      if (tab === "services") body = `<div class="card pad">${s.services.length ? s.services.map(v => `
          <div class="svc-row"><span class="ic">${icon(St.cat(v.cat).icon)}</span>
            <div class="grow"><b>${esc(v.name)}</b><div class="xs muted">${esc(St.cat(v.cat).name)} · ${v.duration} min</div><div class="small">${UI.priceOf(s, v)}</div></div>
            <button class="icon-btn ${UI.isSaved(v.id) ? "on" : ""}" data-act="save-service" data-id="${v.id}" aria-label="Save service">${icon("bookmark")}</button>
            <button class="btn sm primary" data-act="book" data-salon="${s.id}" data-service="${v.id}">Book</button></div>`).join("") : UI.empty("No services listed yet.")}</div>`;
      if (tab === "portfolio") {
        const cats = s.services.map(v => v.cat);
        const tiles = [...s.services, ...s.services].slice(0, 9).map((v, i) => `<div class="p" style="background-image:url('${art.portfolio(v.cat, i)}')"><span>${esc(St.cat(v.cat).name)}</span></div>`);
        const uploads = (s.gallery || []).map(g => `<div class="p" style="background-image:url('${g}')"><span>Salon photo</span></div>`);
        body = `<div class="note info" style="margin-bottom:12px">${icon("image")}<div>Sample portfolio artwork for the prototype${cats.length ? "" : ""}. Photos uploaded by the salon owner appear first.</div></div>
          <div class="portfolio">${[...uploads, ...tiles].join("")}</div>`;
      }
      if (tab === "reels") body = reels.length ? `<div class="hscroll">${reels.map(UI.reelThumb).join("")}</div>` : UI.empty("This salon has not posted any reels yet.");
      if (tab === "reviews") body = `<div class="card pad"><div class="row" style="gap:16px;margin-bottom:6px"><div style="font-size:40px;font-weight:800;color:var(--plum)">${s.rating.toFixed(1)}</div>
          <div>${UI.stars(s.rating, s.reviewsCount + " reviews")}<div class="xs muted">Average customer rating</div></div></div>
          ${s.reviews.map(r => `<div class="review"><div class="row between"><b>${esc(r.name)}</b><span class="xs muted">${esc(r.date)}</span></div>${UI.stars(r.rating)}<div class="small" style="margin-top:4px">${esc(r.text)}</div></div>`).join("")}
          <div class="xs muted" style="margin-top:8px">Reviewer names are fictional sample data.</div></div>`;
      if (tab === "offers") body = `<div class="grid c2">${s.offers.map(o => { const v = s.services.find(x => x.id === o.serviceId);
          return `<div class="offer-card" style="width:auto" data-act="${v ? "service-sheet" : "noop"}" data-id="${v ? v.id : ""}"><div class="t">${esc(o.title)}</div><div class="s">${v ? esc(v.name) + " · " : ""}until ${esc(o.ends)}${o.discount ? ` · ${o.discount}% off` : ""}</div></div>`; }).join("") || UI.empty("No current offers.")}
          ${s.packages.map(p => `<div class="card pad"><div class="row between"><b style="color:var(--plum)">${icon("gift")} ${esc(p.name)}</b><span class="price">${sar(p.price)}</span></div><div class="small muted">${esc(p.detail)}</div></div>`).join("")}</div>`;
      if (tab === "about") body = `<div class="card pad stack"><p style="margin:0">${esc(s.about)}</p>
          <div class="item">${icon("pin")}<div><div class="xs muted">Location</div><b>${esc(St.area(s.area).name)}, Hail</b> · ${St.distance(s)} km away</div></div>
          <div class="item">${icon("clock")}<div><div class="xs muted">Working hours</div><b>${esc(s.hours)}</b></div></div>
          <div class="item">${icon("phone")}<div><div class="xs muted">Contact</div><b>${esc(s.phone)}</b></div></div>
          <div class="chips">${s.tags.map(t => `<span class="chip lav">${esc(t)}</span>`).join("")}</div></div>`;
      return `
      <div class="row between"><button class="back" data-act="back">${icon("back")}Back</button>${isOwnerPreview ? `<span class="badge demo">Customer view preview</span>` : ""}</div>
      <div class="profile-cover fade-in" style="background-image:url('${UI.salonImg(s)}')"></div>
      <div class="profile-head"><div class="avatar" style="background-image:url('${UI.salonAvatar(s)}')"></div>
        <div class="grow" style="padding-bottom:4px"><h1 class="h1" style="font-size:22px">${esc(s.name)}</h1>
          <div class="meta">${UI.stars(s.rating, s.reviewsCount)}<span class="row">${icon("pin")}${esc(St.area(s.area).name)} · ${St.distance(s)} km</span></div></div></div>
      <p class="small" style="margin:12px 2px">${esc(s.short)}</p>
      <div class="row wrap" style="margin-bottom:14px">
        <button class="btn primary" data-act="book" data-salon="${s.id}">${icon("cal")}Demo booking</button>
        <button class="btn soft" data-act="contact" data-id="${s.id}">${icon("phone")}Contact</button>
        <button class="btn ghost fav ${UI.isFav(s.id) ? "on" : ""}" data-act="fav-salon" data-id="${s.id}">${icon("heart")}Favorite</button>
      </div>
      <div class="tabs" role="tablist">${tabs.map(([k, l]) => `<button role="tab" class="${tab === k ? "on" : ""}" data-tab="${k}">${l}</button>`).join("")}</div>
      <div class="fade-in">${body}</div>`;
    },
    mount(root) { root.querySelectorAll("[data-tab]").forEach(b => b.addEventListener("click", () => { App.salonTab = b.dataset.tab; App.refresh(); })); },
  };
  Actions["open-salon"] = (el, ev) => { if (ev.target.closest("[data-act]") !== el) return; UI.closeSheet(true); App.salonTab = "services"; App.go("salon-" + el.dataset.id); };
  Actions["back"] = () => { if (App.hist.length > 1) { App.hist.pop(); location.hash = App.hist.pop(); } else App.go("home"); };
  Actions["noop"] = () => {};
})();
