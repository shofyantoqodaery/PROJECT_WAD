# TutorHub — Backend

REST API untuk TutorHub, dibangun dengan **Express**, **PostgreSQL**, dan **JWT**.

## Cara menjalankan

Yang dibutuhkan: Node.js 20 atau lebih baru, dan PostgreSQL yang sedang berjalan.

1. Pasang dependensi:

   ```bash
   npm install
   ```

2. Salin `.env.example` menjadi `.env`, lalu isi:
   - `DATABASE_URL`: ganti `postgres:postgres` dengan username dan password PostgreSQL-mu.
   - `JWT_SECRET`: teks acak yang panjang. Contoh perintah pembuatnya ada di dalam file.

3. Buat database, tabel, dan data contoh (aman dijalankan berulang kali, dan perlu diulang kalau ada tabel baru):

   ```bash
   npm run db:setup
   ```

4. Jalankan server di `http://localhost:3000`:

   ```bash
   npm run dev
   ```

## Endpoint

Endpoint yang wajib login memerlukan header `Authorization: Bearer <token>`. Token didapat dari register atau login.

| Method | Endpoint | Keterangan | Wajib login |
|---|---|---|---|
| GET | `/api/health` | Cek server | |
| POST | `/api/auth/register` | Daftar. Body: `username`, `password` | |
| POST | `/api/auth/login` | Masuk. Body: `username`, `password` | |
| GET | `/api/mentors` | Daftar mentor. Query opsional: `q`, `maxRate` | |
| GET | `/api/mentors/:id` | Detail mentor | |
| GET | `/api/articles` | Tips belajar | |
| GET | `/api/profile` | Data akun yang sedang login | Ya |
| GET | `/api/saved` | Mentor tersimpan | Ya |
| POST | `/api/saved` | Simpan mentor. Body: `mentorId` | Ya |
| DELETE | `/api/saved/:mentorId` | Batal menyimpan | Ya |
| GET | `/api/todos` | Daftar to-do | Ya |
| POST | `/api/todos` | Tambah to-do. Body: `title` | Ya |
| PATCH | `/api/todos/:id` | Ubah to-do. Body: `title` dan/atau `done` | Ya |
| DELETE | `/api/todos/:id` | Hapus to-do | Ya |
| GET | `/api/bookings` | Daftar booking | Ya |
| POST | `/api/bookings` | Booking mentor. Body: `mentorId`, `startsAt`, `topic` | Ya |
| PATCH | `/api/bookings/:id` | Batalkan booking. Body: `{ "status": "cancelled" }` | Ya |

`startsAt` memakai format ISO dengan zona waktu, misalnya `2027-01-10T10:00:00+07:00`. Satu sesi berdurasi satu jam, dimulai tepat di awal jam, dan paling jauh 90 hari dari sekarang.

Kalau gagal, balasannya berupa `{ "message": "..." }` dengan status 400, 401, 404, 409, atau 500.

## Tabel

| Tabel | Isi |
|---|---|
| `users` | `username` (unik) dan `password` dalam bentuk hash bcrypt |
| `mentors` | Data mentor |
| `articles` | Tips belajar |
| `saved_mentors` | Penghubung `users` dan `mentors` (many-to-many) |
| `todos` | To-do milik setiap user (one-to-many) |
| `bookings` | Permintaan jadwal les, dengan status `pending` atau `cancelled` |

Struktur lengkapnya ada di `src/db/schema.sql`.

## Test

```bash
npm test
```

Test memakai database terpisah dari `TEST_DATABASE_URL`, yang isinya dihapus setiap kali dijalankan.
