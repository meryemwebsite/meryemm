/* Model, ışık hesabı ve oyun tarafının ortak bilgileri */
// c: renk, r: pürüz, m: metal, t: doku, s: metredeki tekrar, e: ışıma rengi, eg: ışıma gücü
export const MAL = {
  parke: { c: "#8a5a36", r: .34, t: "parke", s: .5 }, parke2: { c: "#8a5a36", r: .4, t: "parke", s: .5 }, karo: { c: "#cfc6b4", r: .22, t: "karo", s: .8 }, kar: { c: "#eef4fa", r: .95, t: "kar", s: .6 }, tas: { c: "#6f6a68", r: .9, t: "siva", s: .8 },
  tavan: { c: "#efe8da", r: .95 }, yesil: { c: "#2b5550", r: .72, t: "siva", s: .9 }, krem: { c: "#e6d8bd", r: .75, t: "siva", s: .9 }, gul: { c: "#8a5862", r: .78, t: "siva", s: .9 }, beyaz: { c: "#eee5d4", r: .45 }, tugla: { c: "#96553f", r: .9, t: "tugla", s: 1 }, isli: { c: "#1c1513", r: 1, t: "tugla", s: 1 }, fayans: { c: "#e9ecE6", r: .12, t: "fayans", s: 2.2 }, distugla: { c: "#6b4035", r: .95, t: "tugla", s: 1 },
  ceviz: { c: "#5a3721", r: .38, t: "ahsap", s: 1.1 }, mese: { c: "#a5754a", r: .42, t: "ahsap", s: 1.1 }, koyu: { c: "#33211a", r: .4, t: "ahsap", s: 1.1 }, kutuk: { c: "#4a2f1d", r: 1, t: "ahsap", s: 3 }, mermer: { c: "#e8e3da", r: .16, t: "mermer", s: .8 },
  boya: { c: "#5f7f6c", r: .4 }, boyaK: { c: "#6d8d79", r: .38 }, kapi: { c: "#7d1d2c", r: .35 }, celik: { c: "#b9bcc0", r: .28, m: .9 }, pirinc: { c: "#c99b4c", r: .28, m: .95 }, siyah: { c: "#1b1d21", r: .42 }, mat: { c: "#2a2c31", r: .8 }, krom: { c: "#dfe3e6", r: .08, m: 1 },
  buz: { c: "#b8d2cd", r: .22 }, buket: { c: "#d9cbb3", r: .95, t: "orgu", s: 5 }, buketK: { c: "#c9b899", r: .95, t: "orgu", s: 5 }, hardal: { c: "#b7792f", r: .92, t: "kumas", s: 6 }, kizil: { c: "#8e2233", r: .92, t: "kumas", s: 6 }, orman: { c: "#24513f", r: .92, t: "kumas", s: 6 }, petrol: { c: "#2b5968", r: .9, t: "orgu", s: 4 }, keten: { c: "#efe6d6", r: .95, t: "kumas", s: 5 }, yorgan: { c: "#f3ece0", r: .95, t: "kumas", s: 3 }, perde: { c: "#8a3438", r: .95, t: "kumas", s: 4, ds: 1 }, tul: { c: "#e9dfcf", r: .95, t: "kumas", s: 4, ds: 1 }, orgu: { c: "#d8c7a8", r: 1, t: "orgu", s: 3 }, orguK: { c: "#9c2b3a", r: 1, t: "orgu", s: 3 },
  hali: { c: "#7c2736", r: 1, t: "hali", s: 0 }, hali2: { c: "#d8c9ae", r: 1, t: "hali2", s: 0 }, paspas: { c: "#5b4733", r: 1, t: "orgu", s: 5 },
  porselen: { c: "#f4efe6", r: .14 }, porselenK: { c: "#a3202f", r: .16 }, porselenM: { c: "#35657a", r: .16 }, porselenS: { c: "#d59b3c", r: .18 }, kakao: { c: "#4a2817", r: .3 }, kurabiye: { c: "#b87a41", r: .9 }, krema: { c: "#fff8ee", r: .7 }, seker: { c: "#c9283c", r: .3 }, mumc: { c: "#f3e6cc", r: .5 }, yaprak: { c: "#2f5b39", r: .55, ds: 1 }, dal: { c: "#1f4a34", r: .8 }, toprak: { c: "#2b1d14", r: 1 }, cicek: { c: "#c2313f", r: .6, ds: 1 },
  k1: { c: "#7c2432", r: .7 }, k2: { c: "#27506a", r: .7 }, k3: { c: "#b4803a", r: .7 }, k4: { c: "#e0d2b6", r: .75 }, k5: { c: "#2b5a43", r: .7 }, k6: { c: "#5d4365", r: .7 }, k7: { c: "#a55a3c", r: .7 }, sayfa: { c: "#efe6d0", r: .95 },
  paket1: { c: "#9b2233", r: .5, t: "paket", s: 3 }, paket2: { c: "#28566b", r: .5, t: "paket", s: 3 }, paket3: { c: "#cf9a45", r: .5, t: "paket", s: 3 }, paket4: { c: "#efe4cd", r: .5, t: "paket", s: 3 }, kurdele: { c: "#f0d9a0", r: .3 }, kurdeleK: { c: "#b3243a", r: .3 },
  abajur: { c: "#f2dcb4", r: .9, e: "#ffb66a", eg: 1.5, ds: 1 }, ampul: { c: "#ffe9c4", r: .5, e: "#ffd9a0", eg: 4 }, firin: { c: "#5a2a10", r: .2, e: "#ff8a30", eg: 1.1 }, telefon: { c: "#6fa79a", r: .22 }, bakir: { c: "#c0714a", r: .25, m: .9 }, plak: { c: "#141416", r: .3 }, havuc: { c: "#e0762b", r: .7 }, komur: { c: "#17181b", r: .9 }, gizli: { c: "#8a8580", r: 1 }
};
export const MON = { x: -.5, y: 1.09, z: -2.32, w: .86, h: .5 };
export const FIN = { z: -.55 }; // şömine
// ışık zincirleri: [baş, son, ampul sayısı, sarkma, oda]
export const ZINCIR = [
  ...[0, 1, 2, 3].map(i => [[-4.85 + i * 2.43, 2.72, -3.82], [-2.42 + i * 2.43, 2.72, -3.82], 13, .16]), ...[0, 1, 2].map(i => [[4.83, 2.72, -3.8 + i * 2.55], [4.83, 2.72, -1.25 + i * 2.55], 13, .16]),
  [[2.05, 2.52, 3.86], [4.65, 2.52, 3.86], 18, .1], [[2.05, 2.52, 3.86], [2.05, .8, 3.86], 10, 0], [[4.65, 2.52, 3.86], [4.65, .8, 3.86], 10, 0], [[5.2, 2.72, -3.8], [7, 2.72, -3.8], 12, .13], [[7, 2.72, -3.8], [8.85, 2.72, -3.8], 12, .13],
  ...[0, 1, 2, 3].map(i => [[.5 + i * 1.16, 1.16, -6.14], [1.66 + i * 1.16, 1.16, -6.14], 9, .13]), ...[0, 1, 2].map(i => [[.5 + i * 1.55, 2.62, -4.25 - (i % 2) * 1.9], [2.05 + i * 1.55, 2.62, -6.15 + (i % 2) * 1.9], 12, .22]),
  ...Array.from({ length: 9 }, (_, i) => [[6.1 + i * .225, 2.52, 3.84], [6.1 + i * .225, 1.05, 3.84], 10, 0])
];
