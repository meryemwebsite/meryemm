/* Yeni Yıl Oyunu, ayıcık, video oynatıcı ve menü */
(() => {
const $ = s => document.querySelector(s), I = window.ICERIK, KAYIT = "m2027-ayicik";
const kac = s => { const d = document.createElement("i"); d.textContent = s; return d.innerHTML; };
const ayi = { get ad() { return localStorage.getItem(KAYIT) || ""; }, set ad(v) { localStorage.setItem(KAYIT, v); } };

// küçük çan sesi
let ac; const tin = (...n) => { try { if (Ses.kapali) return; ac = Ses.ctx; ac.resume(); n.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .085; o.type = "sine"; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.11, t + .01); g.gain.exponentialRampToValueAtTime(.0005, t + .7); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .75); }); } catch (e) {} };

window.kalpSac = (x, y, n = 12) => {
  const r = ["#ff5f7e", "#ff9bb0", "#ffc76b", "#e23a57", "#ffd9df"];
  for (let i = 0; i < n; i++) {
    const s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("class", "kalp");
    s.innerHTML = '<path d="M12 21s-8.5-5.4-8.5-12A4.8 4.8 0 0 1 12 6a4.8 4.8 0 0 1 8.5 3c0 6.6-8.5 12-8.5 12z"/>';
    const a = -Math.PI / 2 + (Math.random() - .5) * 2.7, u = 90 + Math.random() * 190;
    s.style.cssText = `left:${x}px;top:${y}px;--r:${r[i % 5]};--x:${Math.cos(a) * u}px;--y:${Math.sin(a) * u}px;--d:${(Math.random() - .5) * 90}deg;--b:${.6 + Math.random() * 1.3};--s:${.9 + Math.random() * .8}s`;
    s.addEventListener("animationend", () => s.remove()); document.body.append(s);
  }
  tin(660 + Math.random() * 120, 880, 1108);
};

// Ağacın tepesinden inen yıldız: Pırıl
$("#maskot").innerHTML = `<svg viewBox="0 0 200 200" role="img" aria-label="Pırıl"><defs><radialGradient id="yg" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#fff0bd"/><stop offset=".55" stop-color="#ffc95c"/><stop offset="1" stop-color="#ee9a35"/></radialGradient></defs>
<g class="m-govde"><g stroke="#f0a23c" stroke-width="15" stroke-linecap="round" fill="none"><g class="m-sol"><path d="M66 124 Q34 136 4 112"/><circle cx="3" cy="111" r="4.500" fill="#ffd983" stroke="#ffd983"/></g><g class="m-sag"><path d="M134 124 Q166 136 196 112"/><circle cx="197" cy="111" r="4.500" fill="#ffd983" stroke="#ffd983"/></g><path d="M84 152 L80 180 M116 152 L120 180"/></g>
<path d="M100 26 L122 68 L166 78 L136 112 L141 158 L100 140 L59 158 L64 112 L34 78 L78 68 Z" fill="url(#yg)" stroke="url(#yg)" stroke-width="20" stroke-linejoin="round"/>
<g id="gozler" fill="#3a2435"><g class="goz"><ellipse cx="83" cy="95" rx="7.5" ry="10"/><circle cx="86" cy="91" r="2.8" fill="#fff"/></g><g class="goz"><ellipse cx="117" cy="95" rx="7.5" ry="10"/><circle cx="120" cy="91" r="2.8" fill="#fff"/></g></g>
<g fill="#ff8f7a" opacity=".6"><ellipse cx="69" cy="110" rx="8" ry="5"/><ellipse cx="131" cy="110" rx="8" ry="5"/></g>
<path class="agiz-n" d="M90 111 Q100 125 110 111 Z" fill="#7c2b3a" stroke="#3a2435" stroke-width="3" stroke-linejoin="round"/><path class="agiz-u" d="M91 119 Q100 110 109 119" fill="none" stroke="#3a2435" stroke-width="3.5" stroke-linecap="round"/>
<path d="M66 132 Q100 150 134 132 L136 142 Q100 162 64 142 Z" fill="#b3243a"/><path d="M116 147 l5 27 l13 -4 l-7 -27 z" fill="#8f1a2e"/></g></svg>`;
$("#oyun").addEventListener("pointermove", e => { const r = $("#maskot").getBoundingClientRect(), a = Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2); $("#gozler").setAttribute("transform", `translate(${Math.cos(a) * 3.5} ${Math.sin(a) * 3})`); });
let konus;
const de = (m, hal = "") => { $("#maskot").className = hal; clearInterval(konus); const b = $("#balon"); b.textContent = ""; const s = document.createElement("span"); b.append(s); let i = 0; konus = setInterval(() => { s.textContent = m.slice(0, i += 2); if (i >= m.length) clearInterval(konus); }, 28); };
const sec = a => a[Math.random() * a.length | 0];

