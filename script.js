/* =========================================================
   WARISAN MELAYU — script.js
   1) Content data (food, clothing, arts)
   2) Render cards into the DOM
   3) Scroll-reveal animation (IntersectionObserver)
   4) Sticky-nav active link + mobile menu toggle
   ========================================================= */

// ---- photo helper -------------------------------------------------
// All photos are real, freely-licensed images from Wikimedia Commons
// (Creative Commons). Each item links back to its source/license page.
function wc(filename, width = 700) {
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(filename)}?width=${width}`;
}

// ---- content data ----
const foods = [
  { tag:"Utama",  title:"Asam Pedas Ikan Patin/Baung", text:"Ikan patin atau baung dimasak dalam kuah asam-pedas berbumbu kunyit, serai, dan asam kandis — hidangan silaturahmi khas Melayu Riau yang wajib ada saat menjamu tamu.",
    img: wc("Asam Pedas Ikan Kerisi.jpg"), credit:"Wikimedia Commons", source:"https://commons.wikimedia.org/wiki/Category:Asam_pedas" },
  { tag:"Utama",  title:"Tempoyak Ikan Patin", text:"Ikan patin dimasak dengan tempoyak (fermentasi durian) atau santan asam pedas — hidangan khas tanah Melayu Sumatra.",
    img: wc("Tempoyak Ikan Patin 1.JPG"), credit:"Gunkarta / Wikimedia Commons (CC BY-SA 4.0)", source:"https://commons.wikimedia.org/wiki/File:Tempoyak_Ikan_Patin_1.JPG" },
  { tag:"Kue",    title:"Bolu Kemojo", text:"Kue tradisional Riau berwarna hijau pandan, lembut dan wangi, sering hadir di acara adat dan Lebaran.",
    img: wc("Bolu Kemojo.jpg"), credit:"Wikimedia Commons (CC BY-SA 4.0)", source:"https://commons.wikimedia.org/wiki/File:Bolu_Kemojo.jpg" },
  { tag:"Sarapan",title:"Roti Jala", text:"Roti tipis berjalin seperti jala, disantap bersama kari ayam atau kuah durian.",
    img: wc("Bazar Ramadan Sejati Walk 20250304 05 roti jala.jpg"), credit:"Wikimedia Commons (CC BY-SA 4.0)", source:"https://commons.wikimedia.org/wiki/Category:Roti_jala" },
  { tag:"Mi",     title:"Mi Lendir", text:"Mi kuning berkuah kental dari kacang dan ubi, jajanan khas yang populer di kalangan Melayu Riau-Kepri.",
    img: wc("Resep Mie Lendir Kuliner Khas Batam.jpg"), credit:"Wikimedia Commons (CC BY-SA 4.0)", source:"https://commons.wikimedia.org/wiki/File:Resep_Mie_Lendir_Kuliner_Khas_Batam.jpg" },
  { tag:"Kudapan",title:"Lempuk Durian", text:"Dodol pekat berbahan dasar durian asli dan gula, dimasak berjam-jam hingga legit — kudapan khas Melayu Riau yang tahan lama.",
    img: wc("Lempuk Durian - Bengkulu IMG 20220530 043419 834.jpg"), credit:"Wikimedia Commons (CC BY-SA 4.0)", source:"https://commons.wikimedia.org/wiki/File:Lempuk_Durian_-_Bengkulu_IMG_20220530_043419_834.jpg" },
];

const clothing = [
  { tag:"Wanita", title:"Baju Kurung", text:"Potongan longgar berlengan panjang yang menutup aurat, dipadukan dengan kain sarung — busana harian dan resmi perempuan Melayu.",
    img: wc("Baju kurung Melayu.JPG"), credit:"Wikimedia Commons", source:"https://commons.wikimedia.org/wiki/File:Baju_kurung_Melayu.JPG" },
  { tag:"Kain",   title:"Songket", text:"Kain tenun bersulam benang emas dengan motif pucuk rebung, bunga, dan itik pulang petang — dipakai pengantin dan acara adat.",
    img: wc("Pengantin Wanita Melayu Indonesia dengan kain songket corak teluk berantai berdiri seluruh badan 1.jpg"), credit:"Wikimedia Commons (CC BY-SA 4.0)", source:"https://commons.wikimedia.org/wiki/Category:Baju_Kurung" },
  { tag:"Kepala", title:"Tanjak", text:"Ikat kepala songket berlipat yang dikenakan pria pada upacara adat dan pernikahan, bentuknya menandakan status pemakainya.",
    img: wc("Pengantin melayu pria memakai tanjak tampak depan.jpg"), credit:"Wikimedia Commons (CC BY-SA 4.0)", source:"https://commons.wikimedia.org/wiki/File:Pengantin_melayu_pria_memakai_tanjak_tampak_depan.jpg" },
];

const arts = [
  { name:"Zapin", desc:"Tarian berpasangan berirama gambus, memadukan gerak kaki cepat dengan kesopanan gerak tangan.",
    img: wc("Zapin.jpg", 300), source:"https://commons.wikimedia.org/wiki/File:Zapin.jpg" },
  { name:"Gambus", desc:"Alat musik petik berdawai, jantung dari orkestra Melayu dan pengiring utama tari Zapin.",
    img: wc("First Performance of Orkes Melayu Kenangan at RRI.jpg", 300), source:"https://commons.wikimedia.org/wiki/Category:Gambus_melayu" },
  { name:"Kompang", desc:"Rebana kecil yang dimainkan beramai-ramai untuk mengarak pengantin dan menyambut tamu kehormatan.",
    img: wc("Kompang Ponorogo dan gambar seseorang menabuh kompang pada wayang beber.jpg", 300), source:"https://commons.wikimedia.org/wiki/File:Kompang_Ponorogo_dan_gambar_seseorang_menabuh_kompang_pada_wayang_beber.jpg" },
  { name:"Randai", desc:"Teater rakyat yang memadukan silat, nyanyian, dan cerita rakyat dalam satu pertunjukan bulat.",
    img: wc("Pertunjukan randai di festival pesona minangkabau.jpg", 300), source:"https://commons.wikimedia.org/wiki/File:Pertunjukan_randai_di_festival_pesona_minangkabau.jpg" },
];

// ---- render helpers ----
function fallbackImg(title){
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'>
    <rect width='400' height='300' fill='%236B1420'/>
    <path d='M0,300 L100,150 L200,300 Z' fill='%23C9A227' opacity='0.35'/>
    <path d='M200,300 L300,150 L400,300 Z' fill='%23C9A227' opacity='0.35'/>
    <text x='200' y='160' font-family='Georgia,serif' font-size='22' fill='%23F6EEDD' text-anchor='middle'>${title}</text>
  </svg>`;
  return `data:image/svg+xml,${svg.replace(/\s+/g," ").trim()}`;
}

