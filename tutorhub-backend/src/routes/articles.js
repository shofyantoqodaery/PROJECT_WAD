import { Router } from "express";
import { pool } from "../db/pool.js";

const router = Router();

router.get("/", async (req, res) => {
  const { rows } = await pool.query(
    "SELECT id, title, category, body FROM articles ORDER BY id"
  );
  res.json(rows);
});

export default router;
