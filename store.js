/* GLOWLY prototype – single source of truth for all screens.
   Base data comes from data.js; changes (owner edits, favorites, bookings...)
   are kept here and saved to localStorage so they survive a page refresh.
   Uploaded videos are stored in IndexedDB on this device only. */
(function () {
  const KEY = "glowly.prototype.v1";
  const D = window.GLOWLY_DATA;
  const clone = (o) => JSON.parse(JSON.stringify(o));

  function fresh() {
    return {
      mode: "customer",                       // "customer" | "owner"
      area: D.demoUser.area,
      user: clone(D.demoUser),
      salons: clone(D.salons),
      reels: clone(D.reels),
      favSalons: ["pureglow"],
      savedServices: ["lum-1"],
      likedReels: [],
      savedReels: [],
      bookings: [],
      reports: [],
      lastFinder: null,
      skin: null,                             // latest simulated skin report (no photo stored)
      reportDraft: null,
      seq: 1,
    };
  }
  let S;
  try { S = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { S = null; }
  if (!S || !S.salons) S = fresh();
  // fill any keys added in later versions
  S = Object.assign(fresh(), S);

  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage unavailable: session only */ } }

  // ---------- media (uploaded videos / images) ----------
  const media = {}; // id -> object URL for this session
  let dbp = null;
  function db() {
    if (dbp) return dbp;
    dbp = new Promise((res, rej) => {
      try {
        const r = indexedDB.open("glowly-media", 1);
        r.onupgradeneeded = () => r.result.createObjectStore("files");
        r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
      } catch (e) { rej(e); }
    });
    return dbp;
  }
  async function putMedia(id, blob) {
    media[id] = URL.createObjectURL(blob);
    try { const d = await db(); await new Promise((res, rej) => { const tx = d.transaction("files", "readwrite"); tx.objectStore("files").put(blob, id); tx.oncomplete = res; tx.onerror = () => rej(tx.error); }); return true; }
    catch (e) { return false; }
  }
  async function loadMedia(id) {
    if (media[id]) return media[id];
    try {
      const d = await db();
      const blob = await new Promise((res, rej) => { const r = d.transaction("files").objectStore("files").get(id); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
      if (blob) return (media[id] = URL.createObjectURL(blob));
    } catch (e) { /* ignore */ }
    return null;
  }
  async function delMedia(id) {
    delete media[id];
    try { const d = await db(); d.transaction("files", "readwrite").objectStore("files").delete(id); } catch (e) { /* ignore */ }
  }

  // ---------- lookups ----------
  const cat = (id) => D.categories.find(c => c.id === id) || { id, name: id, icon: "sparkle" };
  const area = (id) => D.areas.find(a => a.id === id) || D.areas[0];
  const salon = (id) => S.salons.find(s => s.id === id);
  function service(serviceId) {
    for (const s of S.salons) { const v = s.services.find(x => x.id === serviceId); if (v) return { salon: s, service: v }; }
    return null;
  }
  function offerFor(s, serviceId) { return s.offers.find(o => o.serviceId === serviceId); }
  function finalPrice(s, v) { const o = offerFor(s, v.id); return o && o.discount > 0 ? Math.round(v.price * (1 - o.discount / 100)) : v.price; }
  function distance(s) { const a = area(S.area); return Math.round(Math.hypot(s.x - a.x, s.y - a.y) * 10) / 10; }
  function minPrice(s) { return Math.min(...s.services.map(v => finalPrice(s, v))); }
  function rating(s) { return s.rating; }
  const id = (p) => `${p}-${Date.now().toString(36)}-${(S.seq++).toString(36)}`;

  window.Store = { D, get S() { return S; }, save, reset() { S = fresh(); save(); try { indexedDB.deleteDatabase("glowly-media"); } catch (e) {} },
    cat, area, salon, service, offerFor, finalPrice, distance, minPrice, rating, id, putMedia, loadMedia, delMedia, media };
})();
