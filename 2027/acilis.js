/* Açılış: siyah ekran, filiz, çam ağacı, 2027, havai fişekler, zarf, mektup */
(() => {
const $ = s => document.querySelector(s);
const gok = $("#gok"), agac = $("#agac"), G = gok.getContext("2d"), A = agac.getContext("2d");
const sakin = matchMedia("(prefers-reduced-motion:reduce)").matches;
let W, H, D, tohum = 7;
const rnd = () => (tohum = (tohum * 16807) % 2147483647) / 2147483647;
const sinir = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const yumusak = t => (t = sinir(t), t * t * (3 - 2 * t));
const esnek = t => (t = sinir(t), t === 0 ? 0 : 1 + Math.pow(2, -9 * t) * Math.sin((t * 9 - .75) * 2.1) * (t < 1 ? 1 : 0));

// Zaman çizelgesi (saniye)
const Z = { filiz: .7, buyume: 2.2, buyumeSon: 6.1, sus: 5.7, yildiz: 7.5, yazi: 7.9, fisek: 9.3, zarf: 15.8 };

let kok, dallar, suslar, isiklar, noktalar, paketler, onbellek = null;
const ISI = {};
function isikSprite(renk) {
  if (ISI[renk]) return ISI[renk];
  const c = document.createElement("canvas"); c.width = c.height = 64;
  const x = c.getContext("2d"), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "#fff"); g.addColorStop(.14, renk); g.addColorStop(.4, renk + "55"); g.addColorStop(1, renk + "00");
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  return ISI[renk] = c;
}

function kur() {
  D = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
  for (const c of [gok, agac]) { c.width = W * D; c.height = H * D; }
  G.setTransform(D, 0, 0, D, 0, 0); A.setTransform(D, 0, 0, D, 0, 0);
  tohum = 7; onbellek = null;
  const boy = Math.min(H * .6, W * 1.12);
  kok = { x: W / 2, y: H * .925, boy, en: boy * .66 };
  dallar = [];
  const kat = 40;
  for (let i = 0; i < kat; i++) {
    const f = .19 + .78 * i / (kat - 1), n = Math.round(17 - 9 * f);
    for (let j = 0; j < n; j++) {
      const a = (j + rnd() * .8) / n * Math.PI * 2, uz = kok.en / 2 * Math.pow(1 - f, .82) * (.8 + rnd() * .3) + boy * .012;
      const igne = [];
      for (let k = 0; k < 13; k++) igne.push([.12 + .88 * k / 12, .6 + rnd() * .75, (rnd() - .5) * .5]);
      dallar.push({ f, a, uz, der: Math.sin(a), igne, ton: rnd(), kar: rnd() < .22 });
    }
  }
  const on = d => d.der > -.15 ? 1 : 0; dallar.sort((p, q) => on(p) - on(q) || p.f - q.f);
  suslar = []; const renk = ["#b3243a", "#e0a63f", "#f2e4c8", "#2f6a86", "#c94c62"];
  for (let i = 0; i < 38; i++) {
    const f = .2 + .68 * i / 37, yon = (i * .618) % 1 * 2 - 1, gen = kok.en / 2 * Math.pow(1 - f, .82);
    suslar.push({ x: yon * gen * .86, y: -f * boy + gen * .3 + Math.abs(yon) * gen * .1, r: boy * (.0125 + rnd() * .0085), c: renk[i % 5], g: rnd() * 1.4, cizgi: rnd() < .35 });
  }
  isiklar = []; const tur = 7.5;
  for (let i = 0; i < 190; i++) {
    const p = i / 189, th = p * tur * Math.PI * 2, f = .9 - .7 * p, gen = kok.en / 2 * Math.pow(1 - f, .82) * .95;
    if (Math.sin(th) < -.15) continue;
    isiklar.push({ x: Math.cos(th) * gen, y: -f * boy + gen * .3 + Math.sin(th) * gen * .13, c: ["#ffd27a", "#ffb35c", "#ff7d6e", "#ffe9b8"][i % 4], g: p, z: rnd() * 6 });
  }
  paketler = [[-.36, .13, .1, "#a02136", "#f6d38f"], [-.22, .1, .13, "#27566a", "#f7ecd6"], [.2, .15, .09, "#2a7253", "#ffc76b"], [.35, .1, .12, "#c98a3a", "#a02136"]].map(p => ({ x: p[0] * boy, w: p[1] * boy, h: p[2] * boy, c: p[3], k: p[4] }));
  // 2027: ampul ampul yanan rakamlar
  const tepe = kok.y - boy * 1.06, yer = tepe - boy * .06, px = Math.min(W * .4, yer * .95, 330);
  const c = document.createElement("canvas"); c.width = W; c.height = Math.max(80, Math.ceil(yer));
  const x = c.getContext("2d", { willReadFrequently: true });
  x.font = `700 ${px}px Baloo, sans-serif`; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#fff";
  x.fillText("2027", W / 2, yer * .56);
  const v = x.getImageData(0, 0, c.width, c.height).data, ad = Math.max(4.6, px / 27); noktalar = [];
  for (let yy = ad / 2; yy < c.height; yy += ad) for (let xx = ad / 2; xx < W; xx += ad)
    if (v[((yy | 0) * c.width + (xx | 0)) * 4 + 3] > 120) noktalar.push({ x: xx, y: yy, r: ad, g: xx / W * .8 + rnd() * .35, z: rnd() * 6 });
}

const dalUcu = (d, b, t) => ({ x: Math.cos(d.a) * d.uz * b * t, y: d.uz * b * (.34 * t * t + .1 * t) + d.der * d.uz * b * .13 * t });
function dalCiz(x, d, g) {
  const b = yumusak((g - d.f * .62) / .38); if (b <= 0) return;
  const oy = -d.f * kok.boy * yumusak(g), ig = kok.boy * .03 * (.4 + .6 * b), on = d.der * .5 + .5;
  const yon = Math.cos(d.a) >= 0 ? 1 : -1, yat = .35 + Math.abs(Math.cos(d.a)), pr = d.der > -.15 ? 1 : .55;
  x.lineCap = "round"; x.lineWidth = Math.max(1.1, kok.boy * .0046);
  for (let kisim = 0; kisim < 3; kisim++) {
    x.beginPath();
    for (let n = kisim * 4; n < (kisim === 2 ? 13 : kisim * 4 + 5); n++) {
      const [t, u, s] = d.igne[n], p = dalUcu(d, b, t);
      for (const k of [-1, 1]) { const a = .62 + k * .5 + s, l = ig * u * (1.2 - t * .45); x.moveTo(p.x, oy + p.y); x.lineTo(p.x + Math.cos(a) * l * yon * yat, oy + p.y + Math.sin(a) * l); }
    }
    x.strokeStyle = `hsl(${156 - kisim * 9} ${48 - kisim * 5}% ${(8 + kisim * 6.5 + on * 5 + d.ton * 6) * pr}%)`; x.stroke();
  }
  if (d.kar && on > .45 && b > .9) { const p = dalUcu(d, b, .86); x.fillStyle = "rgba(226,238,240,.5)"; x.beginPath(); x.ellipse(p.x, oy + p.y - 1, ig * .5, ig * .15, .3 * Math.sign(Math.cos(d.a)), 0, 7); x.fill(); }
}
function govde(x, g) {
  const b = kok.boy * yumusak(g), k = kok.boy * .026 * yumusak(g) + 1.4;
  const r = x.createLinearGradient(-k, 0, k, 0); r.addColorStop(0, "#3a2417"); r.addColorStop(.5, "#6d4529"); r.addColorStop(1, "#2a190f");
  x.fillStyle = r; x.beginPath(); x.moveTo(-k, 0); x.lineTo(-.8, -b * .97); x.lineTo(.8, -b * .97); x.lineTo(k, 0); x.fill();
  // iğnelerin arkasındaki koyu dolgu
  x.fillStyle = "#081a12"; x.beginPath(); const ust = Math.min(.985, g / .62 * .86); x.moveTo(0, -b * ust); const e = kok.en / 2 * yumusak((g - .06) / .9) * .8;
  for (let i = 0; i <= 12; i++) { const f = ust - i / 12 * (ust - .17), w = e * Math.pow(1 - f, .82); x.lineTo(w * (i % 2 ? 1 : .84), -b * f + w * .3); }
  for (let i = 12; i >= 0; i--) { const f = ust - i / 12 * (ust - .17), w = e * Math.pow(1 - f, .82); x.lineTo(-w * (i % 2 ? 1 : .84), -b * f + w * .3); } x.fill();
}
function filiz(x, t, g) {
  const b = yumusak(t / 1.4), s = 1 - yumusak((g - .1) / .2); if (s <= 0) return;
  const u = kok.boy * .13 * b, e = Math.sin(t * 2) * 3 * b;
  x.globalAlpha = s; x.strokeStyle = "#7cc36a"; x.lineWidth = 3.2; x.lineCap = "round";
  x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(-e, -u * .6, e, -u); x.stroke();
  const y = yumusak((t - .5) / .9), l = kok.boy * .06 * y;
  for (const k of [-1, 1]) { x.save(); x.translate(e, -u); x.rotate(k * (1.05 - .25 * y)); x.fillStyle = k < 0 ? "#8fd47a" : "#6fb85f"; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(-l * .5, -l * .6, 0, -l * 1.3); x.quadraticCurveTo(l * .5, -l * .6, 0, 0); x.fill(); x.restore(); }
  x.globalAlpha = 1;
}
function yildizYol(x, r) {
  x.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .56 : r; x[i ? "lineTo" : "moveTo"](Math.cos(a) * q, Math.sin(a) * q); }
  x.closePath();
}
function agacCiz(t, an) {
  A.clearRect(0, 0, W, H); A.save(); A.translate(kok.x, kok.y);
  const g = sinir((t - Z.buyume) / (Z.buyumeSon - Z.buyume));
  // zemin
  const zi = yumusak(t / 2.4), yer = A.createRadialGradient(0, 0, 0, 0, 0, kok.boy * .75);
  yer.addColorStop(0, `rgba(214,226,232,${.34 * zi})`); yer.addColorStop(1, "rgba(120,150,170,0)");
  A.save(); A.scale(1, .13); A.fillStyle = yer; A.beginPath(); A.arc(0, 0, kok.boy * .75, 0, 7); A.fill(); A.restore();
  if (t < Z.filiz + .4) { const s = kok.boy * .16 * yumusak(t / 1.1); A.globalAlpha = .9; A.drawImage(isikSprite("#ffd27a"), -s / 2, -s / 2, s, s); A.globalAlpha = 1; }
  if (t > Z.filiz) filiz(A, t - Z.filiz, g);
  if (g > 0 && g < 1) { govde(A, g); dallar.forEach((d, i) => { if (d.der > -.15 || i % 3 === 0) dalCiz(A, d, g); }); }
  else if (g >= 1) {
    if (!onbellek) {
      onbellek = document.createElement("canvas"); onbellek.width = agac.width; onbellek.height = agac.height;
      const x = onbellek.getContext("2d"); x.setTransform(D, 0, 0, D, kok.x * D, kok.y * D); govde(x, 1); for (const d of dallar) dalCiz(x, d, 1);
    }
    A.save(); A.setTransform(1, 0, 0, 1, 0, 0); A.drawImage(onbellek, 0, 0); A.restore();
  }
  const st = t - Z.sus;
  if (st > 0) {
    for (const p of paketler) {
      const b = esnek((st - .6) / .9); if (st < .6) continue;
      A.save(); A.translate(p.x, kok.boy * .025); A.scale(b, b); A.fillStyle = p.c; A.fillRect(-p.w / 2, -p.h, p.w, p.h);
      A.fillStyle = "rgba(0,0,0,.2)"; A.fillRect(p.w * .22, -p.h, p.w * .28, p.h); A.fillStyle = p.k; A.fillRect(-p.w * .07, -p.h, p.w * .14, p.h);
      A.strokeStyle = p.k; A.lineWidth = 3; A.beginPath(); A.ellipse(-p.w * .13, -p.h - 5, p.w * .13, 6, .4, 0, 7); A.ellipse(p.w * .13, -p.h - 5, p.w * .13, 6, -.4, 0, 7); A.stroke(); A.restore();
    }
    for (const s of suslar) {
      const b = esnek((st - s.g) / .8); if (st < s.g) continue; const r = s.r * b;
      A.fillStyle = "#d9b25e"; A.fillRect(s.x - r * .22, s.y - r * 1.28, r * .44, r * .4);
      const q = A.createRadialGradient(s.x - r * .35, s.y - r * .4, r * .08, s.x, s.y, r); q.addColorStop(0, "#fff"); q.addColorStop(.25, s.c); q.addColorStop(1, "#1a0c10");
      A.fillStyle = q; A.beginPath(); A.arc(s.x, s.y, r, 0, 7); A.fill();
      if (s.cizgi) { A.strokeStyle = "rgba(255,255,255,.55)"; A.lineWidth = r * .16; A.beginPath(); A.ellipse(s.x, s.y, r * .93, r * .28, 0, .1, 3.04); A.stroke(); }
    }
    A.globalCompositeOperation = "lighter";
    for (const s of isiklar) {
      const y = sinir((st - 1.1 - s.g * 1.3) / .3); if (!y) continue; const p = .62 + .38 * Math.sin(an * 2.3 + s.z), r = kok.boy * .042 * p * y;
      A.globalAlpha = y * (.55 + .45 * p); A.drawImage(isikSprite(s.c), s.x - r / 2, s.y - r / 2, r, r);
    }
    A.globalAlpha = 1; A.globalCompositeOperation = "source-over";
  }
  const y = esnek((t - Z.yildiz) / .9);
  if (t > Z.yildiz) {
    const r = kok.boy * .052 * y, h = r * (6.4 + Math.sin(an * 2) * .5); A.translate(0, -kok.boy * 1.0);
    A.globalCompositeOperation = "lighter"; A.drawImage(isikSprite("#ffb84d"), -h / 2, -h / 2, h, h); A.globalCompositeOperation = "source-over";
    A.lineJoin = "round"; A.lineWidth = r * .4; A.strokeStyle = A.fillStyle = "#ffd983"; yildizYol(A, r); A.fill(); A.stroke();
  }
  A.restore();
  if (t > Z.yazi) {
    A.globalCompositeOperation = "lighter"; const sp = isikSprite("#ffb84d");
    for (const n of noktalar) {
      const b = sinir((t - Z.yazi - n.g) / .22); if (!b) continue;
      const p = .8 + .2 * Math.sin(an * 3 + n.z), r = n.r * 2.5 * p; A.globalAlpha = b * p; A.drawImage(sp, n.x - r / 2, n.y - r / 2, r, r);
    }
    A.globalAlpha = 1; A.globalCompositeOperation = "source-over";
  }
}

