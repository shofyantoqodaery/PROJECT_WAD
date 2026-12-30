import { useCallback, useMemo } from "react";
import { AuthContext } from "./auth-context";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { apiRequest } from "@/lib/api";

// Menyimpan sesi login (token JWT + data user) dan membagikannya ke semua komponen.
export default function AuthProvider({ children }) {
  const [session, setSession] = useLocalStorage("tutorhub-session", null);
  const token = session?.token ?? null;

  // Memanggil API dengan token. Kalau token ditolak, pengguna otomatis keluar.
  const request = useCallback(
    async (path, options) => {
      try {
        return await apiRequest(path, { ...options, token });
      } catch (err) {
        if (err.status === 401 && token) {
          setSession((current) => (current?.token === token ? null : current));
        }
        throw err;
      }
    },
    [token, setSession]
  );

  const value = useMemo(() => {
    const authenticate = (path) => async (username, password) => {
      setSession(await apiRequest(path, { method: "POST", body: { username, password } }));
    };
    return {
      user: session?.user ?? null,
      token,
      request,
      login: authenticate("/auth/login"),
      register: authenticate("/auth/register"),
      logout: () => setSession(null),
    };
  }, [session, token, request, setSession]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
