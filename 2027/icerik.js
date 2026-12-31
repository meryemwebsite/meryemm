/* Sitedeki bütün kişisel içerik burada. Yalnızca bu dosyayı değiştirmen yeterli. */
window.ICERIK = {
  isim: "Meryem",

  // Zarftan çıkan mektup. Satır sonları aynen korunur.
  mektup: `Meryemim.

Güzel sevgilim yeni yılda seninle beraber bol bol gülmek ve eğlenmek istiyorum. Sana olan aşkım her geçen gün artıyor. Seni çok seviyorum bebimm. İyi ki benimlesin iyi ki seninleyim.

Mutlu yıllaaaarrrr.`,

  // Duvardaki LED yazı
  led: ["Yeni yılın kutlu olsun", "Meryem"],

  // Yatak odasındaki LED yazı ve yatağın üstündeki büyük resim (örnek: "foto/biz.jpg").
  // Resim boş kalırsa panonun ilk fotoğrafı asılır.
  ledYatak: "Mutlu Yıllar Meryemim",
  yatakOdasiFoto: "foto/6.jpg",

  // Bilgisayardaki editler (en fazla 4)
  videolar: [
    { baslik: "Yeni yıl editi", dosya: "../New_videous/himym1.mp4", kapak: "kapak/1.jpg" },
    { baslik: "Anlaşma editi", dosya: "../New_videous/himym2.mp4", kapak: "kapak/2.jpg" },
    { baslik: "Orkestra editi", dosya: "../New_videous/himym3.mp4", kapak: "kapak/3.jpg" },
    { baslik: "Neşe editi", dosya: "../New_videous/himym5.mp4", kapak: "kapak/4.jpg" }
  ],

  // dogru: 0 = A, 1 = B, 2 = C, 3 = D (şıklar ekranda karışık sırada çıkar)
  sorular: [
    { soru: "İlk buluştuğumuz gün hangisiydi?", siklar: ["17 Ocak 2026", "3 Ocak 2026", "10 Ocak 2026", "24 Ocak 2026"], dogru: 0, ipucu: "Ocak ayının ortalarını düşün. Ertesi gün mutfakta bir tatlı yapılıyordu." },
    { soru: "En sevdiğimiz renk hangisi?", siklar: ["Mavi", "Kırmızı", "Yeşil", "Mor"], dogru: 0, ipucu: "Başını kaldır, gökyüzüne bak." },
    { soru: "Seni ilk öptüğüm gün hangisiydi?", siklar: ["5 Şubat 2026", "29 Ocak 2026", "14 Şubat 2026", "21 Şubat 2026"], dogru: 0, ipucu: "Şubat gelmişti ama Sevgililer Günü'ne daha vardı." },
    { soru: "Snap'ten sana istek attığım gün hangisiydi?", siklar: ["13 Aralık 2025", "1 Aralık 2025", "24 Aralık 2025", "2 Ocak 2026"], dogru: 0, ipucu: "Aralık ayının ortalarına doğruydu." },
    { soru: "Sana yaptığım tatlı hangisiydi?", siklar: ["Çikolatalı cheesecake", "Tiramisu", "San Sebastian", "Profiterol"], dogru: 0, ipucu: "Altı bisküvili, üstü bol çikolatalı." },
    { soru: "Çikolatalı cheesecake'i yaptığım gün hangisiydi?", siklar: ["18 Ocak 2026", "16 Ocak 2026", "17 Ocak 2026", "25 Ocak 2026"], dogru: 0, ipucu: "İlk buluşmanızın hemen ertesi günü." },
    { soru: "Çikolatalı cheesecake'i yediğin gün hangisiydi?", siklar: ["19 Ocak 2026", "17 Ocak 2026", "20 Ocak 2026", "26 Ocak 2026"], dogru: 0, ipucu: "Yapıldıktan bir gün sonra." },
    { soru: "Markette seni ilk gördüğümde arkadaşıma ne dedim?", siklar: ["Bu kız çok güzell !!", "Bu kız kim acaba?", "Gidip konuşsam mı?", "Galiba âşık oldum !!"], dogru: 0, ipucu: "Seni görünce aklına gelen ilk şey güzelliğin olmuş." },
    { soru: "Bizim şarkımız hangisi?", siklar: ["B.", "A.", "M.", "S."], dogru: 0, ipucu: "Alfabenin başlarında ama ilk harf değil." },
    { soru: "Bana yaptığın yemek hangisiydi?", siklar: ["Tantuni", "Mantı", "Lahmacun", "Karnıyarık"], dogru: 0, ipucu: "Mersin'i düşün, lavaşın içinde." }
  ],

  // Panodaki fotoğraflar: dosyaları 2027/foto/ içine koy. Örnek: { dosya: "foto/1.jpg", not: "İlk fotoğrafımız" }
  // odak: dikey resimlerde hangi yüksekliğin görüneceği (0 üst, 1 alt). not: resmin altındaki yazı.
  fotograflar: [
    { dosya: "foto/6.jpg", not: "" },
    { dosya: "foto/2.jpg", not: "" },
    { dosya: "foto/3.jpg", not: "", odak: 0.82 },
    { dosya: "foto/1.jpg", not: "" },
    { dosya: "foto/7.jpg", not: "" },
    { dosya: "foto/4.jpg", not: "" },
    { dosya: "foto/5.jpg", not: "", odak: 0.55 }
  ],

  // Dairede saklı kalpler (en fazla 5). Boşken hiç görünmezler. Örnek: "İlk karda yürüdüğümüz gece"
  anilar: [],

  // Telefonda çalacak ses kaydı. Boşken telefon çalmaz. Örnek: "ses/kayit.mp3"
  sesKaydi: ""
};
