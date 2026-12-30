import { HttpError } from "../httpError.js";

const INVALID_TEXT = "22021"; // misalnya teks yang berisi karakter NUL

export function notFound(req, res) {
  res.status(404).json({ message: "Endpoint tidak ditemukan" });
}

// Express mengenali error handler dari empat parameternya, jadi next harus tetap ada.
export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);

  if (err instanceof HttpError) {
    return res.status(err.status).json({ message: err.message });
  }
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Format JSON tidak valid" });
  }
  if (err.type === "entity.too.large") {
    return res.status(413).json({ message: "Data yang dikirim terlalu besar" });
  }

  if (err.code === INVALID_TEXT) {
    return res.status(400).json({ message: "Teks berisi karakter yang tidak valid" });
  }

  // Detail error hanya untuk log server, jangan dikirim ke pengguna.
  console.error(err);
  res.status(500).json({ message: "Terjadi kesalahan pada server" });
}
