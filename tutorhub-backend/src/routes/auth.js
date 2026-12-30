import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { config } from "../config.js";
import { pool } from "../db/pool.js";
import { HttpError } from "../httpError.js";

const UNIQUE_VIOLATION = "23505";
const BCRYPT_ROUNDS = 10;

const router = Router();

function readCredentials(body) {
  const { username, password } = body ?? {};
  if (typeof username !== "string" || typeof password !== "string") {
    throw new HttpError(400, "Username dan password wajib diisi");
  }
  // Disimpan huruf kecil supaya "Sari123" dan "sari123" dianggap akun yang sama.
  return { username: username.trim().toLowerCase(), password };
}

function createSession(user) {
  const token = jwt.sign({}, config.jwtSecret, {
    subject: String(user.id),
    expiresIn: config.jwtExpiresIn,
  });
  return { token, user: { id: user.id, username: user.username } };
}

router.post("/register", async (req, res) => {
  const { username, password } = readCredentials(req.body);

  if (!/^[a-z0-9_]{3,20}$/.test(username)) {
    throw new HttpError(
      400,
      "Username harus 3-20 karakter dan hanya berisi huruf, angka, atau garis bawah"
    );
  }
  if (password.length < 8) {
    throw new HttpError(400, "Password minimal 8 karakter");
  }
  // bcrypt mengabaikan byte setelah ke-72.
  if (Buffer.byteLength(password) > 72) {
    throw new HttpError(400, "Password terlalu panjang");
  }

  const hash = await bcrypt.hash(password, BCRYPT_ROUNDS);
  try {
    const { rows } = await pool.query(
      "INSERT INTO users (username, password) VALUES ($1, $2) RETURNING id, username",
      [username, hash]
    );
    res.status(201).json(createSession(rows[0]));
  } catch (err) {
    if (err.code === UNIQUE_VIOLATION) {
      throw new HttpError(409, "Username sudah dipakai");
    }
    throw err;
  }
});

router.post("/login", async (req, res) => {
  const { username, password } = readCredentials(req.body);

  const { rows } = await pool.query(
    "SELECT id, username, password FROM users WHERE username = $1",
    [username]
  );
  const user = rows[0];

  // Pesannya sengaja sama, supaya orang lain tidak bisa menebak username yang terdaftar.
  if (!user || !(await bcrypt.compare(password, user.password))) {
    throw new HttpError(401, "Username atau password salah");
  }
  res.json(createSession(user));
});

export default router;
