/* GLOWLY prototype – AI Beauty hub, Smart Beauty Finder, Skin Analysis demo, Consultation Report */
(function () {
  const St = Store, { esc, sar } = UI;

  // ================= HUB =================
  Views["ai-beauty"] = {
    render() {
      const S = St.S;
      return `<h1 class="h1" style="margin-top:8px">AI Beauty</h1>
      <p class="muted small" style="margin:6px 0 16px">Personal guidance to help you choose the right service – you always make the final decision with your specialist.</p>
      <div class="grid c3">
        <div class="ai-card"><div class="ic">${icon("sparkle")}</div><div class="h2">Smart Beauty Finder</div>
          <div class="small muted">Tell us your service, budget, location and rating. We filter and rank salons and explain each match.</div>
          <span class="badge demo">Rule-based matching</span><button class="btn primary" data-go="finder">Find salons</button></div>
        <div class="ai-card"><div class="ic">${icon("camera")}</div><div class="h2">AI Skin Analysis</div>
          <div class="small muted">Upload a clear photo to see how the preliminary skin report and service suggestions would work.</div>
          <span class="badge sim">Simulated demo – no real AI model</span><button class="btn primary" data-go="skin">Try the demo</button></div>
        <div class="ai-card"><div class="ic">${icon("file")}</div><div class="h2">Consultation Report</div>
          <div class="small muted">Summarize your request and expectations to show your beauty specialist before the service.</div>
          <span class="badge demo">${S.reports.length} saved report${S.reports.length === 1 ? "" : "s"}</span><button class="btn primary" data-go="report">Create report</button></div>
      </div>
      <div class="note info" style="margin-top:18px">${icon("shield")}<div><b>How GLOWLY uses AI:</b> only the skin analysis feature is meant to use an image model (simulated in this prototype). Service suggestions use rules written by beauty specialists, and the Finder uses normal filtering and ranking. Nothing here is a medical diagnosis.</div></div>`;
    },
  };

  // ================= SMART BEAUTY FINDER =================
  // Rule-based matching: hard filters + weighted score (no machine learning).
  App.finder = null;
  function finderDefaults() {
    const p = St.S.user.prefs;
    return { cat: p.categories[0] || "hair-coloring", min: p.budgetMin, max: p.budgetMax, area: St.S.area, maxDistance: p.maxDistance || 10, minRating: p.minRating, tags: [...p.tags] };
  }
  function runFinder(q) {
    const area = St.area(q.area);
    const rows = [], near = [];
    St.S.salons.forEach(s => s.services.filter(v => v.cat === q.cat).forEach(v => {
      const price = St.finalPrice(s, v), dist = Math.round(Math.hypot(s.x - area.x, s.y - area.y) * 10) / 10;
      const offer = St.offerFor(s, v.id);
      const fails = [];
      if (price < q.min || price > q.max) fails.push(price > q.max ? `Price ${sar(price)} is above your budget` : `Price ${sar(price)} is below your budget range`);
      if (dist > q.maxDistance) fails.push(`${dist} km away (your limit is ${q.maxDistance} km)`);
      if (s.rating < q.minRating) fails.push(`Rating ${s.rating} is below ${q.minRating}`);
      const matched = q.tags.filter(t => s.tags.includes(t));
      const priceFit = q.max > q.min ? Math.max(0, Math.min(1, 1 - (price - q.min) / (q.max - q.min))) : 1;
      const distScore = Math.max(0, 1 - dist / Math.max(q.maxDistance, 1));
      const rateScore = (s.rating - 1) / 4;
      const prefScore = q.tags.length ? matched.length / q.tags.length : 1;
      const offerScore = offer ? 1 : 0;
      const score = 0.30 * priceFit + 0.25 * distScore + 0.25 * rateScore + 0.10 * prefScore + 0.10 * offerScore;
      const why = [
        { ok: true, t: `Offers ${St.cat(q.cat).name}: ${v.name}` },
        { ok: price >= q.min && price <= q.max, t: `${sar(price)}${price < v.price ? " after offer" : ""} – within your ${sar(q.min)}–${sar(q.max)} budget` },
        { ok: dist <= q.maxDistance, t: `${dist} km from ${area.name}` },
        { ok: s.rating >= q.minRating, t: `Rated ${s.rating} (${s.reviewsCount} reviews)` },
        ...q.tags.map(t => ({ ok: s.tags.includes(t), t: s.tags.includes(t) ? `Matches your preference: ${t}` : `No match for: ${t}` })),
        ...(offer ? [{ ok: true, t: `Current offer: ${offer.title}` }] : []),
      ];
      const row = { s, v, price, dist, score, why, fails };
      (fails.length ? near : rows).push(row);
    }));
    rows.sort((a, b) => b.score - a.score);
    near.sort((a, b) => a.fails.length - b.fails.length || b.score - a.score);
    return { rows, near: near.slice(0, 3) };
  }
  Views.finder = {
    render() {
      const q = App.finder || (App.finder = finderDefaults());
      const res = App.finderResults;
      const ratings = [[0, "Any"], [3.5, "3.5+"], [4, "4+"], [4.5, "4.5+"]];
      const resultCard = (r, i, alt) => `
        <div class="card result fade-in">
          <div class="row" style="align-items:flex-start;gap:12px">${alt ? `<span class="rank" style="background:var(--lavt);color:var(--plum)">–</span>` : `<span class="rank">${i + 1}</span>`}
            <div class="grow"><div class="row between wrap"><a href="#salon-${r.s.id}" style="text-decoration:none"><b class="h3" style="color:var(--plum)">${esc(r.s.name)}</b></a>${UI.stars(r.s.rating)}</div>
              <div class="meta"><span class="row">${icon("pin")}${esc(St.area(r.s.area).name)} · ${r.dist} km</span><span>${UI.priceOf(r.s, r.v)}</span></div>
              ${alt ? "" : `<div class="row" style="margin-top:8px;gap:8px"><div class="scorebar grow"><i style="width:${Math.round(r.score * 100)}%"></i></div><span class="xs muted">Match ${Math.round(r.score * 100)}%</span></div>`}
              <ul class="why">${(alt ? r.fails.map(t => ({ ok: false, t })) : r.why).map(w => `<li class="${w.ok ? "" : "miss"}">${icon(w.ok ? "check" : "x")}${esc(w.t)}</li>`).join("")}</ul>
              <div class="row wrap" style="margin-top:12px"><button class="btn sm primary" data-act="book" data-salon="${r.s.id}" data-service="${r.v.id}">${icon("cal")}Demo booking</button>
                <button class="btn sm soft" data-act="service-sheet" data-id="${r.v.id}">Details</button>
                ${alt ? "" : `<button class="btn sm ghost" data-act="add-to-report" data-service="${r.v.id}">${icon("file")}Add to report</button>`}</div></div></div></div>`;
      return `<button class="back" data-act="back">${icon("back")}Back</button>
      <h1 class="h1">Smart Beauty Finder</h1>
      <div class="note info" style="margin:12px 0">${icon("info")}<div><b>Rule-based matching, not machine learning.</b> Salons outside your limits are filtered out. The rest are ranked by price (30%), distance (25%), rating (25%), your preferences (10%) and offers (10%). Your saved Beauty Preferences fill the form automatically.</div></div>
      <form class="card pad" data-form="finder">
        <div class="grid c2" style="gap:14px">
          <label class="field"><span>Desired service</span><select class="input" name="cat">${St.D.categories.map(c => `<option value="${c.id}" ${q.cat === c.id ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select></label>
          <label class="field"><span>Location</span><select class="input" name="area">${St.D.areas.map(a => `<option value="${a.id}" ${q.area === a.id ? "selected" : ""}>${esc(a.name)}, Hail</option>`).join("")}</select></label>
          <div class="field"><span>Budget range (SAR)</span><div class="row"><input class="input" type="number" name="min" min="0" step="10" value="${q.min}" aria-label="Minimum budget"><span class="muted">to</span><input class="input" type="number" name="max" min="0" step="10" value="${q.max}" aria-label="Maximum budget"></div></div>
          <label class="field"><span>Maximum distance: <b id="fd">${q.maxDistance} km</b></span><input type="range" name="maxDistance" min="2" max="15" value="${q.maxDistance}"></label>
          <div class="field"><span>Minimum rating</span><div class="chips">${ratings.map(([v, l]) => `<button type="button" class="chip ${q.minRating === v ? "on" : ""}" data-r="${v}">${l}</button>`).join("")}</div></div>
          <div class="field"><span>Additional preferences</span><div class="chips">${St.D.preferences.map(t => `<button type="button" class="chip ${q.tags.includes(t) ? "on" : ""}" data-tag="${esc(t)}">${esc(t)}</button>`).join("")}</div></div>
        </div>
        <div class="row wrap" style="margin-top:16px"><button class="btn primary" type="submit">${icon("sparkle")}Find my matches</button>
          <button class="btn ghost" type="button" data-act="finder-example">Try example: Hair Coloring, 300–500 SAR, 4+</button></div>
      </form>
      <div id="finder-out">${res ? (res.rows.length ? `<div class="section-head" style="margin-top:20px"><h2 class="h2">${res.rows.length} matching salon${res.rows.length === 1 ? "" : "s"}</h2><span class="xs muted">ranked best first</span></div>
        <div class="grid c2-lg">${res.rows.map((r, i) => resultCard(r, i)).join("")}</div>`
        : `<div class="card pad" style="margin-top:20px">${UI.empty("No salon meets all of your requirements.")}</div>`)
        + (res.near.length && !res.rows.length ? `<div class="section-head" style="margin-top:16px"><h2 class="h2">Closest options</h2><span class="xs muted">what does not match</span></div><div class="grid c2-lg">${res.near.map(r => resultCard(r, 0, true)).join("")}</div>` : "") : ""}</div>`;
    },
    mount(root) {
      const q = App.finder, form = root.querySelector('[data-form="finder"]');
      form.maxDistance.addEventListener("input", (e) => root.querySelector("#fd").textContent = e.target.value + " km");
      form.querySelectorAll("[data-r]").forEach(b => b.onclick = () => { q.minRating = +b.dataset.r; form.querySelectorAll("[data-r]").forEach(x => x.classList.toggle("on", x === b)); });
      form.querySelectorAll("[data-tag]").forEach(b => b.onclick = () => { const t = b.dataset.tag, i = q.tags.indexOf(t); if (i >= 0) q.tags.splice(i, 1); else q.tags.push(t); b.classList.toggle("on", i < 0); });
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        Object.assign(q, { cat: form.cat.value, area: form.area.value, min: +form.min.value || 0, max: +form.max.value || 0, maxDistance: +form.maxDistance.value });
        if (q.max < q.min) [q.min, q.max] = [q.max, q.min];
        App.finderResults = runFinder(q);
        St.S.lastFinder = { q: { ...q }, top: App.finderResults.rows.slice(0, 3).map(r => r.v.id) }; St.save();
        App.refresh(); setTimeout(() => document.getElementById("finder-out")?.scrollIntoView({ behavior: "smooth" }), 50);
      });
    },
  };
  Actions["finder-example"] = () => { App.finder = { cat: "hair-coloring", min: 300, max: 500, area: "center", maxDistance: 10, minRating: 4, tags: [] }; App.finderResults = runFinder(App.finder); App.refresh(); };

  // ================= AI SKIN ANALYSIS (SIMULATED) =================
  const IND = [["blemishes", "Visible blemishes & acne-like spots"], ["redness", "Redness"], ["darkspots", "Visible spots & pigmentation"], ["pores", "Visible pores"]];
  const LEVELS = ["Not noticeable", "Mild", "Moderate", "Noticeable"];
  App.skin = { photo: null, consent: false, scenario: "a", stage: "idle" };
  function suggestions(results) {
    const map = {};
    St.D.skinRules.forEach(r => { const o = results[r.indicator]; if (o && o.level >= r.minLevel) map[r.cat] = { cat: r.cat, reason: r.reason, w: (map[r.cat]?.w || 0) + o.level }; });
    if (results.redness?.level >= 2) delete map["brightening-facial"]; // safety rule example
    return Object.values(map).sort((a, b) => b.w - a.w).slice(0, 3);
  }
  function salonsFor(cat) {
    return St.S.salons.flatMap(s => s.services.filter(v => v.cat === cat).map(v => ({ s, v }))).sort((a, b) => b.s.rating - a.s.rating || St.distance(a.s) - St.distance(b.s)).slice(0, 3);
  }
  Views.skin = {
    render() {
      const k = App.skin, sc = St.D.skinScenarios.find(x => x.id === k.scenario);
      let main = "";
      if (k.stage === "running") main = `<div class="card pad"><div class="h3" style="margin-bottom:12px">Running demo analysis…</div><div class="steps" id="steps">
          ${["Checking photo quality (one face, light, blur)", "Finding face areas (forehead, cheeks, nose, chin)", "Estimating visible features (simulated)", "Preparing your preliminary report"].map((t, i) => `<div class="step" data-s="${i}"><span class="b">${icon("check")}</span>${t}</div>`).join("")}</div></div>`;
      else if (k.stage === "done") {
        const sug = suggestions(sc.results);
        main = `<div class="note warn" style="margin-bottom:14px">${icon("info")}<div><b>SIMULATED DEMO REPORT.</b> Your photo was <b>not</b> analyzed by an AI model. The results below are illustrative sample values (${esc(sc.name)}) that show how the real feature would present a report.</div></div>
        <div class="card pad"><div class="row between"><div class="h2">Preliminary skin report</div><span class="badge sim">Demo values</span></div>
          ${IND.map(([key, name]) => { const o = sc.results[key]; return `<div class="ind"><b class="small">${name}</b><span class="xs muted">${LEVELS[o.level]}${o.level ? " · " + esc(o.regions) : ""}</span>
            <div class="levels">${[0, 1, 2, 3].map(l => `<i class="${l <= o.level && o.level > 0 ? "on" : ""}"></i>`).join("")}</div></div>`; }).join("")}
          <div class="note pink" style="margin-top:12px">${icon("shield")}<div>This is <b>preliminary cosmetic guidance, not a medical diagnosis</b>. Lighting, camera, makeup and skin tone can affect results. Please discuss them with a qualified specialist.</div></div></div>
        <section class="section"><div class="section-head"><h2 class="h2">Suggested service categories</h2><span class="xs muted">specialist-written rules</span></div>
          ${sug.length ? sug.map(g => `<div class="card pad" style="margin-bottom:12px"><div class="row" style="gap:10px"><span class="chip soft">${icon(St.cat(g.cat).icon)}${esc(St.cat(g.cat).name)}</span></div>
            <p class="small" style="margin:10px 0">${esc(g.reason)}</p>
            <div class="xs muted" style="margin-bottom:6px">Salons offering this service</div>
            ${salonsFor(g.cat).map(({ s, v }) => `<div class="item"><div class="avatar sm" style="background-image:url('${UI.salonAvatar(s)}')"></div><div class="grow"><a href="#salon-${s.id}"><b>${esc(s.name)}</b></a><div class="xs muted">${esc(v.name)} · ${St.distance(s)} km · ${s.rating}★</div></div>${UI.priceOf(s, v)}<button class="btn sm primary" data-act="book" data-salon="${s.id}" data-service="${v.id}">Book</button></div>`).join("") || `<div class="xs muted">No salon offers this yet.</div>`}
          </div>`).join("") : UI.empty("No visible features above the suggestion level in this sample.")}
          <div class="row wrap"><button class="btn primary" data-act="skin-to-report">${icon("file")}Use in my consultation report</button><button class="btn ghost" data-act="skin-reset">${icon("refresh")}Start again</button></div></section>`;
      }
      return `<button class="back" data-act="back">${icon("back")}Back</button>
      <h1 class="h1">AI Skin Analysis <span class="badge sim" style="vertical-align:middle">Demo</span></h1>
      <p class="small muted" style="margin:6px 0 14px">Preliminary cosmetic guidance – not a medical diagnosis.</p>
      <div class="grid c2-lg" style="align-items:start">
        <div class="stack">
          <div class="card pad">
            <div class="h3" style="margin-bottom:8px">How it would work</div>
            <ol class="small" style="margin:0;padding-left:18px;line-height:1.7">
              <li>You give consent and upload a clear, front-facing photo without makeup or filters.</li>
              <li>The photo quality is checked and the face is divided into areas.</li>
              <li>An image model estimates the level of visible features (in this prototype: <b>simulated</b>).</li>
              <li>Specialist-written rules suggest related service categories and nearby salons.</li></ol>
          </div>
          <div class="card pad">
            <label class="row" style="align-items:flex-start;gap:10px"><input type="checkbox" id="consent" ${k.consent ? "checked" : ""}>
              <span class="small">I agree to use my photo for this demo. I understand it stays on <b>this device only</b>, is not uploaded or stored, and is deleted when I clear it or leave.</span></label>
            <div class="upload ${k.consent ? "" : "disabled"}" style="margin-top:12px">
              ${k.photo ? `<img class="photo-prev" src="${k.photo}" alt="Your uploaded photo preview">` : `<span class="qi" style="width:54px;height:54px;border-radius:50%;background:var(--grad);color:#fff;display:flex;align-items:center;justify-content:center">${icon("camera")}</span><b style="color:var(--plum)">Upload a facial photo</b><span class="xs muted">JPG or PNG · front-facing · good light</span>`}
              <label class="btn ${k.photo ? "ghost" : "primary"} ${k.consent ? "" : "disabled"}" ${k.consent ? "" : 'aria-disabled="true"'}>${icon("upload")}${k.photo ? "Choose another photo" : "Choose photo"}
                <input type="file" accept="image/*" id="skin-file" class="sr-only" ${k.consent ? "" : "disabled"}></label>
              ${k.photo ? `<button class="btn sm danger" data-act="skin-clear">${icon("trash")}Delete photo</button>` : ""}
            </div>
            <label class="field" style="margin-top:12px"><span>Demo sample to display</span><select class="input" id="scenario">${St.D.skinScenarios.map(s => `<option value="${s.id}" ${k.scenario === s.id ? "selected" : ""}>${esc(s.name)}</option>`).join("")}</select></label>
            <button class="btn primary block" style="margin-top:12px" data-act="skin-run" ${k.photo && k.consent && k.stage !== "running" ? "" : "disabled"}>${icon("sparkle")}Start demo analysis</button>
            ${k.photo ? "" : `<div class="xs muted" style="margin-top:8px">Give consent and choose a photo to start.</div>`}
          </div>
        </div>
        <div>${main || `<div class="card pad">${UI.empty("Your preliminary report will appear here.")}</div>`}</div>
      </div>`;
    },
    mount(root) {
      const k = App.skin;
      root.querySelector("#consent").onchange = (e) => { k.consent = e.target.checked; if (!k.consent) { k.photo = null; k.stage = "idle"; } App.refresh(); };
      root.querySelector("#scenario").onchange = (e) => { k.scenario = e.target.value; if (k.stage === "done") App.refresh(); };
      const f = root.querySelector("#skin-file");
      if (f) f.onchange = async () => {
        const file = f.files[0]; if (!file) return;
        if (!file.type.startsWith("image/")) return UI.toast("Please choose an image file");
        try { k.photo = await UI.readImage(file, 900); k.stage = "idle"; App.refresh(); } catch (e) { UI.toast("This image could not be opened"); }
      };
      if (k.stage === "running") {
        const steps = root.querySelectorAll(".step"); let i = 0;
        const tick = () => {
          steps.forEach((s, j) => { s.classList.toggle("done", j < i); s.classList.toggle("doing", j === i); });
          if (i++ < steps.length) App._skinT = setTimeout(tick, 650);
          else { k.stage = "done"; const sc = St.D.skinScenarios.find(x => x.id === k.scenario);
            if (St.S.user.settings.saveSkinResults) { St.S.skin = { scenario: sc.id, name: sc.name, results: sc.results, date: new Date().toLocaleDateString("en-GB") }; St.save(); }
            App.refresh(); }
        };
        tick();
      }
    },
  };
  Actions["skin-run"] = () => { App.skin.stage = "running"; App.refresh(); };
  Actions["skin-clear"] = () => { App.skin.photo = null; App.skin.stage = "idle"; UI.toast("Photo deleted from this demo"); App.refresh(); };
  Actions["skin-reset"] = () => { App.skin = { photo: null, consent: false, scenario: App.skin.scenario, stage: "idle" }; App.refresh(); };
  Actions["skin-to-report"] = () => {
    const sc = St.D.skinScenarios.find(x => x.id === App.skin.scenario);
    const d = App.draft(); d.includeSkin = true; d.skin = { name: sc.name, results: sc.results };
    d.suggested = suggestions(sc.results).map(g => g.cat);
    d.suggested.forEach(c => { const top = salonsFor(c)[0]; if (top && !d.salons.includes(top.v.id)) d.salons.push(top.v.id); });
    if (!d.cat && d.suggested[0]) d.cat = d.suggested[0];
    St.save(); App.go("report");
  };

  // ================= CONSULTATION REPORT =================
  App.draft = function () {
    const S = St.S;
    if (!S.reportDraft) {
      const p = S.user.prefs;
      S.reportDraft = { cat: p.categories[0] || "", serviceId: "", budgetMin: p.budgetMin, budgetMax: p.budgetMax, expected: "", prefs: [...p.tags], notes: "",
        includeSkin: false, skin: S.skin ? { name: S.skin.name, results: S.skin.results } : null, suggested: [], salons: (S.lastFinder?.top || []).slice(0, 2) };
    }
    return S.reportDraft;
  };
  Actions["add-to-report"] = (el) => {
    const d = App.draft(), id = el.dataset.service, r = St.service(id);
    if (!d.salons.includes(id)) d.salons.push(id);
    if (r && !d.cat) d.cat = r.service.cat;
    St.save(); UI.toast("Added to your consultation report");
  };
  function reportText(d, rep) {
    const lines = [`GLOWLY – Beauty Consultation Report (demo)`, `Customer: ${St.S.user.name}`, `Date: ${rep?.date || new Date().toLocaleDateString("en-GB")}`,
      `Requested service: ${d.cat ? St.cat(d.cat).name : "-"}`, `Budget: ${d.budgetMin}–${d.budgetMax} SAR`, `Expected result: ${d.expected || "-"}`,
      `Preferences: ${d.prefs.join(", ") || "-"}`, `Notes / questions: ${d.notes || "-"}`];
    if (d.includeSkin && d.skin) lines.push(`Preliminary skin observations (simulated demo): ` + IND.map(([k, n]) => `${n}: ${LEVELS[d.skin.results[k].level]}`).join("; "));
    if (d.suggested?.length) lines.push(`Suggested service categories: ${d.suggested.map(c => St.cat(c).name).join(", ")}`);
    const recs = d.salons.map(id => St.service(id)).filter(Boolean);
    if (recs.length) lines.push(`Recommended salons: ` + recs.map(r => `${r.salon.name} – ${r.service.name} (${St.finalPrice(r.salon, r.service)} SAR)`).join("; "));
    lines.push("Note: preliminary cosmetic guidance, not a medical diagnosis.");
    return lines.join("\n");
  }
  App.reportDoc = function (d, rep) {
    const recs = d.salons.map(id => St.service(id)).filter(Boolean);
    return `<div class="report-doc" id="printable">
      <div class="rh"><img src="glowly-logo.png" alt="GLOWLY"><div style="text-align:right"><div class="h3" style="color:var(--plum)">Beauty Consultation Report</div><div class="xs muted">${esc(rep?.date || new Date().toLocaleDateString("en-GB"))} · Demo</div></div></div>
      <dl>
        <dt>Customer</dt><dd>${esc(St.S.user.name)} <span class="badge demo">Demo account</span></dd>
        <dt>Requested service</dt><dd>${d.cat ? esc(St.cat(d.cat).name) : "–"}</dd>
        <dt>Budget</dt><dd>${sar(d.budgetMin)} – ${sar(d.budgetMax)}</dd>
        <dt>Expected result</dt><dd>${esc(d.expected) || "–"}</dd>
        <dt>Preferences</dt><dd>${d.prefs.map(esc).join(", ") || "–"}</dd>
        <dt>Questions for the specialist</dt><dd>${esc(d.notes) || "–"}</dd>
        ${d.includeSkin && d.skin ? `<dt>Skin observations</dt><dd>${IND.map(([k, n]) => `${n}: <b>${LEVELS[d.skin.results[k].level]}</b>`).join("<br>")}<div class="xs muted">Simulated demo values (${esc(d.skin.name)}) – preliminary cosmetic guidance, not a medical diagnosis.</div></dd>` : ""}
        ${d.suggested?.length ? `<dt>Suggested categories</dt><dd>${d.suggested.map(c => esc(St.cat(c).name)).join(", ")}</dd>` : ""}
        <dt>Recommended salons</dt><dd>${recs.length ? recs.map(r => `${esc(r.salon.name)} – ${esc(r.service.name)} (${sar(St.finalPrice(r.salon, r.service))})`).join("<br>") : "–"}</dd>
      </dl>
      ${rep?.sharedWith ? `<div style="margin-top:14px" class="comment"><b>${rep.comment ? "Specialist comment" : "Shared with"}</b> · ${esc(St.salon(rep.sharedWith)?.name || "")}<div>${rep.comment ? esc(rep.comment) : "Waiting for the specialist to review (demo)."}</div></div>` : ""}
    </div>`;
  };
  Views.report = {
    render(param) {
      const S = St.S;
      if (param) { // viewing a saved report
        const rep = S.reports.find(r => r.id === param);
        if (!rep) return `<button class="back" data-act="back">${icon("back")}Back</button>${UI.empty("Report not found.")}`;
        return `<button class="back" data-act="back">${icon("back")}Back</button>
          <div class="row between wrap" style="margin-bottom:12px"><h1 class="h1">Saved report</h1>
          <div class="row wrap no-print">${App.canPrint ? `<button class="btn soft" data-act="print">${icon("printer")}Print / Save PDF</button>` : ""}
            <button class="btn soft" data-act="copy-report" data-id="${rep.id}">${icon("copy")}Copy text</button>
            <button class="btn primary" data-act="share-report" data-id="${rep.id}">${icon("send")}${rep.sharedWith ? "Shared" : "Share with salon"}</button>
            <button class="btn ghost" data-act="show-specialist" data-id="${rep.id}">${icon("eye")}Show to specialist</button></div></div>
          ${App.reportDoc(rep.data, rep)}`;
      }
      const d = App.draft();
      const allSvc = S.salons.flatMap(s => s.services.map(v => ({ s, v })));
      return `<button class="back" data-act="back">${icon("back")}Back</button>
      <h1 class="h1">Consultation Report</h1>
      <p class="small muted" style="margin:6px 0 14px">Describe what you want so your specialist understands your expectations before the service.</p>
      <div class="grid c2-lg" style="align-items:start">
        <form class="card pad stack" data-form="report">
          <label class="field"><span>Requested service</span><select class="input" name="cat"><option value="">Choose…</option>${St.D.categories.map(c => `<option value="${c.id}" ${d.cat === c.id ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select></label>
          <div class="field"><span>Budget (SAR)</span><div class="row"><input class="input" type="number" name="budgetMin" value="${d.budgetMin}"><span class="muted">to</span><input class="input" type="number" name="budgetMax" value="${d.budgetMax}"></div></div>
          <label class="field"><span>Expected result</span><textarea class="input" name="expected" placeholder="e.g. soft honey balayage, natural look, low maintenance">${esc(d.expected)}</textarea></label>
          <div class="field"><span>Preferences</span><div class="chips">${St.D.preferences.map(t => `<button type="button" class="chip ${d.prefs.includes(t) ? "on" : ""}" data-tag="${esc(t)}">${esc(t)}</button>`).join("")}</div></div>
          <label class="field"><span>Questions or notes for the specialist</span><textarea class="input" name="notes" placeholder="e.g. Is a strand test needed? I colored my hair 3 months ago.">${esc(d.notes)}</textarea></label>
          <label class="row" style="gap:10px"><input type="checkbox" name="includeSkin" ${d.includeSkin ? "checked" : ""} ${d.skin ? "" : "disabled"}><span class="small">Include my preliminary skin observations ${d.skin ? "(simulated demo)" : "– none yet, try the Skin Analysis demo"}</span></label>
          <label class="field"><span>Add a recommended salon & service</span><select class="input" name="addSvc"><option value="">Choose from salons…</option>${allSvc.map(({ s, v }) => `<option value="${v.id}">${esc(s.name)} – ${esc(v.name)}</option>`).join("")}</select></label>
          ${d.salons.length ? `<div class="chips">${d.salons.map(id => { const r = St.service(id); return r ? `<span class="chip lav">${esc(r.salon.name)}<button type="button" data-rm="${id}" aria-label="Remove">${icon("x")}</button></span>` : ""; }).join("")}</div>` : ""}
          <div class="row wrap"><button class="btn primary" type="submit">${icon("check")}Save report</button><button class="btn ghost" type="button" data-act="report-new">${icon("refresh")}Clear</button></div>
        </form>
        <div><div class="xs muted" style="margin:0 0 8px 4px;font-weight:800">LIVE PREVIEW</div><div id="rep-prev">${App.reportDoc(d)}</div></div>
      </div>`;
    },
    mount(root) {
      const form = root.querySelector('[data-form="report"]'); if (!form) return;
      const d = App.draft();
      const sync = () => {
        d.cat = form.cat.value; d.budgetMin = +form.budgetMin.value || 0; d.budgetMax = +form.budgetMax.value || 0;
        d.expected = form.expected.value; d.notes = form.notes.value; d.includeSkin = form.includeSkin.checked;
        St.save(); root.querySelector("#rep-prev").innerHTML = App.reportDoc(d);
      };
      form.addEventListener("input", sync);
      form.querySelectorAll("[data-tag]").forEach(b => b.onclick = () => { const t = b.dataset.tag, i = d.prefs.indexOf(t); if (i >= 0) d.prefs.splice(i, 1); else d.prefs.push(t); b.classList.toggle("on", i < 0); sync(); });
      form.addSvc.onchange = () => { const id = form.addSvc.value; if (id && !d.salons.includes(id)) { d.salons.push(id); St.save(); App.refresh(); } };
      form.querySelectorAll("[data-rm]").forEach(b => b.onclick = () => { d.salons = d.salons.filter(x => x !== b.dataset.rm); St.save(); App.refresh(); });
      form.addEventListener("submit", (e) => {
        e.preventDefault(); sync();
        if (!d.cat) return UI.toast("Please choose the requested service");
        const rep = { id: St.id("rep"), date: new Date().toLocaleDateString("en-GB"), data: JSON.parse(JSON.stringify(d)), sharedWith: null, comment: "" };
        St.S.reports.unshift(rep); St.save(); UI.toast("Report saved to your profile");
        App.go("report-" + rep.id);
      });
    },
  };
  Actions["report-new"] = () => { St.S.reportDraft = null; St.save(); App.refresh(); };
  Actions["print"] = () => { try { window.print(); } catch (e) { UI.toast("Printing is not available here"); } };
  Actions["copy-report"] = (el) => { const rep = St.S.reports.find(r => r.id === el.dataset.id); UI.copy(reportText(rep.data, rep), "Report text copied"); };
  Actions["share-report"] = (el) => {
    const rep = St.S.reports.find(r => r.id === el.dataset.id);
    const opts = St.S.salons;
    UI.sheet("Share with a salon (demo)", `<div class="note info">${icon("info")}<div>Sharing is a prototype demonstration. The report is shown in that salon's demo owner dashboard on this device only.</div></div>
      <div class="stack" style="margin-top:12px">${opts.map(s => `<button class="item" style="width:100%;text-align:left" data-act="do-share" data-id="${rep.id}" data-salon="${s.id}"><div class="avatar sm" style="background-image:url('${UI.salonAvatar(s)}')"></div><span class="grow"><b>${esc(s.name)}</b><div class="xs muted">${esc(St.area(s.area).name)}</div></span>${rep.sharedWith === s.id ? icon("check") : ""}</button>`).join("")}</div>`);
  };
  Actions["do-share"] = (el) => { const rep = St.S.reports.find(r => r.id === el.dataset.id); rep.sharedWith = el.dataset.salon; rep.comment = ""; St.save(); UI.closeSheet(); UI.toast("Shared with " + St.salon(rep.sharedWith).name + " (demo)"); App.refresh(); };
  Actions["show-specialist"] = (el) => { const rep = St.S.reports.find(r => r.id === el.dataset.id); UI.sheet("Show to your specialist", App.reportDoc(rep.data, rep)); };
})();
