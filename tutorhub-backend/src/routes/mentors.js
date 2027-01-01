import { Router } from "express";
import { pool } from "../db/pool.js";
import { HttpError, parseId } from "../httpError.js";

// Nama kolom database (snake_case) diubah ke gaya JavaScript (camelCase).
export const MENTOR_COLUMNS = `
  m.id, m.name, m.subject, m.level, m.rating,
  m.rate_per_hour AS "ratePerHour",
  m.short_desc AS "shortDesc",
  m.detail_desc AS "detailDesc"`;

const router = Router();

// GET /api/mentors?q=react&maxRate=75000
router.get("/", async (req, res) => {
  const conditions = [];
  const params = [];

  // Setiap kata harus ditemukan, tetapi boleh di kolom yang berbeda.
  const words = String(req.query.q ?? "").trim().split(/\s+/).filter(Boolean);
  for (const word of words.slice(0, 10)) {
    params.push(word);
    conditions.push(
      `position(lower($${params.length}) in
         lower(concat_ws(' ', m.name, m.subject, m.level, m.short_desc, m.detail_desc))) > 0`
    );
  }

  if (req.query.maxRate) {
    const maxRate = Number(req.query.maxRate);
    if (!Number.isFinite(maxRate)) throw new HttpError(400, "maxRate harus berupa angka");
    params.push(maxRate);
    conditions.push(`m.rate_per_hour <= $${params.length}::numeric`);
  }

  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const { rows } = await pool.query(
    `SELECT ${MENTOR_COLUMNS} FROM mentors m ${where} ORDER BY m.id`,
    params
  );
  res.json(rows);
});

router.get("/:id", async (req, res) => {
  const { rows } = await pool.query(
    `SELECT ${MENTOR_COLUMNS} FROM mentors m WHERE m.id = $1`,
    [parseId(req.params.id)]
  );
  if (rows.length === 0) throw new HttpError(404, "Mentor tidak ditemukan");
  res.json(rows[0]);
});

export default router;
