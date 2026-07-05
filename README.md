# Warisan Melayu — Portofolio Kebudayaan Melayu

Website portofolio sederhana yang menampilkan kebudayaan Melayu: makanan tradisional, pakaian tradisional, serta kesenian & musik.

## 🧱 Struktur Proyek
```
├── index.html   # Struktur & konten halaman
├── style.css    # Desain visual (warna, tipografi, tata letak, animasi)
├── script.js    # Data konten + interaktivitas (render kartu, scroll reveal, navigasi)
└── README.md
```

## 🎨 Konsep Desain
- **Palet warna**: merah marun (songket), emas, hijau tosca gelap, krem gading — terinspirasi warna kain tenun Melayu.
- **Tipografi**: *Cormorant Garamond* untuk judul (kesan klasik/istana), *Jost* untuk teks isi, *Space Mono* untuk label kecil.
- **Elemen khas**: motif segitiga berulang **"pucuk rebung"** (motif songket klasik) digunakan sebagai pembatas & aksen visual di beberapa bagian halaman.

## 🧩 Fitur
- Navigasi *sticky* dengan highlight otomatis sesuai posisi scroll (scroll-spy)
- Menu responsif (hamburger) untuk tampilan mobile
- Animasi *scroll-reveal* saat kartu/baris masuk ke area layar (IntersectionObserver)
- Konten (makanan, pakaian, kesenian) disimpan sebagai data JavaScript, dirender secara dinamis ke HTML

## 📷 Sumber Foto
Semua foto pada situs ini adalah foto asli berlisensi terbuka (Creative Commons) dari **Wikimedia Commons**, dimuat langsung via `Special:FilePath` dan ditautkan ke halaman sumber/lisensinya masing-masing (lihat tautan "Foto: ..." di bawah tiap foto). Ini dilakukan supaya foto aman dipakai di website yang di-deploy publik tanpa melanggar hak cipta.

## 🚀 Cara Menjalankan
Cukup buka `index.html` langsung di browser, atau jalankan server lokal sederhana:
```bash
python3 -m http.server 8000
```
lalu buka `http://localhost:8000`.

## 🌐 Deploy
Website ini di-deploy menggunakan **GitHub Pages**.
Link live demo: `<ISI DENGAN LINK GITHUB PAGES>`

## 🎬 Video Penjelasan
Link video penjelasan (YouTube): `<ISI DENGAN LINK YOUTUBE>`