let no, dogru, sonuc;
function basla() { no = 0; dogru = 0; sonuc = []; de(`Merhaba ${I.isim}! Ben Pırıl, ağacın tepesinden seni görünce dayanamadım, indim. Bakalım onu ne kadar tanıyorsun?`, "sevinc"); nokta(); $("#soruAlan").innerHTML = `<div class="alt"><button class="dugme">Hazırım</button></div>`; $("#soruAlan button").onclick = soru; }
const nokta = () => { $("#ilerleme").innerHTML = I.sorular.map((_, i) => `<span class="${sonuc[i] === 1 ? "d" : sonuc[i] === 0 ? "y" : i === no ? "s" : ""}"></span>`).join(""); };
function soru() {
  const s = I.sorular[no]; nokta();
  de(no === 0 ? "Takılırsan bana sor, küçük bir ipucu fısıldarım." : sec(["Bu güzel bir soru.", "Hmm, bunu bilirsin bence.", "Acele etme, düşün biraz.", "Bunu ben bile merak ediyordum.", "Kalbine sor, o bilir."]));
  const sira = s.siklar.map((m, i) => ({ m, i })).sort(() => Math.random() - .5);
  $("#soruAlan").innerHTML = `<h2 class="soru">${kac(s.soru)}</h2><div class="siklar">${sira.map(x => `<button class="sik" data-i="${x.i}">${kac(x.m)}</button>`).join("")}</div><div class="alt"><button class="dugme ikinci" id="ipucu">İpucu iste</button></div>`;
  $("#ipucu").onclick = e => { de(s.ipucu); tin(740); e.target.disabled = true; e.target.style.opacity = .5; };
  document.querySelectorAll(".sik").forEach(b => b.onclick = () => {
    const ok = +b.dataset.i === s.dogru; sonuc[no] = ok ? 1 : 0; dogru += ok ? 1 : 0;
    document.querySelectorAll(".sik").forEach(q => { q.disabled = true; if (+q.dataset.i === s.dogru) q.classList.add("dogru"); }); if (!ok) b.classList.add("yanlis");
    ok ? (tin(660, 830, 990), de(sec(["Evet! Biliyordum bileceğini.", "Doğru! Onu gerçekten tanıyorsun.", "İşte bu! Işığım arttı resmen."]), "sevinc")) : (tin(330, 277), de(sec(["Olsun, doğrusu yeşil olan. Artık biliyorsun.", "Ah, az kalsın! Doğrusu yeşil olan.", "Bunu ona sormalısın, hikâyesi vardır."]), "uzgun"));
    nokta(); const son = no === I.sorular.length - 1, d = $("#ipucu").parentNode; d.innerHTML = `<button class="dugme">${son ? "Skorumu göster" : "Sıradaki soru"}</button>`; d.firstChild.onclick = () => { no++; son ? bitis() : soru(); }; d.firstChild.scrollIntoView({ block: "nearest", behavior: "smooth" });
  });
}
function bitis() {
  const n = I.sorular.length, y = Math.round(dogru / n * 100), kazandi = dogru >= n / 2; nokta();
  de(kazandi ? (ayi.ad ? `Yine başardın! ${ayi.ad} seninle gurur duyuyor.` : "Başardın! Ağacın altında sana ait bir paket var. İçinde biri kıpırdıyor…") : "Bu sefer olmadı ama ben hep buradayım. Bir daha deneyelim mi?", kazandi ? "sevinc" : "uzgun");
  $("#soruAlan").innerHTML = `<div class="skor"><p>Beni tanıma skorun</p><strong>%0</strong><p>${n} sorudan ${dogru} doğru</p><div class="alt"></div></div>`;
  let k = 0; const el = $(".skor strong"), z = setInterval(() => { k = Math.min(y, k + 2); el.textContent = "%" + k; if (k >= y) { clearInterval(z); if (kazandi) { const r = el.getBoundingClientRect(); kalpSac(r.left + r.width / 2, r.top + 40, 22); } } }, 24);
  const d = $(".skor .alt"); if (kazandi) { d.innerHTML = `<button class="dugme">${ayi.ad ? "Ayıcığıma git" : "Paketi aç"}</button>`; d.firstChild.onclick = () => { $("#oyun").hidden = true; ayiAc(true); }; }
  const t = document.createElement("button"); t.className = "dugme ikinci"; t.textContent = "Tekrar oyna"; t.onclick = basla; d.append(t);
}