// havai fişekler
let roket = [], kivilcim = [], sonraki = 0;
const FR = [["#ffcf70", "#fff1c9"], ["#ff6b7d", "#ffc2c2"], ["#7fd6c2", "#d9fff2"], ["#8fb8ff", "#e1ecff"], ["#ff9d5c", "#ffe0b8"]];
function patla(x, y) {
  const r = FR[Math.random() * FR.length | 0], kalp = Math.random() < .3, n = kalp ? 80 : 90, guc = Math.min(W, H) * (.0052 + Math.random() * .002);
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2; let vx, vy;
    if (kalp) { const s = guc / 13; vx = 16 * Math.sin(a) ** 3 * s; vy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * s; }
    else { const v = guc * (.35 + .65 * Math.sqrt(Math.random())); vx = Math.cos(a) * v; vy = Math.sin(a) * v; }
    kivilcim.push({ x, y, px: x, py: y, vx, vy, o: 1, s: .009 + Math.random() * .008, c: r[Math.random() * 2 | 0] });
  }
}
function fisek(t, dt) {
  G.globalCompositeOperation = "destination-out"; G.fillStyle = `rgba(0,0,0,${1 - Math.pow(.86, dt)})`; G.fillRect(0, 0, W, H); G.globalCompositeOperation = "lighter";
  const okuma = document.body.classList.contains("okuma");
  if (t > Z.fisek && t > sonraki && !sakin) { const yan = Math.random() < .5 ? .06 + Math.random() * .3 : .64 + Math.random() * .3; Ses.roket(yan * 2 - 1, okuma ? .3 : 1); roket.push({ x: W * yan, y: H, h: H * (.1 + Math.random() * .38), v: H * .0135 }); sonraki = t + (okuma ? 2.6 : .3 + Math.random() * .55); }
  G.lineCap = "round";
  roket = roket.filter(r => { const o = r.y; r.y -= r.v * dt * sinir((r.y - r.h) / (H * .3), .25, 1); G.strokeStyle = "#ffe2a8"; G.lineWidth = 2; G.beginPath(); G.moveTo(r.x, o); G.lineTo(r.x, r.y); G.stroke(); if (r.y <= r.h) { patla(r.x, r.y); Ses.patla(r.x / W * 2 - 1, okuma ? .28 : 1); return false; } return true; });
  G.lineWidth = 2.1;
  kivilcim = kivilcim.filter(k => { k.px = k.x; k.py = k.y; k.x += k.vx * dt; k.y += k.vy * dt; const s = Math.pow(.977, dt); k.vx *= s; k.vy = k.vy * s + .022 * dt; k.o -= k.s * dt; if (k.o <= 0) return false; G.globalAlpha = k.o; G.strokeStyle = k.c; G.beginPath(); G.moveTo(k.px, k.py); G.lineTo(k.x, k.y); G.stroke(); return true; });
  G.globalAlpha = 1;
}

