import jwt from "jsonwebtoken";
import { config } from "../config.js";
import { pool } from "../db/pool.js";
import { HttpError } from "../httpError.js";

// Membaca header "Authorization: Bearer <token>", lalu mengisi req.user.
export async function requireAuth(req, res, next) {
  const [scheme, token] = (req.headers.authorization || "").split(" ");
  if (scheme !== "Bearer" || !token) {
    throw new HttpError(401, "Silakan login terlebih dahulu");
  }

  let payload;
  try {
    payload = jwt.verify(token, config.jwtSecret, { algorithms: ["HS256"] });
  } catch {
    throw new HttpError(401, "Sesi berakhir, silakan login lagi");
  }

  // Token bisa saja masih berlaku padahal akunnya sudah dihapus.
  const { rows } = await pool.query(
    `SELECT id, username, created_at AS "createdAt" FROM users WHERE id = $1`,
    [payload.sub]
  );
  if (rows.length === 0) {
    throw new HttpError(401, "Akun tidak ditemukan, silakan login lagi");
  }

  req.user = rows[0];
  next();
}