// ayıcık
const AYI = `<div class="ayi" role="button" tabindex="0" aria-label="Ayıcığı sev"><svg viewBox="0 0 300 310"><defs><radialGradient id="ak" cx=".42" cy=".3" r=".8"><stop offset="0" stop-color="#c98d5a"/><stop offset="1" stop-color="#8f5a34"/></radialGradient></defs><ellipse cx="150" cy="298" rx="104" ry="10" fill="#000" opacity=".28"/><g class="ayi-g">
<ellipse cx="60" cy="208" rx="27" ry="44" transform="rotate(32 60 208)" fill="#a0683f"/><ellipse cx="240" cy="208" rx="27" ry="44" transform="rotate(-32 240 208)" fill="#a0683f"/>
<ellipse cx="150" cy="222" rx="80" ry="74" fill="url(#ak)"/><ellipse cx="150" cy="234" rx="50" ry="49" fill="#efd3a8"/>
<ellipse cx="92" cy="278" rx="34" ry="24" fill="#a0683f"/><ellipse cx="208" cy="278" rx="34" ry="24" fill="#a0683f"/><ellipse cx="90" cy="280" rx="18" ry="13" fill="#efd3a8"/><ellipse cx="210" cy="280" rx="18" ry="13" fill="#efd3a8"/>
<circle cx="80" cy="50" r="31" fill="#a0683f"/><circle cx="220" cy="50" r="31" fill="#a0683f"/><circle cx="80" cy="52" r="17" fill="#e9b490"/><circle cx="220" cy="52" r="17" fill="#e9b490"/>
<ellipse cx="150" cy="104" rx="90" ry="78" fill="url(#ak)"/><ellipse cx="150" cy="130" rx="40" ry="31" fill="#f4dfbb"/>
<g class="acikg" fill="#2d1a14"><g class="goz"><ellipse cx="111" cy="98" rx="10" ry="12"/><circle cx="115" cy="93" r="4" fill="#fff"/></g><g class="goz"><ellipse cx="189" cy="98" rx="10" ry="12"/><circle cx="193" cy="93" r="4" fill="#fff"/></g></g>
<g class="mutlu" fill="none" stroke="#2d1a14" stroke-width="6" stroke-linecap="round"><path d="M99 101 Q111 87 123 101"/><path d="M177 101 Q189 87 201 101"/></g>
<ellipse cx="86" cy="124" rx="13" ry="8" fill="#ef7f74" opacity=".55"/><ellipse cx="214" cy="124" rx="13" ry="8" fill="#ef7f74" opacity=".55"/>
<path d="M138 116 Q150 109 162 116 Q160 128 150 130 Q140 128 138 116Z" fill="#2d1a14"/><path d="M150 130 V138 M150 138 Q139 149 130 140 M150 138 Q161 149 170 140" fill="none" stroke="#2d1a14" stroke-width="4.5" stroke-linecap="round"/>
<path d="M76 164 Q150 200 224 164 L228 184 Q150 224 72 184 Z" fill="#b3243a"/><path d="M178 194 l12 56 l27 -7 l-14 -58 z" fill="#951b30"/><g stroke="#f7ecd6" stroke-width="4" stroke-linecap="round"><path d="M100 181 l6 13 M124 190 l3 13 M150 193 v13 M187 232 l24 -6"/></g>
<path d="M138 247s-13-8-13-18a7.500 7.500 0 0 1 13-4.500a7.500 7.500 0 0 1 13 4.500c0 10-13 18-13 18z" fill="#e2536a"/></g></svg></div>`;
const kodu = ad => ad.toLocaleUpperCase("tr").replace(/\s+/g, "-") + "-2027";
const buyuk = a => a.charAt(0).toLocaleUpperCase("tr") + a.slice(1).toLocaleLowerCase("tr");
function ayiAc(yeni) {
  const e = $("#ayiAlan"); $("#ayicik").hidden = false;
  if (!ayi.ad && !yeni) {
    e.innerHTML = `<h2>Bu kutu daha kilitli</h2><p>İçinde seni bekleyen biri var. Yeni Yıl Oyunu'nda 10 sorudan en az 5'ini bil, kutu açılsın.</p><button class="dugme" id="oyna">Oyuna git</button><p>Daha önce kazandıysan ayıcığının kodunu yaz:</p><form><input aria-label="Ayıcık kodu" placeholder="PAMUK-2027" maxlength="30"><button class="dugme ikinci">Geri çağır</button></form><p id="hata" role="alert"></p>`;
    $("#oyna").onclick = () => { $("#ayicik").hidden = true; ac_("oyun"); };
    e.querySelector("form").onsubmit = v => { v.preventDefault(); const m = e.querySelector("input").value.trim().match(/^(.+)-2027$/); if (!m) { $("#hata").textContent = "Bu kod olmadı. Sonunda -2027 olmalı."; return; } ayi.ad = m[1].split("-").map(buyuk).join(" "); menu(); ayiAc(); }; return;
  }
  e.innerHTML = AYI + (ayi.ad ? `<h2>${kac(ayi.ad)}</h2><p>Dokun ve sev, kalplerini saçsın.</p><p>Ayıcık kodu: <span class="kod">${kac(kodu(ayi.ad))}</span><br>Başka cihazda bu kodla geri çağırırsın.</p>` : `<h2>Bu ayıcık artık senin!</h2><p>Ona bir isim ver, her geldiğinde seni burada beklesin.</p><form><input aria-label="Ayıcığın adı" placeholder="Adı ne olsun?" maxlength="16" required><button class="dugme">Sahiplen</button></form>`);
  const a = e.querySelector(".ayi"); let z;
  const sev = v => { const r = a.getBoundingClientRect(); kalpSac(v.clientX || r.left + r.width / 2, v.clientY || r.top + r.height / 3); a.classList.remove("sevildi"); void a.offsetWidth; a.classList.add("sevildi"); clearTimeout(z); z = setTimeout(() => a.classList.remove("sevildi"), 900); };
  a.addEventListener("pointerdown", sev); a.addEventListener("keydown", v => { if (v.key === "Enter" || v.key === " ") { v.preventDefault(); sev(v); } });
  const f = e.querySelector("form"); if (f) f.onsubmit = v => { v.preventDefault(); const ad = f.querySelector("input").value.trim(); if (!ad) return; ayi.ad = ad.split(/\s+/).map(buyuk).join(" "); menu(); ayiAc(); kalpSac(innerWidth / 2, innerHeight / 2, 26); };
}
const menu = () => { if (ayi.ad) { $("#ayiAd").textContent = ayi.ad; $("#ayiAlt").textContent = "Ayıcığın seni bekliyor"; } };

