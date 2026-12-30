// Test ini memakai database asli dari TEST_DATABASE_URL (bukan DATABASE_URL).
import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";

dotenv.config({ quiet: true });
if (!process.env.TEST_DATABASE_URL) {
  throw new Error("TEST_DATABASE_URL belum diisi di .env");
}
if (process.env.TEST_DATABASE_URL === process.env.DATABASE_URL) {
  throw new Error("TEST_DATABASE_URL harus berbeda dari DATABASE_URL, karena isinya dihapus");
}
process.env.DATABASE_URL = process.env.TEST_DATABASE_URL;
process.env.JWT_SECRET = "rahasia-khusus-test";

const { setupDatabase } = await import("../src/db/setup.js");
const { pool } = await import("../src/db/pool.js");
const { app } = await import("../src/app.js");

let server;
let baseUrl;

before(async () => {
  await setupDatabase(process.env.DATABASE_URL);
  await pool.query("TRUNCATE users RESTART IDENTITY CASCADE");
  await new Promise((resolve) => {
    server = app.listen(0, resolve);
  });
  baseUrl = `http://localhost:${server.address().port}/api`;
});

after(async () => {
  await new Promise((resolve) => server.close(resolve));
  await pool.end();
});

async function api(method, path, { body, token } = {}) {
  const res = await fetch(baseUrl + path, {
    method,
    headers: {
      ...(body !== undefined && { "Content-Type": "application/json" }),
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
  const text = await res.text();
  return { status: res.status, data: text ? JSON.parse(text) : null };
}

async function registerUser(username) {
  const res = await api("POST", "/auth/register", {
    body: { username, password: "password123" },
  });
  assert.equal(res.status, 201);
  return res.data.token;
}

test("register menyimpan hash, bukan password asli", async () => {
  const token = await registerUser("sari123");
  assert.ok(token);
  const { rows } = await pool.query("SELECT password FROM users WHERE username = 'sari123'");
  assert.match(rows[0].password, /^\$2[aby]\$10\$/);
});

test("username harus unik tanpa membedakan huruf besar dan kecil", async () => {
  await registerUser("budi");
  const res = await api("POST", "/auth/register", {
    body: { username: " BUDI ", password: "password123" },
  });
  assert.equal(res.status, 409);
});

test("register menolak data yang tidak valid", async () => {
  const invalid = [
    undefined,
    {},
    { username: "ab", password: "password123" },
    { username: "nama spasi", password: "password123" },
    { username: "valid_1", password: "pendek" },
    { username: "valid_1", password: "a".repeat(73) },
    { username: 123, password: "password123" },
  ];
  for (const body of invalid) {
    assert.equal((await api("POST", "/auth/register", { body })).status, 400);
  }
  assert.equal((await api("POST", "/auth/register", { body: "{rusak" })).status, 400);
});

test("login berhasil, dan gagal dengan pesan yang sama", async () => {
  await registerUser("login_user");
  const ok = await api("POST", "/auth/login", {
    body: { username: "Login_User", password: "password123" },
  });
  assert.equal(ok.status, 200);
  assert.equal(ok.data.user.username, "login_user");
  assert.equal(ok.data.user.password, undefined);

  const wrongPassword = await api("POST", "/auth/login", {
    body: { username: "login_user", password: "salah12345" },
  });
  const unknownUser = await api("POST", "/auth/login", {
    body: { username: "tidak_ada", password: "password123" },
  });
  assert.equal(wrongPassword.status, 401);
  assert.deepEqual(wrongPassword, unknownUser);
});

test("endpoint privat menolak permintaan tanpa token yang sah", async () => {
  const forged = jwt.sign({}, "kunci-lain", { subject: "1" });
  const expired = jwt.sign({}, process.env.JWT_SECRET, { subject: "1", expiresIn: -1 });
  const deletedUser = jwt.sign({}, process.env.JWT_SECRET, { subject: "999999" });

  for (const path of ["/profile", "/saved", "/todos"]) {
    for (const token of [undefined, "ngawur", forged, expired, deletedUser]) {
      assert.equal((await api("GET", path, { token })).status, 401);
    }
  }
});

test("profile menampilkan user yang login tanpa password", async () => {
  const token = await registerUser("profil");
  const { status, data } = await api("GET", "/profile", { token });
  assert.equal(status, 200);
  assert.deepEqual(Object.keys(data).sort(), ["createdAt", "id", "username"]);
  assert.equal(data.username, "profil");
});

test("mentor bisa dicari dan difilter", async () => {
  const count = async (query) => (await api("GET", `/mentors${query}`)).data.length;
  assert.equal(await count(""), 5);
  assert.equal(await count("?q=sql%20"), 1);
  assert.equal(await count("?q=ERD"), 1);
  assert.equal(await count("?q=web%20raka"), 1);
  assert.equal(await count("?q=%25"), 0);
  assert.equal(await count("?q=';DROP TABLE mentors;--"), 0);
  assert.equal(await count("?maxRate=70000"), 3);
  assert.equal(await count("?q=python&maxRate=65000"), 0);
  assert.equal((await api("GET", "/mentors?maxRate=abc")).status, 400);
  assert.equal((await api("GET", "/mentors?q=%00")).status, 400);
});

test("detail mentor", async () => {
  const { data } = await api("GET", "/mentors/1");
  assert.equal(data.name, "Raka Pratama");
  assert.equal(data.ratePerHour, 75000);
  assert.equal((await api("GET", "/mentors/999")).status, 404);
  assert.equal((await api("GET", "/mentors/abc")).status, 400);
  assert.equal((await api("GET", "/mentors/99999999999")).status, 400);
});

test("daftar artikel", async () => {
  const { status, data } = await api("GET", "/articles");
  assert.equal(status, 200);
  assert.equal(data.length, 6);
  assert.deepEqual(Object.keys(data[0]).sort(), ["body", "category", "id", "title"]);
});

test("simpan dan hapus mentor tersimpan", async () => {
  const token = await registerUser("penyimpan");
  const other = await registerUser("orang_lain");

  assert.equal((await api("POST", "/saved", { token, body: { mentorId: 2 } })).status, 201);
  assert.equal((await api("POST", "/saved", { token, body: { mentorId: 2 } })).status, 201);
  assert.equal((await api("POST", "/saved", { token, body: { mentorId: 999 } })).status, 404);
  assert.equal((await api("POST", "/saved", { token })).status, 400);

  const saved = await api("GET", "/saved", { token });
  assert.deepEqual(saved.data.map((m) => m.id), [2]);
  assert.deepEqual((await api("GET", "/saved", { token: other })).data, []);

  assert.equal((await api("DELETE", "/saved/2", { token })).status, 204);
  assert.deepEqual((await api("GET", "/saved", { token })).data, []);
});

test("to-do: tambah, ubah, hapus, dan validasi", async () => {
  const token = await registerUser("rajin");
  const created = await api("POST", "/todos", { token, body: { title: "  Belajar JWT  " } });
  assert.equal(created.status, 201);
  assert.equal(created.data.title, "Belajar JWT");
  assert.equal(created.data.done, false);

  const path = `/todos/${created.data.id}`;
  const updated = await api("PATCH", path, { token, body: { done: true } });
  assert.deepEqual(updated.data, { ...created.data, done: true });

  assert.equal((await api("PATCH", path, { token, body: {} })).status, 400);
  assert.equal((await api("PATCH", path, { token, body: { done: "ya" } })).status, 400);
  assert.equal((await api("POST", "/todos", { token, body: { title: "   " } })).status, 400);
  assert.equal(
    (await api("POST", "/todos", { token, body: { title: "a".repeat(201) } })).status,
    400
  );

  assert.equal((await api("DELETE", path, { token })).status, 204);
  assert.equal((await api("DELETE", path, { token })).status, 404);
});

test("user tidak bisa menyentuh to-do milik user lain", async () => {
  const owner = await registerUser("pemilik");
  const intruder = await registerUser("penyusup");
  const { data } = await api("POST", "/todos", { token: owner, body: { title: "Rahasia" } });

  assert.deepEqual((await api("GET", "/todos", { token: intruder })).data, []);
  const path = `/todos/${data.id}`;
  assert.equal((await api("PATCH", path, { token: intruder, body: { done: true } })).status, 404);
  assert.equal((await api("DELETE", path, { token: intruder })).status, 404);
  assert.deepEqual((await api("GET", "/todos", { token: owner })).data, [data]);
});

test("endpoint yang tidak ada mengembalikan 404 JSON", async () => {
  const res = await api("GET", "/tidak-ada");
  assert.equal(res.status, 404);
  assert.ok(res.data.message);
});
