# Website Profil Universitas Handayani Makassar (UHM)

Website profil kampus statis, dibangun dengan **HTML5, CSS3, Vanilla JavaScript, dan jQuery** (tanpa framework seperti Bootstrap/Tailwind/React/Vue/Laravel).

## Cara Menjalankan
1. Ekstrak file ZIP ini.
2. Buka file `index.html` langsung di browser (Chrome/Edge/Firefox terbaru).
3. Tidak diperlukan instalasi, build tool, atau server tambahan.

> Catatan: beberapa elemen (font Google Fonts, jQuery CDN, peta Google Maps) dimuat dari internet. Tampilan tetap berfungsi tanpa internet, hanya font & peta akan memakai fallback/tidak tampil.

## Struktur Folder
```
uhm-website/
├── index.html            # Halaman Home
├── about.html             # Halaman Tentang (sejarah, visi-misi, pimpinan, fasilitas)
├── program-studi.html     # Halaman Program Studi (tab per fakultas)
├── berita.html             # Halaman Berita & Kegiatan (filter kategori)
├── galeri.html             # Halaman Galeri (grid + lightbox)
├── kontak.html             # Halaman Kontak (peta + formulir tervalidasi)
├── pendaftaran.html        # Halaman Pendaftaran (formulir mahasiswa baru)
├── assets/
│   ├── css/
│   │   └── style.css       # Seluruh styling (token warna, layout, komponen, responsif)
│   ├── js/
│   │   ├── main.js         # Navbar, animasi scroll, tab, filter, galeri/lightbox
│   │   └── validation.js   # Validasi formulir Kontak & Pendaftaran
│   └── img/                 # Folder kosong — tempat menaruh foto asli kampus
└── README.md
```

## Identitas Visual
- **Biru tua (#0A2A5E)** — warna utama (navbar, footer, hero)
- **Biru (#1657C4)** — aksen tombol & tautan
- **Kuning emas (#F5B301)** — aksen CTA & sorotan
- **Putih (#FFFFFF)** — latar & kontras teks

Font: **Poppins** (judul) & **Inter** (teks isi), dimuat via Google Fonts.

## Data yang Perlu Diperbarui (Placeholder)
Beberapa bagian sengaja diberi placeholder karena data resmi belum tersedia/berubah sewaktu-waktu:
- **Profil Rektor & 2 Dekan (FIKOM, FHIS)** — pada `about.html`, bagian `id="pimpinan"`, sudah memakai foto asli. Nama `[Nama Rektor]`, `[Nama Dekan FIKOM]`, `[Nama Dekan FHIS]` serta jabatan/riwayat di sampingnya masih perlu diedit langsung.
- **Foto fasilitas kampus** — 6 foto placeholder (bergaris putus-putus kuning, tulisan "Ganti gambar ini") sudah dipasang di `assets/img/` dan dipakai berulang di beberapa tempat:
  | File | Dipakai di |
  |---|---|
  | `gedung-kampus.jpg` | Home (Kabar Kampus), Berita, Galeri, latar Hero |
  | `ruang-kelas.jpg` | Home (Kabar Kampus), Berita, Galeri |
  | `laboratorium.jpg` | Berita, Galeri |
  | `perpustakaan.jpg` | Home (Kabar Kampus), Berita, Galeri |
  | `musholla.jpg` | Berita, Galeri |
  | `parkiran.jpg` | Berita, Galeri |

  Ganti langsung file-file ini di `assets/img/` dengan foto asli **memakai nama file yang sama persis** — otomatis semua halaman yang memakainya ikut berubah, tidak perlu edit kode HTML/CSS sama sekali. Tiap `<img>` di kode juga sudah diberi komentar `<!-- GANTI GAMBAR: assets/img/nama-file.jpg -->` tepat di atasnya agar mudah ditemukan.
- **Foto latar Hero (halaman Home paling atas)** — memakai `assets/img/hero-kampus.jpg` sebagai latar, dengan lapisan gradien biru navy transparan di atasnya (agar teks tetap mudah dibaca). Ganti file `hero-kampus.jpg` untuk mengubah foto latarnya; nuansa biru akan tetap ada karena gradiennya. Kalau ingin foto tampil lebih jelas/kurang biru, kurangi opacity pada baris berikut di `assets/css/style.css` (cari `.hero{`):
  ```css
  background:
    linear-gradient(120deg, rgba(10,42,94,0.93) 0%, rgba(10,42,94,0.88) 45%, rgba(7,26,61,0.94) 100%),
    url('../img/hero-kampus.jpg');
  ```
  Turunkan angka `0.93 / 0.88 / 0.94` (misalnya jadi `0.5`) supaya foto lebih dominan dan warna birunya lebih tipis.
- Nominal biaya pendidikan — pada `pendaftaran.html`
- Tautan media sosial (`#`) — pada seluruh footer & halaman kontak

Data alamat, telepon, email, sejarah singkat, dan daftar program studi sudah disesuaikan dengan informasi resmi UHM per Juli 2026 (sumber: situs resmi handayani.ac.id dan Wikipedia).

## Fitur Utama
- Navbar responsif dengan menu hamburger di mobile
- Smooth scrolling & animasi *reveal on scroll*
- Efek hover pada kartu, tombol, dan tautan
- Tab interaktif Program Studi per fakultas
- Filter kategori pada Berita & Galeri
- Lightbox galeri dengan navigasi keyboard (Esc, ←, →)
- Validasi formulir JavaScript (nama, email, nomor HP, checkbox persetujuan, dsb.) pada halaman Kontak & Pendaftaran
- Layout responsif untuk desktop, tablet, dan smartphone

## Mengganti Gambar Placeholder
Galeri dan thumbnail berita saat ini memakai blok warna gradien sebagai placeholder (agar file tetap ringan dan berjalan offline). Untuk memakai foto asli:
1. Simpan foto ke `assets/img/`.
2. Ganti elemen terkait, misalnya:
   ```html
   <figure class="gallery-item" style="background-image:url('assets/img/nama-foto.jpg'); background-size:cover; background-position:center;">
   ```