function renderCards(list, containerId){
  const el = document.getElementById(containerId);
  el.innerHTML = list.map(item => `
    <article class="card">
      <div class="card__photo">
        <img src="${item.img}" alt="${item.title}" loading="lazy" onerror="this.onerror=null; this.src=fallbackImg('${item.title.replace(/'/g,"")}');">
        <span class="card__tag">${item.tag}</span>
      </div>
      <div class="card__body">
        <h3 class="card__title">${item.title}</h3>
        <p class="card__text">${item.text}</p>
        <a class="card__credit" href="${item.source}" target="_blank" rel="noopener">Foto: ${item.credit} ↗</a>
      </div>
    </article>
  `).join("");
}

function renderArtList(list){
  const el = document.getElementById("artList");
  el.innerHTML = list.map((item, i) => `
    <div class="art-row">
      <span class="art-row__num">${String(i+1).padStart(2,"0")}</span>
      <a class="art-row__thumb" href="${item.source}" target="_blank" rel="noopener">
        <img src="${item.img}" alt="${item.name}" loading="lazy" onerror="this.onerror=null; this.src=fallbackImg('${item.name.replace(/'/g,"")}');">
      </a>
      <span class="art-row__name">${item.name}</span>
      <span class="art-row__desc">${item.desc}</span>
    </div>
  `).join("");
}

renderCards(foods, "foodGrid");
renderCards(clothing, "clothingGrid");
renderArtList(arts);

// ---- scroll reveal ----
const revealTargets = document.querySelectorAll(".card, .art-row");
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      entry.target.classList.add("is-visible");
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealTargets.forEach(t => io.observe(t));

// ---- nav: active link on scroll + mobile toggle ----
const navLinks = document.querySelectorAll(".nav__links a");
const sections = document.querySelectorAll("section[id]");

const spy = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      const id = entry.target.getAttribute("id");
      navLinks.forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
      });
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
sections.forEach(s => spy.observe(s));

const navToggle = document.getElementById("navToggle");
const navLinksEl = document.getElementById("navLinks");
navToggle.addEventListener("click", () => {
  const isOpen = navLinksEl.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinksEl.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => {
    navLinksEl.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// ---- footer year ----
document.getElementById("year").textContent = new Date().getFullYear();
