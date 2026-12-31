/* Bütün efektler burada üretilir, ses dosyası gerekmez. */
window.Ses = (() => {
  let c, ana, yanki, B = {}, kapali = false;
  const tampon = (sn, f) => { const b = c.createBuffer(2, sn * c.sampleRate | 0, c.sampleRate); for (let k = 0; k < 2; k++) f(b.getChannelData(k), c.sampleRate); return b; };
  function kur() {
    if (c) return c; const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; c = new A();
    const s = c.createDynamicsCompressor(); s.threshold.value = -14; s.ratio.value = 5; s.connect(c.destination); ana = c.createGain(); ana.connect(s);
    // açık hava yankısı
    yanki = c.createConvolver(); yanki.buffer = tampon(2.6, (d, r) => { let a = 0; for (let i = 0; i < d.length; i++) { a += ((Math.random() * 2 - 1) - a) * .16; d[i] = a * Math.exp(-i / r * 2.3) * (i < r * .03 ? 0 : 1); } }); const y = c.createGain(); y.gain.value = .9; yanki.connect(y); y.connect(ana);
    // patlama: gövdeli bir vuruş ve süzülen gürültü
    B.pat = tampon(1.7, (d, r) => { let a = 0, b = 0, f = 0; for (let i = 0; i < d.length; i++) { const t = i / r, k = .5 * Math.exp(-t * 7) + .035; a += ((Math.random() * 2 - 1) - a) * k; b += (a - b) * .5; f += 2 * Math.PI * (34 + 75 * Math.exp(-t * 14)) / r; d[i] = b * 2.1 * Math.exp(-t * 4.6) + Math.sin(f) * .85 * Math.exp(-t * 6.5); } });
    // çıtırtı: seyrekleşen kıvılcımlar
    B.cit = tampon(1.9, (d, r) => { let e = 0, h = 0, o = 0; for (let i = 0; i < d.length; i++) { const t = i / r; if (Math.random() < 230 / r * Math.exp(-t * 1.5) * Math.min(1, t * 5)) e = .35 + Math.random() * .65; const n = (Math.random() * 2 - 1) * e; e *= .982; h = n - o; o = n; d[i] = h * .6; } });
    // yükselen roket
    B.roket = tampon(1.1, (d, r) => { let a = 0, f = 0; for (let i = 0; i < d.length; i++) { const t = i / r / 1.1; a += ((Math.random() * 2 - 1) - a) * (.08 + t * .25); f += 2 * Math.PI * (620 + 900 * t + 22 * Math.sin(t * 90)) / r; const z = Math.sin(Math.PI * Math.min(1, t * 1.02)) ** .7; d[i] = (a * .5 + Math.sin(f) * .05) * z; } });
    // kağıt hışırtısı
    B.kagit = tampon(.75, (d, r) => { let e = 0, o = 0; for (let i = 0; i < d.length; i++) { const t = i / r; if (Math.random() < 260 / r) e = Math.random(); e *= .9955; const n = Math.random() * 2 - 1, h = n - o * .72; o = n; d[i] = h * e * .4 * Math.sin(Math.PI * Math.min(1, t / .75)); } });
    // şömine
    B.ates = tampon(6, (d, r) => { let a = 0, e = 0, o = 0; for (let i = 0; i < d.length; i++) { a += ((Math.random() * 2 - 1) - a) * .02; if (Math.random() < 7 / r) e = .3 + Math.random() * .7; const n = (Math.random() * 2 - 1) * e; e *= .988; d[i] = a * .7 + (n - o) * .5; o = n; } const k = r * .2 | 0; for (let i = 0; i < k; i++) { const q = i / k; d[i] = d[i] * q + d[d.length - k + i] * (1 - q); } });
    return c;
  }
  function cal(b, { v = 1, pan = 0, hiz = 1, alcak = 20000, yan = .5, gec = 0 } = {}) {
    if (!c || c.state !== "running" || kapali) return; const s = c.createBufferSource(), g = c.createGain(), f = c.createBiquadFilter(), t = c.currentTime + gec; s.buffer = B[b]; s.playbackRate.value = hiz; f.type = "lowpass"; f.frequency.value = alcak; g.gain.value = v; let u = s.connect(f).connect(g); if (c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, pan)); u = u.connect(p); } u.connect(ana); if (yan) { const y = c.createGain(); y.gain.value = yan; u.connect(y).connect(yanki); } s.start(t); return s;
  }
  let ates;
  return {
    kur, get ctx() { return kur(); }, get acik() { return !!c && c.state === "running"; }, uyan: () => { kur(); return c ? c.resume() : Promise.resolve(); },
    roket: (pan, v = 1) => cal("roket", { v: .34 * v, pan, hiz: .85 + Math.random() * .4, yan: .25 }),
    patla: (pan, v = 1, ic = false) => { const h = .72 + Math.random() * .5; cal("pat", { v: .75 * v, pan, hiz: h, alcak: ic ? 420 : 5200, yan: .6 }); if (Math.random() < .6) cal("cit", { v: .5 * v * (ic ? .25 : 1), pan, hiz: .9 + Math.random() * .4, alcak: ic ? 1500 : 12000, yan: .35, gec: .22 }); },
    kagit: (v = 1, h = 1) => cal("kagit", { v: .55 * v, hiz: h, yan: .06 }),
    ates: ac => { if (ates) { try { ates.stop(); } catch (e) {} ates = null; } if (ac && (ates = cal("ates", { v: .3, yan: 0 }))) ates.loop = true; },
    sustur: v => { kapali = v; if (ana) ana.gain.value = v ? 0 : 1; }, get kapali() { return kapali; }, _ana: () => ana
  };
})();
