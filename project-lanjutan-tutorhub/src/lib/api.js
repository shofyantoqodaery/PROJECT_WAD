const API_URL = import.meta.env.VITE_API_URL ?? "";
const SERVER_DOWN =
  "Tidak bisa terhubung ke server. Pastikan backend sudah berjalan, lalu coba lagi.";

export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export async function apiRequest(path, { method = "GET", body, token } = {}) {
  let res;
  try {
    res = await fetch(`${API_URL}/api${path}`, {
      method,
      headers: {
        ...(body !== undefined && { "Content-Type": "application/json" }),
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError(0, SERVER_DOWN);
  }

  if (res.status === 204) return null;

  // Balasan yang bukan JSON berarti bukan dari API kita, misalnya proxy saat backend mati.
  const data = await res.json().catch(() => null);
  if (data === null) throw new ApiError(res.status, SERVER_DOWN);
  if (!res.ok) throw new ApiError(res.status, data.message ?? "Terjadi kesalahan");
  return data;
}
