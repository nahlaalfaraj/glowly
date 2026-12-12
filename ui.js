/* GLOWLY prototype – shared UI components and helpers */
(function () {
  const St = Store;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const sar = (n) => `${Number(n).toLocaleString("en-US")} SAR`;
  window.Views = {};
  window.Actions = {};
  window.App = window.App || {};
  const UI = window.UI = { esc, sar };

  UI.toast = function (msg) {
    const t = document.getElementById("toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(UI._tt); UI._tt = setTimeout(() => t.classList.remove("show"), 2300);
  };

  // ---------- sheet (bottom sheet / modal) ----------
  UI.sheet = function (title, body, opts = {}) {
    UI.closeSheet(true);
    const ov = document.createElement("div"); ov.className = "overlay"; ov.id = "overlay";
    ov.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="grab"></div>
      <div class="sheet-head"><div class="h2">${esc(title)}</div><button class="icon-btn" data-act="close-sheet" aria-label="Close">${icon("x")}</button></div>
      <div class="sheet-body">${body}</div></div>`;
    ov.addEventListener("click", (e) => { if (e.target === ov) UI.closeSheet(); });
    document.body.appendChild(ov); requestAnimationFrame(() => ov.classList.add("show"));
    if (opts.onMount) opts.onMount(ov);
    return ov;
  };
  UI.closeSheet = function (instant) {
    const ov = document.getElementById("overlay"); if (!ov) return;
    if (instant) return ov.remove();
    ov.classList.remove("show"); setTimeout(() => ov.remove(), 200);
  };
  Actions["close-sheet"] = () => UI.closeSheet();

  // ---------- small components ----------
  UI.stars = (r, count) => `<span class="stars">${icon("star")}${Number(r).toFixed(1)}${count != null ? `<span class="muted" style="font-weight:600">&nbsp;(${count})</span>` : ""}</span>`;
  UI.isFav = (sid) => St.S.favSalons.includes(sid);
  UI.isSaved = (vid) => St.S.savedServices.includes(vid);
  UI.favBtn = (sid, extra = "") => `<button class="icon-btn fav ${UI.isFav(sid) ? "on" : ""} ${extra}" data-act="fav-salon" data-id="${sid}" aria-label="${UI.isFav(sid) ? "Remove from favorites" : "Save salon"}">${icon("heart")}</button>`;
  UI.priceOf = (s, v) => {
    const f = St.finalPrice(s, v);
    return f < v.price ? `<span class="price"><s>${sar(v.price)}</s>${sar(f)}</span>` : `<span class="price">${sar(v.price)}</span>`;
  };
  UI.salonImg = (s) => s.coverImg || art.cover(s);
  UI.salonAvatar = (s) => s.logoImg || art.avatar(s);
  UI.mainOffer = (s) => s.offers[0];

  UI.salonCard = function (s, wide = false, highlightCat = null) {
    const svcs = s.services.slice(0, 3).map(v => `<span>${esc(St.cat(v.cat).name)}</span>`).join("");
    const o = UI.mainOffer(s);
    let priceLine = `From <span class="price">${sar(St.minPrice(s))}</span>`;
    if (highlightCat) {
      const v = s.services.filter(x => x.cat === highlightCat).sort((a, b) => St.finalPrice(s, a) - St.finalPrice(s, b))[0];
      if (v) priceLine = `${esc(St.cat(highlightCat).name)}: ${UI.priceOf(s, v)}`;
    }
    return `<article class="card salon-card ${wide ? "wide" : ""}" data-act="open-salon" data-id="${s.id}" tabindex="0" aria-label="${esc(s.name)}">
      <div class="cover" style="background-image:url('${UI.salonImg(s)}')">${UI.favBtn(s.id)}${o ? `<span class="badge">${icon("tag")}${esc(o.title)}</span>` : ""}</div>
      <div class="body">
        <div class="row between"><div class="name">${esc(s.name)}</div>${UI.stars(s.rating)}</div>
        <div class="meta"><span class="row">${icon("pin")}${esc(St.area(s.area).name)} · ${St.distance(s)} km</span></div>
        <div class="small muted">${esc(s.short)}</div>
        <div class="svc-mini">${svcs}</div>
        <div class="small" style="margin-top:auto">${priceLine}</div>
      </div></article>`;
  };
  UI.listCard = (s) => `<div class="card list-card" data-act="open-salon" data-id="${s.id}" tabindex="0">
      <div class="thumb" style="background-image:url('${UI.salonImg(s)}')"></div>
      <div class="grow"><div class="row between"><b style="color:var(--plum)">${esc(s.name)}</b>${UI.stars(s.rating)}</div>
      <div class="meta"><span class="row">${icon("pin")}${esc(St.area(s.area).name)} · ${St.distance(s)} km</span></div>
      <div class="small">From <span class="price">${sar(St.minPrice(s))}</span></div></div>${UI.favBtn(s.id)}</div>`;
  UI.empty = (msg, btn = "") => `<div class="empty">${icon("sparkle")}<div style="margin:6px 0 10px">${msg}</div>${btn}</div>`;

  // ---------- favorites & saved services ----------
  Actions["fav-salon"] = (el, ev) => {
    ev.stopPropagation();
    const id = el.dataset.id, S = St.S, i = S.favSalons.indexOf(id);
    if (i >= 0) S.favSalons.splice(i, 1); else S.favSalons.push(id);
    St.save();
    document.querySelectorAll(`[data-act="fav-salon"][data-id="${id}"]`).forEach(b => b.classList.toggle("on", i < 0));
    UI.toast(i >= 0 ? "Removed from favorites" : "Saved to favorites");
  };
  Actions["save-service"] = (el, ev) => {
    ev.stopPropagation();
    const id = el.dataset.id, S = St.S, i = S.savedServices.indexOf(id);
    if (i >= 0) S.savedServices.splice(i, 1); else S.savedServices.push(id);
    St.save();
    document.querySelectorAll(`[data-act="save-service"][data-id="${id}"]`).forEach(b => { b.classList.toggle("on", i < 0); const l = b.querySelector(".lbl"); if (l) l.textContent = i < 0 ? "Saved" : "Save"; });
    UI.toast(i >= 0 ? "Service removed from saved" : "Service saved");
  };

  // ---------- service details sheet ----------
  UI.serviceSheet = function (serviceId) {
    const r = St.service(serviceId);
    if (!r) return UI.toast("This service is no longer available");
    const { salon: s, service: v } = r, o = St.offerFor(s, v.id), saved = UI.isSaved(v.id);
    const others = St.S.salons.filter(x => x.id !== s.id).map(x => {
      const alt = x.services.filter(y => y.cat === v.cat).sort((a, b) => St.finalPrice(x, a) - St.finalPrice(x, b))[0];
      return alt ? { x, alt } : null;
    }).filter(Boolean).slice(0, 3);
    UI.sheet("Service details", `
      <div class="row" style="gap:12px"><div class="avatar sm" style="background-image:url('${UI.salonAvatar(s)}')"></div>
        <div class="grow"><b>${esc(s.name)}</b><div class="xs muted">${esc(St.area(s.area).name)} · ${St.distance(s)} km</div></div>${UI.stars(s.rating)}</div>
      <div class="card pad" style="margin-top:14px;background:var(--blush);box-shadow:none">
        <div class="chip soft" style="background:#fff">${icon(St.cat(v.cat).icon)}${esc(St.cat(v.cat).name)}</div>
        <div class="h2" style="margin-top:10px">${esc(v.name)}</div>
        <div class="row" style="margin-top:6px">${UI.priceOf(s, v)}<span class="muted small">· about ${v.duration} min</span></div>
        ${o ? `<div class="badge" style="margin-top:8px">${icon("tag")}${esc(o.title)} · until ${esc(o.ends)}</div>` : ""}
      </div>
      <div class="row wrap" style="margin-top:14px">
        <button class="btn primary" data-act="book" data-salon="${s.id}" data-service="${v.id}">${icon("cal")}Demo booking</button>
        <button class="btn soft ${saved ? "on" : ""}" data-act="save-service" data-id="${v.id}">${icon("bookmark")}<span class="lbl">${saved ? "Saved" : "Save"}</span></button>
        <button class="btn ghost" data-act="open-salon" data-id="${s.id}">${icon("store")}View salon</button>
      </div>
      ${others.length ? `<div class="h3" style="margin-top:18px">Compare with other salons</div>
      <div class="table-wrap"><table class="cmp"><tr><th>Salon</th><th>Price</th><th>Rating</th><th>Distance</th></tr>
      <tr class="best"><td><b>${esc(s.name)}</b></td><td>${sar(St.finalPrice(s, v))}</td><td>${s.rating}</td><td>${St.distance(s)} km</td></tr>
      ${others.map(({ x, alt }) => `<tr data-act="service-sheet" data-id="${alt.id}" style="cursor:pointer"><td>${esc(x.name)}</td><td>${sar(St.finalPrice(x, alt))}</td><td>${x.rating}</td><td>${St.distance(x)} km</td></tr>`).join("")}
      </table></div>` : ""}`);
  };
  Actions["service-sheet"] = (el, ev) => { ev.stopPropagation(); UI.serviceSheet(el.dataset.id); };

  // ---------- demo booking ----------
  const TIMES = ["11:00", "13:00", "15:00", "17:00", "19:00", "21:00"];
  function nextDays(n) {
    const out = [], d = new Date();
    for (let i = 1; i <= n; i++) { const x = new Date(d); x.setDate(d.getDate() + i); out.push(x); }
    return out;
  }
  const fmtDay = (d) => d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
  function taken(salonId, day, time) { // deterministic "unavailable" slots, plus existing demo bookings
    const h = (salonId.length * 7 + day.getDate() * 3 + TIMES.indexOf(time)) % 5 === 0;
    return h || St.S.bookings.some(b => b.salonId === salonId && b.date === day.toDateString() && b.time === time && b.status !== "Cancelled");
  }
  UI.bookingSheet = function (salonId, serviceId) {
    const s = St.salon(salonId); if (!s) return;
    if (St.S.mode === "owner") return UI.toast("Switch to the customer account to book");
    const days = nextDays(7);
    let sel = { service: serviceId || s.services[0]?.id, day: days[0], time: null };
    const render = () => {
      const v = s.services.find(x => x.id === sel.service);
      return `
      <div class="note info">${icon("info")}<div><b>Prototype demo.</b> This booking request is saved only in this demo. It is not sent to a real salon.</div></div>
      <div class="row" style="margin:14px 0 10px;gap:12px"><div class="avatar sm" style="background-image:url('${UI.salonAvatar(s)}')"></div><b>${esc(s.name)}</b></div>
      <label class="field"><span>Service</span><select class="input" id="bk-svc">
        ${s.services.map(x => `<option value="${x.id}" ${x.id === sel.service ? "selected" : ""}>${esc(x.name)} – ${sar(St.finalPrice(s, x))}</option>`).join("")}</select></label>
      <div class="field" style="margin-top:12px"><span>Date</span><div class="hscroll" id="bk-days">
        ${days.map((d, i) => `<button class="chip ${d.toDateString() === sel.day.toDateString() ? "on" : ""}" data-i="${i}">${fmtDay(d)}</button>`).join("")}</div></div>
      <div class="field"><span>Time</span><div class="slot-grid" id="bk-times">
        ${TIMES.map(t => `<button class="chip ${taken(s.id, sel.day, t) ? "off" : ""} ${sel.time === t ? "on" : ""}" data-t="${t}">${t}</button>`).join("")}</div></div>
      <label class="field" style="margin-top:12px"><span>Note for the salon (optional)</span><input class="input" id="bk-note" placeholder="e.g. first visit, prefer a quiet room"></label>
      <div class="row between" style="margin-top:16px"><div><div class="xs muted">Total (pay at salon)</div><div class="h2">${v ? sar(St.finalPrice(s, v)) : "–"}</div></div>
        <button class="btn primary" id="bk-go" ${sel.time ? "" : "disabled"}>${icon("check")}Request booking</button></div>`;
    };
    const ov = UI.sheet("Demo booking", render());
    const body = ov.querySelector(".sheet-body");
    const rebind = () => {
      body.querySelector("#bk-svc").onchange = (e) => { sel.service = e.target.value; body.innerHTML = render(); rebind(); };
      body.querySelectorAll("#bk-days button").forEach(b => b.onclick = () => { sel.day = days[+b.dataset.i]; sel.time = null; body.innerHTML = render(); rebind(); });
      body.querySelectorAll("#bk-times button").forEach(b => b.onclick = () => { sel.time = b.dataset.t; const note = body.querySelector("#bk-note").value; body.innerHTML = render(); rebind(); body.querySelector("#bk-note").value = note; });
      body.querySelector("#bk-go").onclick = () => {
        const note = body.querySelector("#bk-note").value.trim();
        St.S.bookings.unshift({ id: St.id("bk"), salonId: s.id, serviceId: sel.service, date: sel.day.toDateString(), time: sel.time, note, status: "Requested", created: Date.now() });
        St.save(); UI.closeSheet(); UI.toast("Demo booking requested");
        App.refresh();
      };
    };
    rebind();
  };
  Actions["book"] = (el, ev) => { ev.stopPropagation(); UI.bookingSheet(el.dataset.salon, el.dataset.service); };

  // ---------- contact ----------
  Actions["contact"] = (el) => {
    const s = St.salon(el.dataset.id);
    UI.sheet("Contact salon", `
      <div class="stack">
        <div class="item">${icon("phone")}<div class="grow"><div class="xs muted">Phone (sample number)</div><b>${esc(s.phone)}</b></div></div>
        <div class="item">${icon("pin")}<div class="grow"><div class="xs muted">Location</div><b>${esc(St.area(s.area).name)}, Hail</b></div></div>
        <div class="item">${icon("clock")}<div class="grow"><div class="xs muted">Working hours</div><b>${esc(s.hours)}</b></div></div>
        <div class="note info">${icon("info")}<div>Contact details are fictional sample data for this prototype. No calls or messages are sent.</div></div>
        <button class="btn primary block" data-act="book" data-salon="${s.id}">${icon("cal")}Make a demo booking instead</button>
      </div>`);
  };

  // ---------- share (copy text) ----------
  UI.copy = async function (text, okMsg = "Copied to clipboard") {
    try { await navigator.clipboard.writeText(text); UI.toast(okMsg); }
    catch (e) {
      UI.sheet("Copy", `<p class="small muted">Copying is blocked here. Select the text below and copy it.</p><textarea class="input" style="min-height:140px" readonly>${esc(text)}</textarea>`);
    }
  };

  // image helper (downscale to keep storage small)
  UI.readImage = function (file, max = 900) {
    return new Promise((res, rej) => {
      const fr = new FileReader();
      fr.onload = () => {
        const img = new Image();
        img.onload = () => {
          const k = Math.min(1, max / Math.max(img.width, img.height));
          const c = document.createElement("canvas"); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
          c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
          res(c.toDataURL("image/jpeg", 0.82));
        };
        img.onerror = rej; img.src = fr.result;
      };
      fr.onerror = rej; fr.readAsDataURL(file);
    });
  };
})();
