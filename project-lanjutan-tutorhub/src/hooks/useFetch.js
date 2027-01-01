import { useCallback, useEffect, useState } from "react";
import { useAuth } from "./useAuth";

const EMPTY = { key: null, data: null, error: null };

/**
 * Mengambil data dari API setiap kali `path` berubah.
 * - path null: tidak mengambil apa pun (misalnya saat pengguna belum login).
 * - keepPrevious: data lama tetap tampil selama data baru dimuat.
 */
export function useFetch(path, { keepPrevious = false } = {}) {
  const { token, request } = useAuth();
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(EMPTY);

  // Token ikut jadi kunci, supaya data satu akun tidak pernah tampil di akun lain.
  const key = path === null ? null : `${token}|${path}|${attempt}`;

  useEffect(() => {
    if (path === null) return;
    let ignore = false;

    request(path)
      .then((data) => !ignore && setResult({ key, data, error: null }))
      .catch((error) => !ignore && setResult({ key, data: null, error }));

    // Balasan dari permintaan lama diabaikan kalau path sudah berganti.
    return () => {
      ignore = true;
    };
  }, [key, path, request]);

  const reload = useCallback(() => setAttempt((n) => n + 1), []);

  // Mengubah data di layar tanpa mengambil ulang dari server.
  const mutate = useCallback(
    (update) =>
      setResult((prev) => (prev.data === null ? prev : { ...prev, data: update(prev.data) })),
    []
  );

  const isCurrent = key !== null && result.key === key;
  return {
    data: isCurrent || (keepPrevious && key !== null) ? result.data : null,
    error: isCurrent ? result.error : null,
    isLoading: key !== null && !isCurrent,
    reload,
    mutate,
  };
}
