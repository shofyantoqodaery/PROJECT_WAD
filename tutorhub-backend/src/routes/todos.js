import { Router } from "express";
import { pool } from "../db/pool.js";
import { HttpError, parseId } from "../httpError.js";

const router = Router();

function readTitle(value) {
  const title = typeof value === "string" ? value.trim() : "";
  if (!title) throw new HttpError(400, "Isi to-do wajib diisi");
  if (title.length > 200) throw new HttpError(400, "Isi to-do maksimal 200 karakter");
  return title;
}

// Semua query memakai user_id, supaya user tidak bisa mengubah to-do milik orang lain.
router.get("/", async (req, res) => {
  const { rows } = await pool.query(
    "SELECT id, title, done FROM todos WHERE user_id = $1 ORDER BY id DESC",
    [req.user.id]
  );
  res.json(rows);
});

router.post("/", async (req, res) => {
  const { rows } = await pool.query(
    "INSERT INTO todos (user_id, title) VALUES ($1, $2) RETURNING id, title, done",
    [req.user.id, readTitle(req.body?.title)]
  );
  res.status(201).json(rows[0]);
});

router.patch("/:id", async (req, res) => {
  const id = parseId(req.params.id);
  const { title, done } = req.body ?? {};
  if (title === undefined && done === undefined) {
    throw new HttpError(400, "Tidak ada data yang diubah");
  }
  if (done !== undefined && typeof done !== "boolean") {
    throw new HttpError(400, "done harus true atau false");
  }

  // COALESCE: kolom yang tidak dikirim tetap memakai nilai lama.
  const { rows } = await pool.query(
    `UPDATE todos
     SET title = COALESCE($1, title), done = COALESCE($2, done)
     WHERE id = $3 AND user_id = $4
     RETURNING id, title, done`,
    [title === undefined ? null : readTitle(title), done ?? null, id, req.user.id]
  );
  if (rows.length === 0) throw new HttpError(404, "To-do tidak ditemukan");
  res.json(rows[0]);
});

router.delete("/:id", async (req, res) => {
  const result = await pool.query("DELETE FROM todos WHERE id = $1 AND user_id = $2", [
    parseId(req.params.id),
    req.user.id,
  ]);
  if (result.rowCount === 0) throw new HttpError(404, "To-do tidak ditemukan");
  res.status(204).end();
});

export default router;
