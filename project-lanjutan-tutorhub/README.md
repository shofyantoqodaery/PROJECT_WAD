# TutorHub — Platform Pencarian Guru Les Privat

Prototipe aplikasi web **TutorHub** yang dibangun menggunakan **React**, **Tailwind CSS**, dan **React Router DOM**. Proyek ini memuat katalog mentor les privat, halaman profil detail mentor, daftar mentor tersimpan, serta tiga komponen interaktif utama (**Counter**, **To-Do List**, dan **Fetch Data Dummy API**).

## Fitur Utama & Daftar Halaman (8 Halaman Aktif + 404)

1. **Beranda (`/`)** — `src/pages/HomePage.jsx`: Ringkasan nilai utama platform, tautan cepat ke katalog mentor, jumlah mentor tersimpan, dan akses ke fitur belajar.
2. **Katalog Mentor (`/mentor`)** — `src/pages/MentorsCatalogPage.jsx`: Daftar mentor les privat dengan pencarian nama/mata pelajaran dan filter batas tarif per jam.
3. **Detail Mentor (`/mentor/:id`)** — `src/pages/MentorDetailPage.jsx`: Informasi lengkap mentor menggunakan parameter rute dinamis (`useParams`) serta tombol simpan mentor.
4. **Mentor Tersimpan (`/tersimpan`)** — `src/pages/SavedMentorsPage.jsx`: Daftar mentor yang ditandai favorit/tersimpan beserta tombol hapus simpan.
5. **To-Do List Belajar (`/todo-belajar`)** — `src/pages/StudyTodoPage.jsx` & `src/components/StudyChecklistTodo.jsx`: Manajemen daftar persiapan les/materi menggunakan `useState` (tambah, centang selesai, hapus).
6. **Counter Sesi Les (`/counter-sesi`)** — `src/pages/SessionCounterPage.jsx` & `src/components/SessionCounter.jsx`: Penghitung jumlah sesi les/belajar mandiri dan target sesi menggunakan `useState`.
7. **Artikel & Tips API (`/tips-api`)** — `src/pages/TipsApiPage.jsx` & `src/components/DummyMentorArticles.jsx`: Pengambilan data dummy eksternal dari JSONPlaceholder menggunakan `useEffect` (lengkap dengan status *loading* dan *error*).
8. **Tentang (`/tentang`)** — `src/pages/AboutPage.jsx`: Penjelasan singkat proyek dan teknologi yang diterapkan.
9. **Halaman 404 (`*`)** — `src/pages/NotFoundPage.jsx`: Tampilan cadangan saat rute tidak ditemukan.

## Teknologi yang Digunakan

* **React** (`useState`, `useEffect`)
* **React Router DOM** (`BrowserRouter`, `Routes`, `Route`, `Link`, `NavLink`, `useParams`)
* **Tailwind CSS** (tata letak responsif, *flex*, dan *grid*)

## Struktur Folder

```text
src/
├── data/
│   └── tutorsData.js             # Data awal mentor les privat
├── components/
│   ├── Navbar.jsx                # Header navigasi antar halaman
│   ├── Footer.jsx                # Footer 3 bagian sejajar
│   ├── SessionCounter.jsx        # Komponen Counter (useState)
│   ├── StudyChecklistTodo.jsx    # Komponen To-Do List (useState)
│   └── DummyMentorArticles.jsx   # Komponen Fetch Data Dummy (useEffect)
├── pages/
│   ├── HomePage.jsx
│   ├── MentorsCatalogPage.jsx
│   ├── MentorDetailPage.jsx
│   ├── SavedMentorsPage.jsx
│   ├── StudyTodoPage.jsx
│   ├── SessionCounterPage.jsx
│   ├── TipsApiPage.jsx
│   ├── AboutPage.jsx
│   └── NotFoundPage.jsx
└── App.jsx                     # Konfigurasi routing & state utama