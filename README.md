# Portofolio Prety Patikoh

Website satu halaman dengan HTML, CSS, JavaScript, dan Bootstrap 5.

## Cara menjalankan
1. Ekstrak file ZIP.
2. Klik dua kali `index.html` untuk membukanya di browser.

Tidak perlu instalasi. Bootstrap dan font diambil dari internet (CDN), jadi pastikan perangkat online.

## Struktur folder
- `index.html` : isi website
- `css/style.css` : tampilan dan warna
- `js/script.js` : menu aktif, salin email, animasi
- `assets/` : bunga, foto profil, dan gambar proyek (placeholder)

## Cara mengganti data
Buka file dengan VS Code atau Notepad. Setiap bagian di `index.html` diberi komentar.

| Yang diganti | Caranya |
|---|---|
| Foto profil | Simpan foto (disarankan persegi) ke `assets/`, misalnya `foto.jpg`, lalu ubah `src="assets/profile-placeholder.svg"` menjadi `src="assets/foto.jpg"` |
| Gambar proyek | Simpan screenshot ke `assets/`, ubah `src` pada kartu proyek, dan sesuaikan teks `alt` |
| Teks, skill, hobi | Edit di section terkait. Untuk menambah item, salin satu blok kartu |
| Email | Cari `pretypatikoh@gmail.com` di `index.html` dan ganti **semua** kemunculannya |
| NIM | Di section Contact, hapus tanda `<!--` dan `-->` pada baris NIM, lalu isi nomornya |
| Warna | Ubah variabel di bagian `:root` pada `css/style.css` |

## Catatan
- Tombol "Kirim Email" dan "Tanya via Email" membuka aplikasi email di perangkat. Jika belum ada aplikasi email yang diatur, gunakan "Salin Email".
- Gambar proyek saat ini hanya ilustrasi, bukan dokumentasi asli.
