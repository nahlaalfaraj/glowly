/* GLOWLY prototype – Reels (short vertical salon videos) */
(function () {
  const St = Store, { esc, sar } = UI;
  let observer = null, rafId = null, active = null, muted = true, audio = null;

  // Gentle generated audio for sample clips (no external audio files).
  const CHORDS = { hair: [261.6, 329.6, 392], nails: [293.7, 370, 440], skin: [220, 277.2, 329.6], makeup: [246.9, 311.1, 370], lashes: [196, 246.9, 293.7] };
  function startAudio(scene) {
    stopAudio();
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      const ctx = new AC(), gain = ctx.createGain(); gain.gain.value = 0; gain.connect(ctx.destination);
      gain.gain.linearRampToValueAtTime(0.045, ctx.currentTime + 0.8);
      const oscs = (CHORDS[scene] || CHORDS.skin).map((f, i) => { const o = ctx.createOscillator(); o.type = i ? "sine" : "triangle"; o.frequency.value = f; o.connect(gain); o.start(); return o; });
      const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 0.25; lg.gain.value = 0.02; lfo.connect(lg); lg.connect(gain.gain); lfo.start();
      audio = { ctx, oscs: [...oscs, lfo] };
    } catch (e) { audio = null; }
  }
  function stopAudio() { if (audio) { try { audio.oscs.forEach(o => o.stop()); audio.ctx.close(); } catch (e) {} audio = null; } }

  function reelHTML(r) {
    const s = St.salon(r.salonId); if (!s) return "";
    const v = s.services.find(x => x.id === r.serviceId);
    const liked = St.S.likedReels.includes(r.id), saved = St.S.savedReels.includes(r.id);
    return `<section class="reel" data-reel="${r.id}" aria-label="${esc(r.title)}">
      <div class="reel-stage" data-act="reel-tap">
        ${r.videoKey ? `<video playsinline loop muted preload="metadata" data-video="${r.videoKey}"></video>` : `<canvas></canvas>`}
        <div class="reel-shade"></div>
        <div class="reel-top"><span class="ttl"><img src="glowly-logo.png" alt="">Reels</span>
          <span class="reel-label">${r.videoKey ? "Uploaded by salon (demo)" : "Sample clip – placeholder video"}</span></div>
        <div class="reel-paused"><div>${icon("play", "fill")}</div></div>
        <div class="heart-pop">${icon("heart")}</div>
        <div class="reel-info">
          <button class="salon" data-act="open-salon" data-id="${s.id}"><span class="avatar sm" style="background-image:url('${UI.salonAvatar(s)}')"></span>${esc(s.name)} ${UI.stars(s.rating)}</button>
          <div class="desc"><b>${esc(r.title)}</b><br>${esc(r.desc)}</div>
          ${v ? `<button class="svc-chip" data-act="service-sheet" data-id="${v.id}">${icon(St.cat(v.cat).icon)}<span>${esc(St.cat(v.cat).name)} · ${esc(v.name)}<br><span class="p">${sar(St.finalPrice(s, v))}</span> · View & book</span>${icon("right")}</button>`
               : `<span class="svc-chip">Service no longer offered</span>`}
        </div>
        <div class="reel-actions">
          <button class="${liked ? "on" : ""}" data-act="reel-like" data-id="${r.id}" aria-label="Like"><span class="circ">${icon("heart")}</span><span data-likes>${(r.likes + (liked ? 1 : 0)).toLocaleString("en-US")}</span></button>
          <button class="${saved ? "on" : ""}" data-act="reel-save" data-id="${r.id}" aria-label="Save"><span class="circ">${icon("bookmark")}</span>${saved ? "Saved" : "Save"}</button>
          <button data-act="reel-share" data-id="${r.id}" aria-label="Share"><span class="circ">${icon("share")}</span>Share</button>
          <button data-act="reel-mute" aria-label="Mute or unmute"><span class="circ">${icon(muted ? "mute" : "vol")}</span>${muted ? "Muted" : "Sound"}</button>
          ${v ? `<button data-act="book" data-salon="${s.id}" data-service="${v.id}" aria-label="Demo booking"><span class="circ">${icon("cal")}</span>Book</button>` : ""}
          <button class="fav ${UI.isFav(s.id) ? "on" : ""}" data-act="fav-salon" data-id="${s.id}" aria-label="Save salon"><span class="circ">${icon("store")}</span>Salon</button>
        </div>
        <div class="reel-progress"><i></i></div>
      </div></section>`;
  }

  function activate(sec) {
    if (active === sec) return;
    deactivate();
    active = sec; sec.classList.remove("paused"); sec.dataset.t0 = performance.now() - (+sec.dataset.elapsed || 0);
    const r = St.S.reels.find(x => x.id === sec.dataset.reel);
    const vid = sec.querySelector("video");
    if (vid) {
      vid.muted = muted;
      const play = () => vid.play().catch(() => { vid.muted = true; vid.play().catch(() => sec.classList.add("paused")); });
      if (!vid.src) St.loadMedia(vid.dataset.video).then(url => { if (url) { vid.src = url; play(); } else sec.querySelector(".reel-label").textContent = "Video not available on this device – re-upload in Owner mode"; });
      else play();
      if (!muted) stopAudio();
    } else if (!muted) startAudio(r.scene);
    loop();
  }
  function deactivate() {
    if (!active) return;
    const vid = active.querySelector("video"); if (vid) vid.pause();
    active.dataset.elapsed = performance.now() - (+active.dataset.t0 || 0);
    active = null; cancelAnimationFrame(rafId); stopAudio();
  }
  function loop() {
    cancelAnimationFrame(rafId);
    const frame = (now) => {
      if (!active || !document.body.contains(active)) return;
      const r = St.S.reels.find(x => x.id === active.dataset.reel);
      const bar = active.querySelector(".reel-progress i");
      if (!active.classList.contains("paused")) {
        const cv = active.querySelector("canvas"), vid = active.querySelector("video");
        if (cv) {
          const t = (now - (+active.dataset.t0)) / 1000;
          const w = cv.clientWidth, h = cv.clientHeight, dpr = Math.min(2, window.devicePixelRatio || 1);
          if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
          const ctx = cv.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          art.drawScene(ctx, r.scene, w, h, t, r.sceneOpts || {});
          bar.style.width = ((t % 12) / 12 * 100) + "%";
        } else if (vid && vid.duration) bar.style.width = (vid.currentTime / vid.duration * 100) + "%";
      }
      rafId = requestAnimationFrame(frame);
    };
    rafId = requestAnimationFrame(frame);
  }

  Views.reels = {
    render() {
      const list = St.S.reels;
      if (!list.length) return `<div class="reels"><div class="reels-empty">${icon("reels")}<p>No reels yet.</p></div></div>`;
      // put the requested reel first in view
      return `<div class="reels" id="reels">${list.map(reelHTML).join("")}</div>`;
    },
    mount(root) {
      const box = root.querySelector("#reels"); if (!box) return;
      observer = new IntersectionObserver((ents) => {
        ents.forEach(e => { if (e.isIntersecting && e.intersectionRatio > 0.6) activate(e.target); });
      }, { root: box, threshold: [0.6] });
      box.querySelectorAll(".reel").forEach(sec => observer.observe(sec));
      if (App.reelStart) {
        const t = box.querySelector(`[data-reel="${App.reelStart}"]`); App.reelStart = null;
        if (t) box.scrollTop = t.offsetTop;
      }
      // keyboard navigation
      App._reelKeys = (e) => {
        if (!document.getElementById("reels")) return;
        if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); box.scrollBy({ top: (e.key === "ArrowDown" ? 1 : -1) * box.clientHeight, behavior: "smooth" }); }
        if (e.key === " ") { e.preventDefault(); active && togglePause(active); }
      };
      document.addEventListener("keydown", App._reelKeys);
    },
    unmount() {
      deactivate(); if (observer) observer.disconnect(); observer = null;
      if (App._reelKeys) document.removeEventListener("keydown", App._reelKeys);
    },
  };

  function togglePause(sec) {
    const vid = sec.querySelector("video"), paused = !sec.classList.contains("paused");
    sec.classList.toggle("paused", paused);
    if (paused) { sec.dataset.elapsed = performance.now() - (+sec.dataset.t0); if (vid) vid.pause(); stopAudio(); }
    else { sec.dataset.t0 = performance.now() - (+sec.dataset.elapsed || 0); if (vid) vid.play().catch(() => {}); else if (!muted) startAudio(St.S.reels.find(x => x.id === sec.dataset.reel).scene); }
  }
  let lastTap = 0;
  Actions["reel-tap"] = (el, ev) => {
    if (ev.target.closest("button")) return;
    const sec = el.closest(".reel"), now = Date.now();
    if (now - lastTap < 300) { // double tap = like
      clearTimeout(Actions._tapT);
      const btn = sec.querySelector('[data-act="reel-like"]'); if (!btn.classList.contains("on")) Actions["reel-like"](btn, ev);
      const hp = sec.querySelector(".heart-pop"); hp.classList.add("show"); setTimeout(() => hp.classList.remove("show"), 600);
    } else Actions._tapT = setTimeout(() => togglePause(sec), 280);
    lastTap = now;
  };
  Actions["reel-like"] = (el, ev) => {
    ev && ev.stopPropagation();
    const id = el.dataset.id, L = St.S.likedReels, i = L.indexOf(id), r = St.S.reels.find(x => x.id === id);
    if (i >= 0) L.splice(i, 1); else L.push(id);
    St.save(); el.classList.toggle("on", i < 0); el.querySelector("[data-likes]").textContent = (r.likes + (i < 0 ? 1 : 0)).toLocaleString("en-US");
  };
  Actions["reel-save"] = (el, ev) => {
    ev.stopPropagation();
    const id = el.dataset.id, L = St.S.savedReels, i = L.indexOf(id);
    if (i >= 0) L.splice(i, 1); else L.push(id);
    St.save(); el.classList.toggle("on", i < 0); el.lastChild.textContent = i < 0 ? "Saved" : "Save";
    UI.toast(i < 0 ? "Reel saved to your profile" : "Removed from saved reels");
  };
  Actions["reel-share"] = (el, ev) => {
    ev.stopPropagation();
    const r = St.S.reels.find(x => x.id === el.dataset.id), s = St.salon(r.salonId);
    UI.copy(`${r.title} – ${s.name} on GLOWLY (prototype demo)`, "Share text copied (demo)");
  };
  Actions["reel-mute"] = (el, ev) => {
    ev.stopPropagation(); muted = !muted;
    document.querySelectorAll('[data-act="reel-mute"]').forEach(b => b.innerHTML = `<span class="circ">${icon(muted ? "mute" : "vol")}</span>${muted ? "Muted" : "Sound"}`);
    if (!active) return;
    const vid = active.querySelector("video");
    if (vid) vid.muted = muted;
    else if (muted) stopAudio(); else if (!active.classList.contains("paused")) startAudio(St.S.reels.find(x => x.id === active.dataset.reel).scene);
    if (!vid && !muted) UI.toast("Sample clips play soft generated music");
  };
  Actions["open-reel"] = (el, ev) => { ev.stopPropagation(); UI.closeSheet(true); App.reelStart = el.dataset.id; App.go("reels"); };
})();
