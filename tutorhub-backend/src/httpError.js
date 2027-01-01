// Error yang pesannya aman ditampilkan ke pengguna.
export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const MAX_POSTGRES_INT = 2147483647;

export function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1 || id > MAX_POSTGRES_INT) {
    throw new HttpError(400, "ID tidak valid");
  }
  return id;
}
