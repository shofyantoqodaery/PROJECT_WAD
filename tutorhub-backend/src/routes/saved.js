import { Router } from "express";
import { pool } from "../db/pool.js";
import { HttpError, parseId } from "../httpError.js";
import { MENTOR_COLUMNS } from "./mentors.js";

const router = Router();

router.get("/", async (req, res) => {
  const { rows } = await pool.query(
    `SELECT ${MENTOR_COLUMNS}
     FROM saved_mentors s
     JOIN mentors m ON m.id = s.mentor_id
     WHERE s.user_id = $1
     ORDER BY s.created_at DESC`,
    [req.user.id]
  );
  res.json(rows);
});

router.post("/", async (req, res) => {
  const mentorId = parseId(req.body?.mentorId);

  const mentor = await pool.query("SELECT 1 FROM mentors WHERE id = $1", [mentorId]);
  if (mentor.rowCount === 0) throw new HttpError(404, "Mentor tidak ditemukan");

  // Menyimpan mentor yang sama dua kali tidak dianggap error.
  await pool.query(
    `INSERT INTO saved_mentors (user_id, mentor_id) VALUES ($1, $2)
     ON CONFLICT DO NOTHING`,
    [req.user.id, mentorId]
  );
  res.status(201).json({ mentorId });
});

router.delete("/:mentorId", async (req, res) => {
  await pool.query("DELETE FROM saved_mentors WHERE user_id = $1 AND mentor_id = $2", [
    req.user.id,
    parseId(req.params.mentorId),
  ]);
  res.status(204).end();
});

export default router;