// video oynatıcı
const V = $("#oynatici video"); let vz, evAcik = false;
const canli = () => { $("#oynatici").classList.remove("sakin"); clearTimeout(vz); vz = setTimeout(() => !V.paused && $("#oynatici").classList.add("sakin"), 2600); };
window.videoAc = i => { const v = I.videolar[i]; V.src = v.dosya; $("#oynatici").hidden = false; if (ev) ev.dur(true); V.play().catch(() => {}); canli(); };
const videoKapat = () => { V.pause(); V.removeAttribute("src"); V.load(); $("#oynatici").hidden = true; if (ev && evAcik) ev.dur(false); };
$("#videoKapat").onclick = videoKapat;
const oynat = () => { V.paused ? V.play().catch(() => {}) : V.pause(); canli(); };
$("#videoOynat").onclick = oynat; V.onclick = () => $("#oynatici").classList.contains("sakin") ? canli() : oynat();
V.onplay = V.onpause = () => { $("#videoOynat").textContent = V.paused ? "▶" : "❚❚"; }; V.onended = canli;
V.ontimeupdate = () => { if (V.duration) { $("#videoCubuk").value = V.currentTime / V.duration * 1000; $("#videoSure").textContent = (V.currentTime / 60 | 0) + ":" + String(V.currentTime % 60 | 0).padStart(2, "0"); } };
$("#videoCubuk").oninput = e => { if (V.duration) V.currentTime = e.target.value / 1000 * V.duration; canli(); };
$("#oynatici").addEventListener("pointermove", canli);

