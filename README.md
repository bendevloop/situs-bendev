# Situs BenDev Media Digital (GitHub Pages)

Situs resmi BenDev Media Digital: https://bendevloop.github.io/situs-bendev/

Beranda memuat etalase aplikasi (TokoKu UMKM, One Plered, Sambung Pipa,
Bibo: Game Belajar Anak), layanan pembuatan aplikasi Android dan website,
percetakan Deenaya Print, FAQ, dan formulir chat WhatsApp
(0831-3533-5733). Alamat email tidak ditampilkan di situs; semua kontak
melalui WhatsApp.

## Struktur

- `index.html` — beranda (aplikasi, layanan, keunggulan, cara memesan,
  FAQ, formulir WhatsApp, tombol WhatsApp melayang)
- `404.html`, `sitemap.xml`, `robots.txt`
- `assets/style.css`, `assets/situs.js` — gaya dan skrip bersama
  (responsif, mode gelap mengikuti sistem)
- `tokoku-umkm/`, `one-plered/`, `sambung-pipa/`, `game-belajar-ai/` —
  kebijakan privasi, hapus akun, syarat & ketentuan, reset sandi.
  URL halaman-halaman ini dipakai Google Play Console; jangan diubah.
- `syarat-ketentuan.html` — daftar syarat & ketentuan

Gambar (banner, ikon aplikasi, favicon) disematkan sebagai data URI
terkompresi di dalam HTML karena penerbitan lewat konektor GitHub hanya
menerima berkas teks. Berkas gambar sumber tetap disimpan di folder ini
dan `assets/` untuk keperluan lain.

## Menerbitkan

Unggah berkas teks yang berubah ke repo `bendevloop/situs-bendev`
(branch `main`, path yang sama). GitHub Pages menerbitkannya otomatis.
Sesudah unggah, verifikasi halaman publik benar-benar berubah dan tidak
ada alamat email yang tampil.
