import { Router } from "express";
import { pool } from "../db/pool.js";
import { HttpError, parseId } from "../httpError.js";

const UNIQUE_VIOLATION = "23505";
const MAX_TOPIC = 300;
const MAX_DAYS_AHEAD = 90;
const HOUR_MS = 60 * 60 * 1000;

// Format waktu wajib menyertakan zona, misalnya 2027-01-10T03:00:00.000Z
const ISO_WITH_ZONE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2})$/;

const BOOKING_COLUMNS = `
  b.id, b.topic, b.status,
  b.starts_at AS "startsAt",
  b.starts_at > now() AS "isUpcoming",
  b.mentor_id AS "mentorId",
  m.name AS "mentorName",
  m.subject AS "mentorSubject",
  m.rate_per_hour AS "ratePerHour"`;

const router = Router();

function readStartsAt(value) {
  const date = new Date(
    typeof value === "string" && ISO_WITH_ZONE.test(value) ? value : NaN
  );
  const time = date.getTime();
  if (Number.isNaN(time)) throw new HttpError(400, "Tanggal dan jam wajib diisi");
  if (time % HOUR_MS !== 0) {
    throw new HttpError(400, "Sesi harus dimulai tepat di awal jam, misalnya 10.00");
  }
  if (time <= Date.now()) throw new HttpError(400, "Pilih jadwal yang belum lewat");
  if (time > Date.now() + MAX_DAYS_AHEAD * 24 * HOUR_MS) {
    throw new HttpError(400, `Jadwal maksimal ${MAX_DAYS_AHEAD} hari dari sekarang`);
  }
  return date;
}

function readTopic(value) {
  const topic = typeof value === "string" ? value.trim() : "";
  if (!topic) throw new HttpError(400, "Materi yang ingin dibahas wajib diisi");
  if (topic.length > MAX_TOPIC) {
    throw new HttpError(400, `Materi maksimal ${MAX_TOPIC} karakter`);
  }
  return topic;
}

async function findBooking(id, userId) {
  const { rows } = await pool.query(
    `SELECT ${BOOKING_COLUMNS}
     FROM bookings b JOIN mentors m ON m.id = b.mentor_id
     WHERE b.id = $1 AND b.user_id = $2`,
    [id, userId]
  );
  if (rows.length === 0) throw new HttpError(404, "Booking tidak ditemukan");
  return rows[0];
}

// Jadwal aktif yang paling dekat tampil dulu, lalu riwayat dari yang terbaru.
router.get("/", async (req, res) => {
  const active = "(b.status = 'pending' AND b.starts_at > now())";
  const { rows } = await pool.query(
    `SELECT ${BOOKING_COLUMNS}
     FROM bookings b JOIN mentors m ON m.id = b.mentor_id
     WHERE b.user_id = $1
     ORDER BY ${active} DESC,
              CASE WHEN ${active} THEN b.starts_at END ASC,
              b.starts_at DESC, b.id DESC`,
    [req.user.id]
  );
  res.json(rows);
});

router.post("/", async (req, res) => {
  const mentorId = parseId(req.body?.mentorId);
  const startsAt = readStartsAt(req.body?.startsAt);
  const topic = readTopic(req.body?.topic);

  const mentor = await pool.query("SELECT 1 FROM mentors WHERE id = $1", [mentorId]);
  if (mentor.rowCount === 0) throw new HttpError(404, "Mentor tidak ditemukan");

  try {
    const { rows } = await pool.query(
      `INSERT INTO bookings (user_id, mentor_id, starts_at, topic)
       VALUES ($1, $2, $3, $4) RETURNING id`,
      [req.user.id, mentorId, startsAt, topic]
    );
    res.status(201).json(await findBooking(rows[0].id, req.user.id));
  } catch (err) {
    if (err.code !== UNIQUE_VIOLATION) throw err;
    throw new HttpError(
      409,
      err.constraint === "bookings_user_slot_idx"
        ? "Kamu sudah punya booking di jam itu"
        : "Jadwal ini sudah dipesan. Pilih jam lain."
    );
  }
});

// Satu-satunya perubahan yang boleh dilakukan pengguna adalah membatalkan.
router.patch("/:id", async (req, res) => {
  const id = parseId(req.params.id);
  if (req.body?.status !== "cancelled") {
    throw new HttpError(400, "Booking hanya bisa dibatalkan");
  }

  const { rowCount } = await pool.query(
    `UPDATE bookings SET status = 'cancelled'
     WHERE id = $1 AND user_id = $2 AND status = 'pending' AND starts_at > now()`,
    [id, req.user.id]
  );
  const booking = await findBooking(id, req.user.id);
  if (rowCount === 0) {
    throw new HttpError(409, "Booking ini sudah dibatalkan atau jadwalnya sudah lewat");
  }
  res.json(booking);
});

export default router;
