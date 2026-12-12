/* GLOWLY prototype – icons and generated artwork.
   All imagery is drawn in code (SVG / canvas) so the prototype runs offline
   and contains no third-party photos or videos. */
(function () {
  const P = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-6h4v6"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    play: '<path d="M7 4.5v15l12-7.5z"/>',
    reels: '<rect x="4" y="3" width="16" height="18" rx="4"/><path d="m10.5 9 4 3-4 3z"/>',
    sparkle: '<path d="M12 3c.6 4.2 2.8 6.4 7 7-4.2.6-6.4 2.8-7 7-.6-4.2-2.8-6.4-7-7 4.2-.6 6.4-2.8 7-7z"/><path d="M19 15.5c.2 1.4.9 2.1 2.3 2.3-1.4.2-2.1.9-2.3 2.3-.2-1.4-.9-2.1-2.3-2.3 1.4-.2 2.1-.9 2.3-2.3z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    star: '<path d="m12 3 2.8 5.8 6.2.9-4.5 4.4 1.1 6.3L12 17.5 6.4 20.4l1.1-6.3L3 9.7l6.2-.9z"/>',
    heart: '<path d="M12 20s-7.5-4.6-9-9.6C2 6.8 4.7 4 7.8 4c1.8 0 3.2.9 4.2 2.3C13 4.9 14.4 4 16.2 4 19.3 4 22 6.8 21 10.4 19.5 15.4 12 20 12 20z"/>',
    bookmark: '<path d="M6 3h12v18l-6-4-6 4z"/>',
    share: '<circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="m8.3 10.8 7.4-4.4M8.3 13.2l7.4 4.4"/>',
    vol: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
    mute: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="m17 9.5 5 5M22 9.5l-5 5"/>',
    back: '<path d="m15 5-7 7 7 7"/>',
    right: '<path d="m9 5 7 7-7 7"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    phone: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
    filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    edit: '<path d="M4 20h4L19.5 8.5a2.8 2.8 0 0 0-4-4L4 16z"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13"/>',
    upload: '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
    store: '<path d="M4 9h16l-1.5-5h-13z"/><path d="M5 9v11h14V9"/><path d="M10 20v-5h4v5"/>',
    scissors: '<circle cx="6" cy="6" r="2.8"/><circle cx="6" cy="18" r="2.8"/><path d="M8.2 7.8 20 18M8.2 16.2 20 6"/>',
    color: '<path d="M12 3c3.5 4.5 6 7.7 6 11a6 6 0 0 1-12 0c0-3.3 2.5-6.5 6-11z"/><path d="M9 14.5a3 3 0 0 0 3 3"/>',
    drop: '<path d="M12 3c3.5 4.5 6 7.7 6 11a6 6 0 0 1-12 0c0-3.3 2.5-6.5 6-11z"/>',
    nail: '<path d="M9 21v-9a3 3 0 0 1 6 0v9"/><path d="M9 12c0-5 1.5-9 3-9s3 4 3 9"/>',
    hand: '<path d="M8 13V6a1.5 1.5 0 0 1 3 0v6M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v8a7 7 0 0 1-7 7 6 6 0 0 1-5-3l-2.5-4a1.5 1.5 0 0 1 2.6-1.5L8 15"/>',
    crown: '<path d="m3 8 4.5 4L12 5l4.5 7L21 8l-2 11H5z"/>',
    lipstick: '<path d="M9 21v-7h6v7z"/><path d="M10 14V8l4-4v10"/>',
    leaf: '<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19 13 11"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/>',
    eye: '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    shield: '<path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6z"/><path d="m9 12 2 2 4-4"/>',
    swap: '<path d="M4 8h13l-3-3M20 16H7l3 3"/>',
    image: '<rect x="3.5" y="4.5" width="17" height="15" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="m4 18 5-5 4 4 3-3 4 4"/>',
    video: '<rect x="3" y="6" width="13" height="12" rx="3"/><path d="m16 10.5 5-3v9l-5-3z"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8" r="1.4"/>',
    gift: '<rect x="4" y="9" width="16" height="11" rx="2"/><path d="M3 9h18M12 9v11M12 9c-2-4-6-4-6-1.5S10 9 12 9zm0 0c2-4 6-4 6-1.5S14 9 12 9z"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
    pause: '<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>',
    printer: '<path d="M7 8V3h10v5"/><rect x="3.5" y="8" width="17" height="9" rx="2"/><path d="M7 14h10v7H7z"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
    send: '<path d="m3 11 18-8-8 18-2-8z"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
    refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/>',
  };
  window.icon = (name, cls = "") => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[name] || P.sparkle}</svg>`;

  // ---------- SVG covers (salon "photos") ----------
  const enc = (svg) => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  function hash(s) { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; }
  function sparklePath(cx, cy, r) {
    const k = r * 0.12;
    return `M${cx},${cy - r} Q${cx + k},${cy - k} ${cx + r},${cy} Q${cx + k},${cy + k} ${cx},${cy + r} Q${cx - k},${cy + k} ${cx - r},${cy} Q${cx - k},${cy - k} ${cx},${cy - r}Z`;
  }
  window.art = {};
  art.cover = function (salon, w = 800, h = 450) {
    const [a, b] = salon.palette; const s = hash(salon.id);
    const ic = P[salon.icon] || P.sparkle;
    let dots = "";
    for (let i = 0; i < 7; i++) {
      const x = (s * (i + 3) * 37) % w, y = (s * (i + 7) * 53) % h, r = 6 + ((s >> i) % 14);
      dots += `<path d="${sparklePath(x, y, r)}" fill="#fff" opacity="${0.25 + (i % 3) * 0.15}"/>`;
    }
    return enc(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">
      <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
      <radialGradient id="l" cx=".75" cy=".25" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
      <rect width="${w}" height="${h}" fill="url(#g)"/><rect width="${w}" height="${h}" fill="url(#l)"/>
      <circle cx="${w * 0.15}" cy="${h * 0.95}" r="${h * 0.45}" fill="#fff" opacity=".12"/>
      <circle cx="${w * 0.92}" cy="${h * 0.1}" r="${h * 0.3}" fill="#fff" opacity=".12"/>
      ${dots}
      <g transform="translate(${w / 2 - 70} ${h / 2 - 70}) scale(5.8)" fill="none" stroke="#fff" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" opacity=".9">${ic}</g>
    </svg>`);
  };
  art.avatar = function (salon) {
    const [a, b] = salon.palette;
    const initials = salon.name.split(/\s+/).filter(w => /^[A-Z]/.test(w)).slice(0, 2).map(w => w[0]).join("");
    return enc(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>
      <rect width="100" height="100" fill="url(#g)"/><text x="50" y="62" text-anchor="middle" font-family="Georgia,serif" font-size="38" font-weight="700" fill="#fff">${initials}</text></svg>`);
  };

  // ---------- Canvas scenes (sample clips for Reels) ----------
  const TAU = Math.PI * 2;
  const lerp = (a, b, t) => a + (b - a) * t;
  function mix(c1, c2, t) {
    const p = (c) => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
    const A = p(c1), B = p(c2);
    return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], t))).join(",")})`;
  }
  function sparkle(ctx, x, y, r, color, alpha) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = color; ctx.beginPath();
    const k = r * 0.14;
    ctx.moveTo(x, y - r); ctx.quadraticCurveTo(x + k, y - k, x + r, y); ctx.quadraticCurveTo(x + k, y + k, x, y + r);
    ctx.quadraticCurveTo(x - k, y + k, x - r, y); ctx.quadraticCurveTo(x - k, y - k, x, y - r); ctx.fill(); ctx.restore();
  }
  function bg(ctx, w, h, t, c1, c2) {
    const g = ctx.createLinearGradient(0, 0, w * (0.6 + 0.4 * Math.sin(t * 0.3)), h);
    g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 14; i++) {
      const x = ((i * 97 + t * 18 * (1 + i % 3)) % (w + 40)) - 20, y = h - ((i * 151 + t * 30) % (h + 40));
      sparkle(ctx, x, y, 4 + (i % 4) * 3, "#ffffff", 0.25 + 0.25 * Math.sin(t * 2 + i));
    }
  }
  function label(ctx, w, h, text, t, at) {
    const a = Math.max(0, Math.min(1, (t - at) * 2)) * Math.max(0, Math.min(1, (at + 3 - t) * 2));
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a; ctx.font = `800 ${Math.round(w * 0.075)}px Nunito, sans-serif`;
    ctx.textAlign = "center"; ctx.fillStyle = "#fff"; ctx.shadowColor = "rgba(80,30,80,.35)"; ctx.shadowBlur = 12;
    ctx.fillText(text, w / 2, h * 0.2); ctx.restore();
  }
  const scenes = {
    hair(ctx, w, h, t, o) {
      const p = (t % 12) / 12, k = Math.min(1, Math.max(0, (p - 0.35) / 0.3));
      bg(ctx, w, h, t, "#FBE3EC", "#E7DDF8");
      const from = o.from || "#4A2C22", to = o.to || "#C98A5A";
      ctx.save(); ctx.lineCap = "round";
      for (let i = 0; i < 26; i++) {
        const x0 = w * 0.18 + i * (w * 0.64 / 25);
        ctx.strokeStyle = mix(from, to, Math.min(1, k * (1 + (i % 5) * 0.08))); ctx.lineWidth = w * 0.03; ctx.globalAlpha = 0.85;
        ctx.beginPath(); ctx.moveTo(x0, h * 0.22);
        for (let y = h * 0.22; y < h * 0.86; y += 8) ctx.lineTo(x0 + Math.sin(y * 0.012 + t * 1.6 + i * 0.4) * w * 0.035, y);
        ctx.stroke();
      }
      ctx.restore();
      label(ctx, w, h, "Before", t % 12, 0.3); label(ctx, w, h, "After", t % 12, 7.2);
      if (k > 0.9) for (let i = 0; i < 6; i++) sparkle(ctx, w * (0.2 + i * 0.13), h * (0.35 + 0.1 * Math.sin(t * 2 + i)), 10 + 6 * Math.sin(t * 3 + i), "#fff", 0.9);
    },
    nails(ctx, w, h, t, o) {
      bg(ctx, w, h, t, "#FDE7EF", "#EDE3FB");
      const cols = o.cols || ["#F3A6C0", "#C9B3F0", "#FFD8B8", "#E9799F", "#B79CE6"];
      const p = (t % 12) / 12;
      for (let i = 0; i < 5; i++) {
        const x = w * (0.16 + i * 0.17), y = h * (0.42 + Math.abs(i - 2) * 0.05), nw = w * 0.11, nh = h * 0.2;
        ctx.fillStyle = "#F6D9CC"; roundRect(ctx, x - nw * 0.65, y, nw * 1.3, h * 0.38, nw * 0.6); ctx.fill();
        ctx.fillStyle = "#fff"; roundRect(ctx, x - nw / 2, y + 6, nw, nh, nw / 2); ctx.fill();
        const fill = Math.max(0, Math.min(1, p * 6 - i * 0.7));
        ctx.save(); roundRect(ctx, x - nw / 2, y + 6, nw, nh, nw / 2); ctx.clip();
        ctx.fillStyle = cols[i]; ctx.fillRect(x - nw / 2, y + 6 + nh * (1 - fill), nw, nh * fill);
        if (fill >= 1) sparkle(ctx, x, y + 6 + nh * 0.45, nw * 0.25, "#fff", 0.6 + 0.4 * Math.sin(t * 3 + i));
        ctx.restore();
      }
      label(ctx, w, h, "Pastel set", t % 12, 6.5);
    },
    skin(ctx, w, h, t) {
      bg(ctx, w, h, t, "#FFEFE4", "#FBE3EC");
      const cx = w / 2, cy = h * 0.47, r = w * 0.3;
      const glow = ctx.createRadialGradient(cx, cy, r * 0.2, cx, cy, r * (1.5 + 0.1 * Math.sin(t * 2)));
      glow.addColorStop(0, "rgba(255,255,255,.95)"); glow.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(cx, cy, r * 1.6, 0, TAU); ctx.fill();
      ctx.fillStyle = "#F8D7C6"; ctx.beginPath(); ctx.ellipse(cx, cy, r * 0.78, r, 0, 0, TAU); ctx.fill();
      for (let i = 0; i < 18; i++) {
        const a = i / 18 * TAU + t * 0.4, rr = r * (1.15 + 0.15 * Math.sin(t + i));
        ctx.fillStyle = "rgba(255,255,255,.75)"; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, 3 + (i % 3) * 2, 0, TAU); ctx.fill();
      }
      sparkle(ctx, cx + r * 0.55, cy - r * 0.75, 16 + 6 * Math.sin(t * 3), "#fff", 0.95);
      label(ctx, w, h, "Fresh & glowing", t % 12, 6);
    },
    makeup(ctx, w, h, t) {
      bg(ctx, w, h, t, "#F9E1EA", "#E6DAF7");
      const cx = w / 2, cy = h * 0.46, ew = w * 0.32, p = (t % 12) / 12;
      ctx.lineCap = "round";
      const shadow = ctx.createLinearGradient(cx - ew, 0, cx + ew, 0);
      shadow.addColorStop(0, "#E9799F"); shadow.addColorStop(1, "#9F86D9");
      ctx.save(); ctx.globalAlpha = Math.min(1, p * 2.2);
      ctx.fillStyle = shadow; ctx.beginPath(); ctx.moveTo(cx - ew, cy); ctx.quadraticCurveTo(cx, cy - ew * 1.05, cx + ew, cy - ew * 0.1); ctx.quadraticCurveTo(cx, cy - ew * 0.45, cx - ew, cy); ctx.fill(); ctx.restore();
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.moveTo(cx - ew, cy); ctx.quadraticCurveTo(cx, cy - ew * 0.5, cx + ew, cy); ctx.quadraticCurveTo(cx, cy + ew * 0.5, cx - ew, cy); ctx.fill();
      ctx.fillStyle = "#5B3A2E"; ctx.beginPath(); ctx.arc(cx, cy, ew * 0.24, 0, TAU); ctx.fill();
      ctx.fillStyle = "#1E1418"; ctx.beginPath(); ctx.arc(cx, cy, ew * 0.11, 0, TAU); ctx.fill();
      ctx.strokeStyle = "#2B1E24"; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(cx - ew, cy); ctx.quadraticCurveTo(cx, cy - ew * 0.5, cx + ew * (0.95 + 0.25 * Math.min(1, p * 3)), cy - ew * 0.2 * Math.min(1, p * 3)); ctx.stroke();
      ctx.fillStyle = "#D96A8E"; ctx.globalAlpha = Math.max(0, Math.min(1, p * 3 - 1));
      ctx.beginPath(); ctx.ellipse(cx, h * 0.72, w * 0.16, w * 0.05, 0, 0, TAU); ctx.fill(); ctx.globalAlpha = 1;
      for (let i = 0; i < 5; i++) sparkle(ctx, cx + ew * (1.1 + 0.1 * i), cy - ew * (0.6 - 0.2 * i), 6 + 4 * Math.sin(t * 3 + i), "#fff", 0.85);
      label(ctx, w, h, "Glam look", t % 12, 6.5);
    },
    lashes(ctx, w, h, t) {
      bg(ctx, w, h, t, "#FBE6EF", "#EADFFA");
      const cx = w / 2, cy = h * 0.5, ew = w * 0.34, p = (t % 12) / 12, lift = Math.min(1, Math.max(0, (p - 0.4) / 0.25));
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.moveTo(cx - ew, cy); ctx.quadraticCurveTo(cx, cy - ew * 0.5, cx + ew, cy); ctx.quadraticCurveTo(cx, cy + ew * 0.45, cx - ew, cy); ctx.fill();
      ctx.fillStyle = "#6B4A3A"; ctx.beginPath(); ctx.arc(cx, cy, ew * 0.23, 0, TAU); ctx.fill();
      ctx.strokeStyle = "#2B1E24"; ctx.lineCap = "round";
      for (let i = 0; i <= 16; i++) {
        const u = i / 16, x = cx - ew + u * ew * 2, y = cy - Math.sin(u * Math.PI) * ew * 0.25, len = ew * (0.22 + 0.18 * Math.sin(u * Math.PI));
        const ang = -Math.PI / 2 + (u - 0.5) * 0.9 - lerp(-0.6, 0.15, lift) * (u < 0.5 ? -1 : 1) * 0.3;
        ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y);
        ctx.quadraticCurveTo(x + Math.cos(ang) * len * 0.5, y + Math.sin(ang) * len * lerp(0.2, 0.6, lift), x + Math.cos(ang) * len, y + Math.sin(ang) * len * lerp(0.3, 1, lift)); ctx.stroke();
      }
      label(ctx, w, h, "Before", t % 12, 0.3); label(ctx, w, h, "After", t % 12, 6.5);
    },
  };
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  art.sceneNames = { hair: "Hair", nails: "Nails", skin: "Skincare", makeup: "Makeup", lashes: "Lashes" };
  art.drawScene = function (ctx, name, w, h, t, opts = {}) { (scenes[name] || scenes.skin)(ctx, w, h, t, opts); };
  const snapCache = {};
  art.snapshot = function (name, t = 9, w = 270, h = 480, opts = {}) {
    const key = name + t + w + h + JSON.stringify(opts);
    if (snapCache[key]) return snapCache[key];
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    art.drawScene(c.getContext("2d"), name, w, h, t, opts);
    return (snapCache[key] = c.toDataURL("image/jpeg", 0.85));
  };
  // Portfolio "photos" per service category (square crops of a scene).
  const catScene = { "hair-coloring": "hair", haircut: "hair", keratin: "hair", "nail-art": "nails", "mani-pedi": "nails",
    "bridal-makeup": "makeup", "party-makeup": "makeup", "brows-lashes": "lashes" };
  art.sceneForCat = (cat) => catScene[cat] || "skin";
  art.portfolio = function (cat, i) {
    const opts = cat === "hair-coloring" ? { to: ["#C98A5A", "#B2475E", "#D9A86C"][i % 3] } : {};
    return art.snapshot(art.sceneForCat(cat), 8 + i * 1.3, 300, 300, opts);
  };
})();
