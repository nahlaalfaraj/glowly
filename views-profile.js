/* GLOWLY prototype – Customer profile (demo account) */
(function () {
  const St = Store, { esc, sar } = UI;
  const acc = (key, ic, title, count, body, open = false) => `<details class="card acc" data-acc="${key}" ${open || App.openAcc === key ? "open" : ""}>
    <summary><span class="sic">${icon(ic)}</span>${title}<span class="cnt">${count}</span><span class="chev">${icon("right")}</span></summary><div class="acc-body">${body}</div></details>`;
  const statusCls = (s) => s === "Confirmed" ? "ok" : s === "Declined" || s === "Cancelled" ? "no" : "";

  Views.profile = {
    render() {
      const S = St.S;
      if (S.mode === "owner") return Views.owner.render();
      const u = S.user, p = u.prefs;
      const favs = S.favSalons.map(St.salon).filter(Boolean);
      const saved = S.savedServices.map(St.service).filter(Boolean);
      const liked = S.reels.filter(r => S.likedReels.includes(r.id)), savedR = S.reels.filter(r => S.savedReels.includes(r.id));
      const upcoming = S.bookings.filter(b => b.status === "Requested" || b.status === "Confirmed"), history = S.bookings.filter(b => !upcoming.includes(b));
      const bookingItem = (b) => { const r = St.service(b.serviceId), s = St.salon(b.salonId); if (!s) return "";
        return `<div class="item"><div class="avatar sm" style="background-image:url('${UI.salonAvatar(s)}')"></div>
          <div class="grow"><b>${esc(r ? r.service.name : "Service")}</b><div class="xs muted">${esc(s.name)} · ${esc(new Date(b.date).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }))} · ${b.time}</div></div>
          <span class="status ${statusCls(b.status)}">${b.status}</span>
          ${b.status === "Requested" || b.status === "Confirmed" ? `<button class="btn sm danger" data-act="cancel-booking" data-id="${b.id}">Cancel</button>` : ""}</div>`; };
      return `
      <div class="prof-head fade-in">
        <div class="avatar lg" style="${u.photo ? `background-image:url('${u.photo}')` : "background:rgba(255,255,255,.25)"}">${u.photo ? "" : esc(u.name.split(" ").map(w => w[0]).slice(0, 2).join(""))}</div>
        <div class="grow"><div class="nm">${esc(u.name)}</div>
          <div class="small" style="opacity:.92">${icon("pin")} ${esc(St.area(u.area).name)}, Hail, Saudi Arabia</div>
          <div class="row wrap" style="gap:6px"><span class="member">${icon("sparkle")}${esc(u.membership)}</span><span class="member">${esc(u.accountType)} · Demo account</span></div></div>
        <button class="icon-btn" data-act="edit-profile" aria-label="Edit profile">${icon("edit")}</button>
      </div>
      <div class="stats"><div><b>${favs.length}</b><span>Favorites</span></div><div><b>${saved.length}</b><span>Saved</span></div><div><b>${upcoming.length}</b><span>Bookings</span></div><div><b>${S.reports.length}</b><span>Reports</span></div></div>

      <div class="stack" style="margin-top:16px">
      ${acc("prefs", "sparkle", "Beauty Preferences", "used by the Finder", `
        <div class="small muted" style="margin-bottom:10px">These preferences fill the Smart Beauty Finder and new consultation reports automatically.</div>
        <div class="field"><span>Favorite service categories</span><div class="chips">${St.D.categories.map(c => `<button class="chip ${p.categories.includes(c.id) ? "on" : ""}" data-pcat="${c.id}">${esc(c.name)}</button>`).join("")}</div></div>
        <div class="grid c2" style="margin-top:12px">
          <div class="field"><span>Usual budget (SAR)</span><div class="row"><input class="input" type="number" data-p="budgetMin" value="${p.budgetMin}"><span class="muted">to</span><input class="input" type="number" data-p="budgetMax" value="${p.budgetMax}"></div></div>
          <label class="field"><span>Preferred minimum rating</span><select class="input" data-p="minRating">${[0, 3.5, 4, 4.5].map(v => `<option value="${v}" ${p.minRating === v ? "selected" : ""}>${v ? v + "+" : "Any"}</option>`).join("")}</select></label>
          <label class="field"><span>Maximum distance</span><select class="input" data-p="maxDistance">${[5, 10, 15].map(v => `<option value="${v}" ${p.maxDistance === v ? "selected" : ""}>${v} km</option>`).join("")}</select></label>
        </div>
        <div class="field" style="margin-top:12px"><span>Other preferences</span><div class="chips">${St.D.preferences.map(t => `<button class="chip ${p.tags.includes(t) ? "on" : ""}" data-ptag="${esc(t)}">${esc(t)}</button>`).join("")}</div></div>
        <div class="row wrap" style="margin-top:14px"><button class="btn primary" data-act="save-prefs">${icon("check")}Save preferences</button><button class="btn soft" data-act="prefs-to-finder">${icon("sparkle")}Use in Finder</button></div>`, true)}

      ${acc("favs", "heart", "Favorite salons", favs.length, favs.length ? `<div class="grid c2">${favs.map(UI.listCard).join("")}</div>` : UI.empty("No favorite salons yet.", `<a class="btn soft" href="#explore">Explore salons</a>`))}

      ${acc("saved", "bookmark", "Saved services", saved.length, saved.length ? saved.map(({ salon: s, service: v }) => `<div class="item"><span class="sic">${icon(St.cat(v.cat).icon)}</span>
          <div class="grow" data-act="service-sheet" data-id="${v.id}" style="cursor:pointer"><b>${esc(v.name)}</b><div class="xs muted">${esc(s.name)} · ${sar(St.finalPrice(s, v))}</div></div>
          <button class="btn sm primary" data-act="book" data-salon="${s.id}" data-service="${v.id}">Book</button>
          <button class="icon-btn on" data-act="save-service" data-id="${v.id}" aria-label="Remove">${icon("bookmark")}</button></div>`).join("") : UI.empty("No saved services yet."))}

      ${acc("reels", "reels", "Liked & saved Reels", liked.length + savedR.length, (liked.length || savedR.length) ? `
          ${savedR.length ? `<div class="xs muted" style="font-weight:800;margin-bottom:6px">SAVED</div><div class="hscroll">${savedR.map(UI.reelThumb).join("")}</div>` : ""}
          ${liked.length ? `<div class="xs muted" style="font-weight:800;margin:6px 0">LIKED</div><div class="hscroll">${liked.map(UI.reelThumb).join("")}</div>` : ""}` : UI.empty("Like or save reels to see them here.", `<a class="btn soft" href="#reels">Watch Reels</a>`))}

      ${acc("bookings", "cal", "Demo bookings", S.bookings.length, `<div class="note info" style="margin-bottom:8px">${icon("info")}<div>Bookings are prototype demonstrations saved on this device. They are not sent to real salons.</div></div>
          ${upcoming.length ? `<div class="xs muted" style="font-weight:800">UPCOMING</div>${upcoming.map(bookingItem).join("")}` : UI.empty("No upcoming demo bookings.")}
          ${history.length ? `<div class="xs muted" style="font-weight:800;margin-top:10px">HISTORY</div>${history.map(bookingItem).join("")}` : ""}`)}

      ${acc("reports", "file", "Consultation reports", S.reports.length, (S.reports.length ? S.reports.map(r => `<div class="item"><span class="sic">${icon("file")}</span>
          <div class="grow"><b>${esc(r.data.cat ? St.cat(r.data.cat).name : "Report")}</b><div class="xs muted">${esc(r.date)}${r.sharedWith ? " · shared with " + esc(St.salon(r.sharedWith)?.name || "") : ""}${r.comment ? " · specialist replied" : ""}</div></div>
          <a class="btn sm soft" href="#report-${r.id}">Open</a><button class="icon-btn" data-act="del-report" data-id="${r.id}" aria-label="Delete report">${icon("trash")}</button></div>`).join("") : UI.empty("No reports yet.")) + `<a class="btn primary" style="margin-top:10px" href="#report">${icon("plus")}New report</a>`)}

      ${acc("settings", "settings", "Account settings & privacy", "", `
        <label class="item"><span class="grow small"><b>Booking reminders</b><div class="xs muted">Demo setting – no notifications are actually sent</div></span><input type="checkbox" data-set="notifications" ${u.settings.notifications ? "checked" : ""}></label>
        <label class="item"><span class="grow small"><b>Keep my skin analysis results</b><div class="xs muted">Photos are never stored; only the demo results</div></span><input type="checkbox" data-set="saveSkinResults" ${u.settings.saveSkinResults ? "checked" : ""}></label>
        <label class="item"><span class="grow small"><b>Personalized recommendations</b><div class="xs muted">Use my Beauty Preferences in the Finder</div></span><input type="checkbox" data-set="personalized" ${u.settings.personalized ? "checked" : ""}></label>
        <div class="row wrap" style="margin-top:12px">
          <button class="btn sm soft" data-act="del-skin">${icon("trash")}Delete skin results${S.skin ? "" : " (none)"}</button>
          <button class="btn sm danger" data-act="reset-demo">${icon("refresh")}Reset all demo data</button></div>
        <div class="note info" style="margin-top:12px">${icon("shield")}<div>Privacy: in this prototype all data stays in your browser. Following the Saudi Personal Data Protection Law principles, photos need consent, are not uploaded, and you can delete your data at any time.</div></div>`)}
      </div>

      <div class="card pad" style="margin-top:16px"><div class="row between wrap"><div><b style="color:var(--plum)">Are you a salon owner?</b><div class="small muted">Switch to the demo Salon Owner account to manage a salon.</div></div>
        <button class="btn primary" data-act="switch-mode">${icon("swap")}Switch to Salon Owner (demo)</button></div></div>
      <p class="footer-note">Demo customer account · fictional contact details · no real authentication.</p>`;
    },
    mount(root) {
      if (St.S.mode === "owner") return Views.owner.mount(root);
      const p = St.S.user.prefs;
      root.querySelectorAll("details[data-acc]").forEach(d => d.addEventListener("toggle", () => { if (d.open) App.openAcc = d.dataset.acc; }));
      root.querySelectorAll("[data-pcat]").forEach(b => b.onclick = () => { const c = b.dataset.pcat, i = p.categories.indexOf(c); if (i >= 0) p.categories.splice(i, 1); else p.categories.push(c); b.classList.toggle("on", i < 0); });
      root.querySelectorAll("[data-ptag]").forEach(b => b.onclick = () => { const t = b.dataset.ptag, i = p.tags.indexOf(t); if (i >= 0) p.tags.splice(i, 1); else p.tags.push(t); b.classList.toggle("on", i < 0); });
      root.querySelectorAll("[data-p]").forEach(el => el.onchange = () => { p[el.dataset.p] = +el.value; });
      root.querySelectorAll("[data-set]").forEach(el => el.onchange = () => { St.S.user.settings[el.dataset.set] = el.checked; St.save(); UI.toast("Setting saved"); });
    },
  };
  Actions["save-prefs"] = () => {
    const p = St.S.user.prefs; if (p.budgetMax < p.budgetMin) [p.budgetMin, p.budgetMax] = [p.budgetMax, p.budgetMin];
    St.save(); App.finder = null; App.finderResults = null; UI.toast("Beauty Preferences saved");
  };
  Actions["prefs-to-finder"] = () => { Actions["save-prefs"](); App.go("finder"); };
  Actions["cancel-booking"] = (el) => {
    UI.sheet("Cancel demo booking?", `<p class="small">This cancels the demo booking on this device.</p><div class="row"><button class="btn danger" data-act="do-cancel" data-id="${el.dataset.id}">Yes, cancel</button><button class="btn ghost" data-act="close-sheet">Keep it</button></div>`);
  };
  Actions["do-cancel"] = (el) => { const b = St.S.bookings.find(x => x.id === el.dataset.id); if (b) b.status = "Cancelled"; St.save(); UI.closeSheet(); App.openAcc = "bookings"; UI.toast("Demo booking cancelled"); App.refresh(); };
  Actions["del-report"] = (el) => { St.S.reports = St.S.reports.filter(r => r.id !== el.dataset.id); St.save(); App.openAcc = "reports"; UI.toast("Report deleted"); App.refresh(); };
  Actions["del-skin"] = () => { St.S.skin = null; if (St.S.reportDraft) { St.S.reportDraft.skin = null; St.S.reportDraft.includeSkin = false; } St.save(); UI.toast("Skin results deleted"); App.refresh(); };
  Actions["reset-demo"] = () => {
    UI.sheet("Reset demo data?", `<p class="small">This restores the original sample data and removes your favorites, bookings, reports and any owner edits on this device.</p>
      <div class="row"><button class="btn danger" data-act="do-reset">Reset</button><button class="btn ghost" data-act="close-sheet">Cancel</button></div>`);
  };
  Actions["do-reset"] = () => { Store.reset(); location.hash = "#home"; location.reload(); };
  Actions["edit-profile"] = () => {
    const u = St.S.user;
    UI.sheet("Edit profile", `<form class="stack" data-form="profile">
      <div class="row" style="gap:14px"><div class="avatar lg" id="pp" style="${u.photo ? `background-image:url('${u.photo}')` : ""}">${u.photo ? "" : esc(u.name[0])}</div>
        <div class="stack"><label class="btn sm soft">${icon("camera")}Change photo<input type="file" accept="image/*" class="sr-only" id="pp-file"></label>${u.photo ? `<button type="button" class="btn sm ghost" id="pp-rm">Remove photo</button>` : ""}</div></div>
      <label class="field"><span>Full name</span><input class="input" name="name" value="${esc(u.name)}" required></label>
      <label class="field"><span>Email (demo)</span><input class="input" name="email" type="email" value="${esc(u.email)}"></label>
      <label class="field"><span>Phone (optional)</span><input class="input" name="phone" value="${esc(u.phone)}" placeholder="Optional"></label>
      <label class="field"><span>Location</span><select class="input" name="area">${St.D.areas.map(a => `<option value="${a.id}" ${u.area === a.id ? "selected" : ""}>${esc(a.name)}, Hail</option>`).join("")}</select></label>
      <div class="xs muted">Account type: ${esc(u.accountType)} · Membership: ${esc(u.membership)} · Demo account</div>
      <button class="btn primary block" type="submit">${icon("check")}Save profile</button></form>`, {
      onMount(ov) {
        const f = ov.querySelector("form"); let photo = u.photo;
        ov.querySelector("#pp-file").onchange = async (e) => { try { photo = await UI.readImage(e.target.files[0], 300); const pp = ov.querySelector("#pp"); pp.style.backgroundImage = `url('${photo}')`; pp.textContent = ""; } catch (x) { UI.toast("Could not open image"); } };
        const rm = ov.querySelector("#pp-rm"); if (rm) rm.onclick = () => { photo = ""; const pp = ov.querySelector("#pp"); pp.style.backgroundImage = ""; pp.textContent = u.name[0]; };
        f.onsubmit = (e) => { e.preventDefault(); Object.assign(u, { name: f.name.value.trim() || u.name, email: f.email.value.trim(), phone: f.phone.value.trim(), area: f.area.value, photo });
          St.S.area = u.area; St.save(); UI.closeSheet(); UI.toast("Profile saved"); App.refresh(); };
      },
    });
  };
  Actions["switch-mode"] = () => {
    St.S.mode = St.S.mode === "owner" ? "customer" : "owner"; St.save();
    UI.toast(St.S.mode === "owner" ? "Switched to Salon Owner demo account" : "Switched to customer demo account");
    App.renderNav(); App.go("profile", true);
  };
})();
