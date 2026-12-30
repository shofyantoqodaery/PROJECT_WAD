import pg from "pg";
import { config } from "../config.js";

export const pool = new pg.Pool({ connectionString: config.databaseUrl });

// Tanpa ini, koneksi idle yang terputus akan mematikan seluruh server.
pool.on("error", (err) => console.error("Koneksi database terputus:", err.message));