let t = 0, son = 0, zarfGeldi = false, dur = false;
function kare(an) {
  requestAnimationFrame(kare); if (dur) { son = an; return; }
  const gecen = an - son || 16, ms = Math.min(50, gecen); son = an; t += Math.min(250, gecen) / 1000;
  agacCiz(t, an / 1000); fisek(t, ms / 16.7);
  if (t > Z.zarf && !zarfGeldi) { zarfGeldi = true; $("#zarf").hidden = false; $("#gec").hidden = true; }
}
window.Sahne = { dur: v => { dur = v; }, git: v => { t = v; } };

// Zarf ve mektup. Mektup zarfın içinde üçe katlı durur, yazısı baştan üzerindedir.
const bekle = ms => new Promise(r => setTimeout(r, ms));
const oyna = (sure, f, e = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2) => new Promise(r => { if (sakin) { f(1); return r(); } let b; const k = z => { b = b || z; const x = Math.min(1, (z - b) / sure); f(e(x)); x < 1 ? requestAnimationFrame(k) : r(); }; requestAnimationFrame(k); });
async function zarfAc() {
  const z = $("#zarf"), kapak = z.querySelector(".z-kapak"), M = $("#mektup"), K = M.querySelector(".kagit");
  z.disabled = true; z.style.animation = "none"; z.querySelector(".z-ipucu").remove(); Ses.uyan();
  $("#yazi").textContent = ICERIK.mektup.trim(); M.classList.add("sakli"); M.hidden = false; M.scrollTop = 0;
  // ölçüler: açık kağıdın ekranda görünen boyu üçe katlanır
  const kr = K.getBoundingClientRect(), W0 = kr.width, H = Math.min(kr.height, innerHeight - kr.top), h = H / 3; K.style.setProperty("--k1", h + "px"); K.style.setProperty("--k2", 2 * h + "px");
  const zg = z.offsetWidth, zy = z.offsetHeight, o = Math.min(zg * .91 / W0, zy * .86 / h), kat = document.createElement("div"); kat.id = "katli"; kat.style.width = W0 + "px"; kat.style.height = h + "px";
  const par = [0, 1, 2].map(i => { const p = document.createElement("div"); p.className = "par p" + i; const k = K.cloneNode(true); k.querySelector("p").removeAttribute("id"); k.querySelector("p").style.cssText = "font:600 " + getComputedStyle($("#yazi")).fontSize + "/39px Mektup,cursive;white-space:pre-wrap;letter-spacing:.2px;overflow-wrap:break-word"; k.style.top = -i * h + "px"; k.style.height = kr.height + "px"; p.append(k); for (const c of ["arka", "isik"]) { const e = document.createElement("div"); e.className = c; p.append(e); } kat.append(p); return p; });
  const don = (i, a) => { const p = par[i], q = Math.abs(a); p.classList.toggle("ters", q > 90); p.style.transform = a ? `perspective(${Math.max(1500, h * 5)}px) rotateX(${a}deg)` : "none"; p.lastChild.style.opacity = q > 90 ? .04 + .3 * Math.sin(q * Math.PI / 180) : .34 * Math.sin(q * Math.PI / 180); };
  const koy = (x, y, s) => { kat.style.transform = `translate3d(calc(-50% + ${x}px),calc(-50% + ${y}px),0) scale(${s})`; };
  don(0, -180); don(2, 180); par[2].style.visibility = "hidden"; koy(0, zy * .04, o); z.append(kat);
  // mühür kopar, kapak kalkar
  await oyna(260, x => { const m = z.querySelector(".z-muhur"); m.style.transform = `scale(${1 + x * .15}) rotate(${x * 14}deg)`; m.style.opacity = 1 - x; }); z.querySelector(".z-muhur").remove(); Ses.kagit(.8, 1.2);
  await oyna(680, x => { const a = 180 * x; kapak.classList.toggle("ters", a > 90); kapak.style.transform = `perspective(900px) rotateX(${a}deg)`; kapak.style.filter = `brightness(${1 - .25 * Math.sin(a * Math.PI / 180)})`; });
  // mektup zarfın içinden yukarı kayar, ön yüz onu örtmeye devam eder
  await bekle(sakin ? 0 : 120); Ses.kagit(1, .8); const cik = -(zy / 2 + h * o / 2 + 14); await oyna(1050, x => { koy(0, zy * .04 + (cik - zy * .04) * x, o); z.style.transform = `translate3d(0,${x * zy * .32}px,0)`; });
  // zarftan ayrılıp öne gelir, zarf aşağı süzülür
  const zr = z.getBoundingClientRect(), y0 = zr.top + zy / 2 + cik - innerHeight / 2, y1 = kr.top + H / 2 - innerHeight / 2; kat.classList.add("serbest"); koy(0, y0, o); document.body.append(kat); document.body.classList.add("okuma"); par[2].style.visibility = "";
  await oyna(850, x => { koy(0, y0 + (y1 - y0) * x, o + (1 - o) * x); z.style.transform = `translate3d(0,${zy * .32 + x * innerHeight * .75}px,0) rotate(${x * -7}deg)`; z.style.opacity = 1 - Math.max(0, x * 1.6 - .6); });
  z.hidden = true; Ses.kagit(1, .95); await oyna(780, x => don(0, -180 * (1 - x))); Ses.kagit(.9, 1.05); await oyna(780, x => don(2, 180 * (1 - x)));
  M.classList.remove("sakli"); kat.remove(); try { localStorage.setItem("m2027-geldi", "1"); } catch (e) {}
}
$("#zarf").addEventListener("click", zarfAc);
$("#gec").addEventListener("click", () => { t = Z.zarf; });

