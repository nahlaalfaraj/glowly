/* GLOWLY prototype – Salon Owner dashboard (demo account) */
(function () {
  const St = Store, { esc, sar } = UI;
  const mySalon = () => St.salon(St.D.demoOwnerSalonId);
  App.ownerTab = "overview";
  const statusCls = (s) => s === "Confirmed" ? "ok" : s === "Declined" || s === "Cancelled" ? "no" : "";

  Views.owner = {
    render() {
      const s = mySalon(), tab = App.ownerTab;
      const reels = St.S.reels.filter(r => r.salonId === s.id);
      const bookings = St.S.bookings.filter(b => b.salonId === s.id);
      const shared = St.S.reports.filter(r => r.sharedWith === s.id);
      const tabs = [["overview", "Overview"], ["info", "Salon info"], ["services", "Services"], ["offers", "Offers"], ["reels", "Reels"], ["bookings", `Bookings${bookings.filter(b => b.status === "Requested").length ? " •" : ""}`], ["reviews", "Reviews"]];
      let body = "";
      if (tab === "overview") body = `
        <div class="stats"><div><b>${s.services.length}</b><span>Services</span></div><div><b>${s.offers.length}</b><span>Offers</span></div><div><b>${reels.length}</b><span>Reels</span></div><div><b>${bookings.length}</b><span>Bookings</span></div></div>
        <div class="grid c2" style="margin-top:14px">
          <div class="card pad"><div class="h3">Rating</div>${UI.stars(s.rating, s.reviewsCount + " reviews")}<div class="xs muted" style="margin-top:4px">Calculated from customer reviews – owners cannot edit it.</div></div>
          <div class="card pad"><div class="h3">Shared consultation reports</div><div class="small muted">${shared.length} report${shared.length === 1 ? "" : "s"} shared by customers</div><button class="btn sm soft" style="margin-top:8px" data-otab="bookings">View</button></div>
        </div>
        <div class="row wrap" style="margin-top:14px"><button class="btn primary" data-act="owner-preview">${icon("eye")}Preview as customer</button>
          <button class="btn soft" data-act="owner-add-reel">${icon("video")}Add a reel</button><button class="btn soft" data-act="owner-service">${icon("plus")}Add a service</button></div>`;
      if (tab === "info") body = `<form class="card pad stack" data-form="owner-info">
          <div class="row wrap" style="gap:16px">
            <div style="text-align:center"><div class="avatar lg" id="o-logo" style="background-image:url('${UI.salonAvatar(s)}');margin:0 auto 8px"></div><label class="btn sm soft">${icon("image")}Logo<input type="file" accept="image/*" class="sr-only" data-img="logo"></label></div>
            <div class="grow"><div class="profile-cover" id="o-cover" style="background-image:url('${UI.salonImg(s)}');aspect-ratio:16/7;border-radius:16px"></div>
              <div class="row wrap" style="margin-top:8px"><label class="btn sm soft">${icon("image")}Cover photo<input type="file" accept="image/*" class="sr-only" data-img="cover"></label>
              <label class="btn sm soft">${icon("plus")}Add portfolio photo<input type="file" accept="image/*" class="sr-only" data-img="gallery"></label>
              ${s.coverImg || s.logoImg || (s.gallery || []).length ? `<button type="button" class="btn sm ghost" data-act="owner-reset-images">Reset images</button>` : ""}</div></div></div>
          <label class="field"><span>Salon name</span><input class="input" name="name" value="${esc(s.name)}" required></label>
          <label class="field"><span>Short description</span><input class="input" name="short" value="${esc(s.short)}" maxlength="120"></label>
          <label class="field"><span>About</span><textarea class="input" name="about">${esc(s.about)}</textarea></label>
          <div class="grid c2"><label class="field"><span>Location (area)</span><select class="input" name="area">${St.D.areas.filter(a => a.id !== "center").map(a => `<option value="${a.id}" ${s.area === a.id ? "selected" : ""}>${esc(a.name)}</option>`).join("")}</select></label>
            <label class="field"><span>Working hours</span><input class="input" name="hours" value="${esc(s.hours)}"></label>
            <label class="field"><span>Contact phone (sample)</span><input class="input" name="phone" value="${esc(s.phone)}"></label></div>
          <div class="field"><span>Salon features</span><div class="chips">${St.D.preferences.map(t => `<button type="button" class="chip ${s.tags.includes(t) ? "on" : ""}" data-tag="${esc(t)}">${esc(t)}</button>`).join("")}</div></div>
          <button class="btn primary" type="submit">${icon("check")}Save salon info</button></form>`;
      if (tab === "services") body = `<div class="card pad">${s.services.map(v => `<div class="svc-row"><span class="ic">${icon(St.cat(v.cat).icon)}</span>
            <div class="grow"><b>${esc(v.name)}</b><div class="xs muted">${esc(St.cat(v.cat).name)} · ${v.duration} min</div><div class="small">${UI.priceOf(s, v)}</div></div>
            <button class="icon-btn" data-act="owner-service" data-id="${v.id}" aria-label="Edit">${icon("edit")}</button>
            <button class="icon-btn" data-act="owner-del-service" data-id="${v.id}" aria-label="Remove">${icon("trash")}</button></div>`).join("") || UI.empty("No services yet.")}
          <button class="btn primary" style="margin-top:12px" data-act="owner-service">${icon("plus")}Add service</button></div>`;
      if (tab === "offers") body = `<div class="card pad"><div class="h3" style="margin-bottom:6px">Promotional offers</div>${s.offers.map(o => { const v = s.services.find(x => x.id === o.serviceId);
            return `<div class="item"><span class="sic">${icon("tag")}</span><div class="grow"><b>${esc(o.title)}</b><div class="xs muted">${v ? esc(v.name) : "Service removed"} · ${o.discount ? o.discount + "% off" : "no price discount"} · until ${esc(o.ends)}</div></div>
            <button class="icon-btn" data-act="owner-offer" data-id="${o.id}" aria-label="Edit">${icon("edit")}</button><button class="icon-btn" data-act="owner-del-offer" data-id="${o.id}" aria-label="Remove">${icon("trash")}</button></div>`; }).join("") || UI.empty("No offers yet.")}
          <button class="btn primary" style="margin-top:12px" data-act="owner-offer">${icon("plus")}Add offer</button></div>
          <div class="card pad" style="margin-top:14px"><div class="h3" style="margin-bottom:6px">Packages</div>${s.packages.map((p, i) => `<div class="item"><span class="sic">${icon("gift")}</span><div class="grow"><b>${esc(p.name)}</b><div class="xs muted">${esc(p.detail)} · ${sar(p.price)}</div></div><button class="icon-btn" data-act="owner-del-pack" data-i="${i}" aria-label="Remove">${icon("trash")}</button></div>`).join("") || UI.empty("No packages.")}
          <button class="btn soft" style="margin-top:12px" data-act="owner-pack">${icon("plus")}Add package</button></div>`;
      if (tab === "reels") body = `<div class="card pad"><div class="note info" style="margin-bottom:12px">${icon("info")}<div>Each reel is linked to your salon and one of your services. Customers see it in the Reels feed and on your profile. Uploaded videos stay on this device (demo).</div></div>
          ${reels.map(r => { const v = s.services.find(x => x.id === r.serviceId); return `<div class="item"><img src="${art.snapshot(r.scene || "skin")}" alt="" style="width:46px;height:82px;object-fit:cover;border-radius:10px">
            <div class="grow"><b>${esc(r.title)}</b><div class="xs muted">${v ? esc(v.name) + " · " + sar(St.finalPrice(s, v)) : "Linked service removed"} · ${r.videoKey ? "uploaded video" : "sample clip"}</div></div>
            <button class="btn sm soft" data-act="open-reel" data-id="${r.id}">${icon("play")}Preview</button><button class="icon-btn" data-act="owner-del-reel" data-id="${r.id}" aria-label="Remove reel">${icon("trash")}</button></div>`; }).join("") || UI.empty("No reels yet.")}
          <button class="btn primary" style="margin-top:12px" data-act="owner-add-reel">${icon("video")}Add a reel</button></div>`;
      if (tab === "bookings") body = `<div class="card pad"><div class="note info" style="margin-bottom:8px">${icon("info")}<div>Demo booking requests made by the demo customer on this device.</div></div>
          ${bookings.length ? bookings.map(b => { const r = St.service(b.serviceId); return `<div class="item"><span class="sic">${icon("cal")}</span>
            <div class="grow"><b>${esc(r ? r.service.name : "Service")}</b><div class="xs muted">${esc(St.S.user.name)} · ${esc(new Date(b.date).toLocaleDateString("en-GB", { day: "numeric", month: "short" }))} ${b.time}${b.note ? " · “" + esc(b.note) + "”" : ""}</div></div>
            <span class="status ${statusCls(b.status)}">${b.status}</span>
            ${b.status === "Requested" ? `<button class="btn sm primary" data-act="owner-booking" data-id="${b.id}" data-s="Confirmed">Accept</button><button class="btn sm danger" data-act="owner-booking" data-id="${b.id}" data-s="Declined">Decline</button>` : ""}</div>`; }).join("")
            : UI.empty("No booking requests yet. Switch to the customer account and book a service at this salon.")}</div>
          <div class="card pad" style="margin-top:14px"><div class="h3" style="margin-bottom:6px">Shared consultation reports</div>${shared.length ? shared.map(r => `<div class="item"><span class="sic">${icon("file")}</span><div class="grow"><b>${esc(r.data.cat ? St.cat(r.data.cat).name : "Report")}</b><div class="xs muted">${esc(St.S.user.name)} · ${esc(r.date)}${r.comment ? " · replied" : ""}</div></div>
            <button class="btn sm soft" data-act="owner-report" data-id="${r.id}">Review</button></div>`).join("") : UI.empty("No reports shared with this salon yet.")}</div>`;
      if (tab === "reviews") body = `<div class="card pad"><div class="row" style="gap:14px"><div style="font-size:38px;font-weight:800;color:var(--plum)">${s.rating.toFixed(1)}</div>${UI.stars(s.rating, s.reviewsCount + " reviews")}</div>
          ${s.reviews.map(r => `<div class="review"><div class="row between"><b>${esc(r.name)}</b><span class="xs muted">${esc(r.date)}</span></div>${UI.stars(r.rating)}<div class="small">${esc(r.text)}</div></div>`).join("")}</div>`;
      return `
      <div class="owner-banner">${icon("store")}<div class="grow"><b>Salon Owner mode</b> · Demo account for ${esc(s.name)}. Changes appear in the customer app.</div></div>
      <div class="prof-head" style="margin-top:12px"><div class="avatar lg" style="background-image:url('${UI.salonAvatar(s)}')"></div>
        <div class="grow"><div class="nm">${esc(s.name)}</div><div class="small" style="opacity:.92">${icon("pin")} ${esc(St.area(s.area).name)}, Hail · ${esc(s.hours)}</div>
          <span class="member">${icon("star")}${s.rating.toFixed(1)} · ${s.reviewsCount} reviews</span></div></div>
      <div class="tabs" style="margin-top:12px">${tabs.map(([k, l]) => `<button class="${tab === k ? "on" : ""}" data-otab="${k}">${l}</button>`).join("")}</div>
      <div class="fade-in">${body}</div>
      <div class="card pad" style="margin-top:16px"><div class="row between wrap"><div><b style="color:var(--plum)">Customer experience</b><div class="small muted">Switch back to the demo customer account (${esc(St.S.user.name)}).</div></div>
        <button class="btn ghost" data-act="switch-mode">${icon("swap")}Switch to Customer</button></div></div>`;
    },
    mount(root) {
      const s = mySalon();
      root.querySelectorAll("[data-otab]").forEach(b => b.addEventListener("click", () => { App.ownerTab = b.dataset.otab; App.refresh(); }));
      const f = root.querySelector('[data-form="owner-info"]');
      if (f) {
        f.querySelectorAll("[data-tag]").forEach(b => b.onclick = () => { const t = b.dataset.tag, i = s.tags.indexOf(t); if (i >= 0) s.tags.splice(i, 1); else s.tags.push(t); b.classList.toggle("on", i < 0); });
        f.querySelectorAll("[data-img]").forEach(inp => inp.onchange = async () => {
          const file = inp.files[0]; if (!file) return;
          try {
            const kind = inp.dataset.img, url = await UI.readImage(file, kind === "logo" ? 300 : 1000);
            if (kind === "logo") s.logoImg = url; else if (kind === "cover") s.coverImg = url; else (s.gallery = s.gallery || []).unshift(url);
            St.save(); UI.toast(kind === "gallery" ? "Photo added to portfolio" : "Image updated"); App.refresh();
          } catch (e) { UI.toast("Image could not be saved (storage may be full)"); }
        });
        f.onsubmit = (e) => { e.preventDefault(); Object.assign(s, { name: f.name.value.trim() || s.name, short: f.short.value.trim(), about: f.about.value.trim(), area: f.area.value, hours: f.hours.value.trim(), phone: f.phone.value.trim() });
          const a = St.area(s.area); s.x = a.x + 0.3; s.y = a.y + 0.3; St.save(); UI.toast("Salon info saved – visible to customers"); App.refresh(); };
      }
    },
  };
  Actions["owner-preview"] = () => { App.salonTab = "services"; App.go("salon-" + mySalon().id); };
  Actions["owner-reset-images"] = () => { const s = mySalon(); delete s.logoImg; delete s.coverImg; s.gallery = []; St.save(); App.refresh(); };

  // ----- services -----
  Actions["owner-service"] = (el) => {
    const s = mySalon(), v = el.dataset.id ? s.services.find(x => x.id === el.dataset.id) : null;
    UI.sheet(v ? "Edit service" : "Add service", `<form class="stack" data-form="svc">
      <label class="field"><span>Service name</span><input class="input" name="name" value="${esc(v?.name || "")}" required placeholder="e.g. Glossy Blow-out"></label>
      <label class="field"><span>Category</span><select class="input" name="cat">${St.D.categories.map(c => `<option value="${c.id}" ${v?.cat === c.id ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select></label>
      <div class="grid c2"><label class="field"><span>Price (SAR)</span><input class="input" name="price" type="number" min="1" value="${v?.price || ""}" required></label>
        <label class="field"><span>Duration (minutes)</span><input class="input" name="duration" type="number" min="10" step="5" value="${v?.duration || 60}" required></label></div>
      <button class="btn primary block" type="submit">${icon("check")}${v ? "Save changes" : "Add service"}</button></form>`, {
      onMount(ov) { const f = ov.querySelector("form"); f.onsubmit = (e) => { e.preventDefault();
        const data = { name: f.name.value.trim(), cat: f.cat.value, price: Math.max(1, +f.price.value), duration: +f.duration.value };
        if (v) Object.assign(v, data); else s.services.push({ id: St.id("svc"), ...data });
        St.save(); UI.closeSheet(); App.ownerTab = "services"; UI.toast(v ? "Service updated – customers see the new price" : "Service added"); App.refresh(); }; },
    });
  };
  Actions["owner-del-service"] = (el) => {
    const s = mySalon(), id = el.dataset.id;
    s.services = s.services.filter(x => x.id !== id); s.offers = s.offers.filter(o => o.serviceId !== id);
    St.save(); UI.toast("Service removed (linked offers removed)"); App.refresh();
  };
  // ----- offers & packages -----
  Actions["owner-offer"] = (el) => {
    const s = mySalon(), o = el.dataset.id ? s.offers.find(x => x.id === el.dataset.id) : null;
    if (!s.services.length) return UI.toast("Add a service first");
    UI.sheet(o ? "Edit offer" : "Add offer", `<form class="stack" data-form="offer">
      <label class="field"><span>Offer title</span><input class="input" name="title" value="${esc(o?.title || "")}" required placeholder="e.g. 20% off this weekend"></label>
      <label class="field"><span>Service</span><select class="input" name="serviceId">${s.services.map(v => `<option value="${v.id}" ${o?.serviceId === v.id ? "selected" : ""}>${esc(v.name)} – ${sar(v.price)}</option>`).join("")}</select></label>
      <div class="grid c2"><label class="field"><span>Discount % (0 = no price change)</span><input class="input" name="discount" type="number" min="0" max="80" value="${o?.discount ?? 10}"></label>
        <label class="field"><span>Valid until</span><input class="input" name="ends" value="${esc(o?.ends || "31 Dec")}"></label></div>
      <button class="btn primary block" type="submit">${icon("check")}${o ? "Save offer" : "Publish offer"}</button></form>`, {
      onMount(ov) { const f = ov.querySelector("form"); f.onsubmit = (e) => { e.preventDefault();
        const data = { title: f.title.value.trim(), serviceId: f.serviceId.value, discount: Math.min(80, Math.max(0, +f.discount.value || 0)), ends: f.ends.value.trim() };
        if (o) Object.assign(o, data); else s.offers.push({ id: St.id("off"), ...data });
        St.save(); UI.closeSheet(); App.ownerTab = "offers"; UI.toast("Offer saved – shown on Home and your profile"); App.refresh(); }; },
    });
  };
  Actions["owner-del-offer"] = (el) => { const s = mySalon(); s.offers = s.offers.filter(o => o.id !== el.dataset.id); St.save(); UI.toast("Offer removed"); App.refresh(); };
  Actions["owner-pack"] = () => {
    UI.sheet("Add package", `<form class="stack"><label class="field"><span>Package name</span><input class="input" name="name" required></label>
      <label class="field"><span>What is included</span><input class="input" name="detail" required></label><label class="field"><span>Price (SAR)</span><input class="input" name="price" type="number" min="1" required></label>
      <button class="btn primary block" type="submit">Add package</button></form>`, { onMount(ov) { const f = ov.querySelector("form"); f.onsubmit = (e) => { e.preventDefault();
        mySalon().packages.push({ name: f.name.value.trim(), detail: f.detail.value.trim(), price: +f.price.value }); St.save(); UI.closeSheet(); App.ownerTab = "offers"; App.refresh(); }; } });
  };
  Actions["owner-del-pack"] = (el) => { mySalon().packages.splice(+el.dataset.i, 1); St.save(); App.refresh(); };

  // ----- reels -----
  Actions["owner-add-reel"] = () => {
    const s = mySalon(); if (!s.services.length) return UI.toast("Add a service first");
    let file = null;
    UI.sheet("Add a reel", `<form class="stack" data-form="reel">
      <div class="field"><span>Video</span><div class="chips"><button type="button" class="chip on" data-src="upload">${icon("upload")}Upload video</button><button type="button" class="chip" data-src="sample">${icon("sparkle")}Use a sample clip</button></div></div>
      <div id="src-upload"><label class="upload" style="padding:18px"><span class="small"><b>Choose a short vertical video</b><br><span class="xs muted">MP4/WebM/MOV · up to 50 MB · stays on this device</span></span>
        <span class="btn sm soft">${icon("video")}Choose file</span><input type="file" accept="video/*" class="sr-only" id="rv-file"></label>
        <video id="rv-prev" playsinline muted loop style="display:none;width:100%;max-height:300px;border-radius:14px;margin-top:8px;background:#000"></video></div>
      <label class="field" id="src-sample" style="display:none"><span>Sample clip style</span><select class="input" name="scene">${Object.entries(art.sceneNames).map(([k, l]) => `<option value="${k}">${l}</option>`).join("")}</select></label>
      <label class="field"><span>Title</span><input class="input" name="title" required placeholder="e.g. Glossy blow-out result"></label>
      <label class="field"><span>Description</span><textarea class="input" name="desc" placeholder="What does the video show?"></textarea></label>
      <label class="field"><span>Featured service (linked)</span><select class="input" name="serviceId">${s.services.map(v => `<option value="${v.id}">${esc(v.name)} – ${sar(St.finalPrice(s, v))}</option>`).join("")}</select></label>
      <button class="btn primary block" type="submit">${icon("send")}Publish reel</button></form>`, {
      onMount(ov) {
        const f = ov.querySelector("form"); let src = "upload";
        ov.querySelectorAll("[data-src]").forEach(b => b.onclick = () => { src = b.dataset.src; ov.querySelectorAll("[data-src]").forEach(x => x.classList.toggle("on", x === b));
          ov.querySelector("#src-upload").style.display = src === "upload" ? "" : "none"; ov.querySelector("#src-sample").style.display = src === "sample" ? "" : "none"; });
        ov.querySelector("#rv-file").onchange = (e) => { file = e.target.files[0]; if (!file) return;
          if (!file.type.startsWith("video/")) { file = null; return UI.toast("Please choose a video file"); }
          if (file.size > 50 * 1024 * 1024) { file = null; return UI.toast("Video is larger than 50 MB"); }
          const pv = ov.querySelector("#rv-prev"); pv.src = URL.createObjectURL(file); pv.style.display = "block"; pv.play().catch(() => {}); };
        f.onsubmit = async (e) => { e.preventDefault();
          const v = s.services.find(x => x.id === f.serviceId.value);
          const reel = { id: St.id("reel"), salonId: s.id, serviceId: v.id, title: f.title.value.trim(), desc: f.desc.value.trim() || v.name, likes: 0, scene: art.sceneForCat(v.cat), owner: true };
          if (src === "upload") { if (!file) return UI.toast("Choose a video or use a sample clip"); reel.videoKey = reel.id; const ok = await St.putMedia(reel.id, file); if (!ok) UI.toast("Video kept for this session only"); }
          else reel.scene = f.scene.value;
          St.S.reels.unshift(reel); St.save(); UI.closeSheet(); App.ownerTab = "reels"; UI.toast("Reel published – now in the Reels feed"); App.refresh();
        };
      },
    });
  };
  Actions["owner-del-reel"] = (el) => { const r = St.S.reels.find(x => x.id === el.dataset.id); if (r?.videoKey) St.delMedia(r.videoKey); St.S.reels = St.S.reels.filter(x => x.id !== el.dataset.id); St.save(); UI.toast("Reel removed"); App.refresh(); };
  // ----- bookings & reports -----
  Actions["owner-booking"] = (el) => { const b = St.S.bookings.find(x => x.id === el.dataset.id); b.status = el.dataset.s; St.save(); UI.toast(`Booking ${b.status.toLowerCase()} (demo)`); App.refresh(); };
  Actions["owner-report"] = (el) => {
    const rep = St.S.reports.find(r => r.id === el.dataset.id);
    UI.sheet("Customer consultation report", App.reportDoc(rep.data, rep) + `<form class="stack" style="margin-top:14px"><label class="field"><span>Specialist comment (shown to the customer)</span>
      <textarea class="input" name="c" placeholder="e.g. A strand test is recommended before coloring.">${esc(rep.comment)}</textarea></label><button class="btn primary" type="submit">${icon("send")}Send comment</button></form>`, {
      onMount(ov) { const f = ov.querySelector("form"); f.onsubmit = (e) => { e.preventDefault(); rep.comment = f.c.value.trim(); St.save(); UI.closeSheet(); UI.toast("Comment added – the customer can see it"); App.refresh(); }; },
    });
  };
})();
