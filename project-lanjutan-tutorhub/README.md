# TutorHub — Frontend

Website pencarian mentor les privat, dibangun dengan **React + Vite**, **Tailwind CSS**, **shadcn/ui**, dan **React Router**. Data diambil dari REST API di folder [`tutorhub-backend`](../tutorhub-backend).

## Cara menjalankan

Jalankan backend terlebih dahulu (lihat README di `tutorhub-backend`), lalu:

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`. Saat pengembangan, Vite meneruskan permintaan `/api` ke `http://localhost:3000`.

Kalau backend di-hosting di alamat lain, salin `.env.example` menjadi `.env` dan isi `VITE_API_URL`.

## Halaman

| Rute | Halaman | Wajib login |
|---|---|---|
| `/` | Beranda | |
| `/mentor` | Katalog mentor, dengan pencarian dan filter tarif | |
| `/mentor/:id` | Detail mentor dan form booking (kirim booking wajib login) | |
| `/counter-sesi` | Counter sesi les | |
| `/tips-api` | Tips belajar | |
| `/tentang` | Tentang | |
| `/login`, `/register` | Masuk dan daftar | |
| `/dashboard` | Ringkasan booking, to-do, dan mentor tersimpan | Ya |
| `/booking` | Daftar dan pembatalan booking | Ya |
| `/profile` | Profil akun | Ya |
| `/tersimpan` | Mentor tersimpan | Ya |
| `/todo-belajar` | To-do persiapan les | Ya |
| `*` | 404 | |

## Struktur folder

```text
src/
├── components/      # Komponen aplikasi (Navbar, MentorCard, AuthForm, ...)
│   └── ui/          # Komponen shadcn/ui (Button, Input, Card, Select, Dialog, ...)
├── context/         # AuthProvider: sesi login
├── hooks/           # Custom hook
├── lib/             # Pemanggil API dan fungsi bantu
├── pages/           # Satu file untuk setiap halaman
└── App.jsx          # Routing
```

## Custom hook

| Hook | Kegunaan |
|---|---|
| `useAuth` | Data pengguna, login, register, logout, dan permintaan API bertoken |
| `useFetch` | Mengambil data dari API beserta status loading dan error |
| `useSavedMentors` | Daftar mentor tersimpan milik pengguna |
| `useDebounce` | Menunda pencarian sampai pengguna berhenti mengetik |
| `useLocalStorage` | State yang tetap ada setelah refresh |
| `usePageTitle` | Judul tab untuk setiap halaman |

## Perintah lain

```bash
npm run lint
npm run build
```