// geçişler. Önce gerçek 3D ev denenir, WebGL yoksa aynı evin hafif hali açılır.
const yuklu = {}; const betik = u => yuklu[u] = yuklu[u] || new Promise((ok, no) => { const s = document.createElement("script"); s.src = u + "?v=4"; s.onload = ok; s.onerror = () => { delete yuklu[u]; no(new Error(u)); }; document.head.append(s); });
const webgl = () => { try { const c = document.createElement("canvas"), g = c.getContext("webgl2"); if (!g) return false; const k = g.getExtension("WEBGL_lose_context"); k && k.loseContext(); return true; } catch (e) { return false; } };
let ev = null; const EvYok = { dur() {}, kapat() {} };
async function evAc() {
  $("#ev").hidden = false; $("#evYukle").className = ""; $("#evYukle span").textContent = "Kapı açılıyor…"; evAcik = true; Sahne.dur(true); await new Promise(r => setTimeout(r, 60));
  try {
    if (ev !== window.Hafif || !ev) { if (!webgl()) throw new Error("WebGL yok"); await betik("ev.js"); ev = window.Ev; } if (evAcik) await ev.ac({ ayicik: ayi.ad });
  } catch (e) {
    console.warn("3D ev açılamadı, hafif ev deneniyor:", e.message);
    try { await betik("hafif.js"); ev = window.Hafif; if (evAcik) await ev.ac(); } catch (h) { $("#evYukle span").textContent = "Kapı takıldı. İnternetini kontrol edip tekrar dener misin?"; ev = null; return; }
  }
  $("#evYukle").className = "bitti";
}
window.evKapat = () => { evAcik = false; $("#ev").hidden = true; (ev || EvYok).kapat(); Sahne.dur(false); };
$("#evCik").onclick = evKapat;
const ac_ = n => { if (n === "oyun") { $("#oyun").hidden = false; $("#oyun").scrollTop = 0; basla(); } else if (n === "ayicik") ayiAc(); else evAc(); };
document.querySelectorAll("[data-git]").forEach(b => b.onclick = () => ac_(b.dataset.git));
document.querySelectorAll("[data-kapat]").forEach(b => b.onclick = () => { b.parentNode.hidden = true; clearInterval(konus); });
addEventListener("keydown", e => { if (e.key !== "Escape") return; if (!$("#oynatici").hidden) videoKapat(); else if (!$("#album").hidden) $("#albumKapat").click(); else if (evAcik) evKapat(); else document.querySelectorAll(".perde").forEach(p => p.hidden = true); });
menu();
})();