addEventListener("resize", () => { if (innerWidth !== W || Math.abs(innerHeight - H) > 90) kur(); });
Promise.race([Promise.all([document.fonts.load("700 100px Baloo", "2027"), document.fonts.load("600 29px Mektup", "ğüşıİ a")]), new Promise(r => setTimeout(r, 2500))]).catch(() => {}).then(() => {
  kur(); let eski = false; try { eski = !!localStorage.getItem("m2027-geldi"); } catch (e) {}
  const basla = () => { if (sakin) t = Z.zarf - 1; $("#gec").hidden = !eski; requestAnimationFrame(z => { son = z; kare(z); }); };
  // Tarayıcı sese izin veriyorsa hemen başlar, vermiyorsa (iPad/iPhone) tohuma bir dokunuş bekler.
  Ses.kur(); setTimeout(() => { if (Ses.acik || !Ses.ctx) return basla(); const b = $("#tohum"); b.hidden = false; b.onclick = () => { b.hidden = true; Ses.uyan(); basla(); }; }, 350);
});
$("#sesDugme").onclick = e => { Ses.sustur(!Ses.kapali); e.currentTarget.textContent = Ses.kapali ? "Ses kapalı" : "Ses açık"; e.currentTarget.setAttribute("aria-label", Ses.kapali ? "Sesi aç" : "Sesi kapat"); Ses.uyan(); };
})();
