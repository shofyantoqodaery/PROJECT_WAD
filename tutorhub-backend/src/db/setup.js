// Membuat database (kalau belum ada), tabel, dan data contoh.
// Aman dijalankan berulang kali: data yang sudah ada tidak dihapus.
import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import pg from "pg";
import { seedArticles } from "./seedArticles.js";
import { seedMentors } from "./seedMentors.js";

const DATABASE_NOT_FOUND = "3D000";

async function connect(databaseUrl) {
  const client = new pg.Client({ connectionString: databaseUrl });
  await client.connect();
  return client;
}

async function createDatabase(databaseUrl) {
  const url = new URL(databaseUrl);
  const name = decodeURIComponent(url.pathname.slice(1));
  url.pathname = "/postgres";

  const admin = await connect(url.toString());
  try {
    await admin.query(`CREATE DATABASE ${admin.escapeIdentifier(name)}`);
  } finally {
    await admin.end();
  }
}

async function isEmpty(client, table) {
  const { rowCount } = await client.query(
    `SELECT 1 FROM ${client.escapeIdentifier(table)} LIMIT 1`
  );
  return rowCount === 0;
}

export async function setupDatabase(databaseUrl) {
  let client;
  try {
    client = await connect(databaseUrl);
  } catch (err) {
    if (err.code !== DATABASE_NOT_FOUND) throw err;
    await createDatabase(databaseUrl);
    client = await connect(databaseUrl);
  }

  try {
    const schema = await readFile(new URL("./schema.sql", import.meta.url), "utf8");
    await client.query("BEGIN");
    await client.query(schema);

    if (await isEmpty(client, "mentors")) {
      for (const m of seedMentors) {
        await client.query(
          `INSERT INTO mentors
             (name, subject, level, rate_per_hour, rating, short_desc, detail_desc)
           VALUES ($1, $2, $3, $4, $5, $6, $7)`,
          [m.name, m.subject, m.level, m.ratePerHour, m.rating, m.shortDesc, m.detailDesc]
        );
      }
    }
    if (await isEmpty(client, "articles")) {
      for (const a of seedArticles) {
        await client.query(
          "INSERT INTO articles (title, category, body) VALUES ($1, $2, $3)",
          [a.title, a.category, a.body]
        );
      }
    }
    await client.query("COMMIT");
  } finally {
    await client.end();
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { config } = await import("../config.js");
  try {
    await setupDatabase(config.databaseUrl);
    console.log("Database siap dipakai.");
  } catch (err) {
    console.error("Gagal menyiapkan database:", err.message || err.code);
    process.exitCode = 1;
  }
}
