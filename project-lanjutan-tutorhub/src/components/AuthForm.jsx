import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import SubjectSketch from "./SubjectSketch";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/useAuth";

// Dipakai bersama oleh halaman login dan register.
export default function AuthForm({ mode }) {
  const isRegister = mode === "register";
  const { user, login, register } = useAuth();
  const location = useLocation();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Berlaku setelah login berhasil, atau saat pengguna yang sudah login membuka halaman ini.
  if (user) return <Navigate to={location.state?.from ?? "/dashboard"} replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      await (isRegister ? register : login)(username, password);
    } catch (err) {
      setError(err.message);
      setIsSubmitting(false);
    }
  };

  return (
    <section className="mx-auto grid max-w-5xl items-center gap-14 px-6 py-12 lg:grid-cols-2">
      <Card className="mx-auto w-full max-w-md">
        <CardHeader>
          <h1 className="text-3xl font-bold">
            {isRegister ? "Buat akun TutorHub" : "Masuk ke TutorHub"}
          </h1>
          <p className="text-muted-foreground">
            {isRegister
              ? "Simpan mentor pilihanmu dan atur persiapan les di satu tempat."
              : "Lanjutkan ke mentor tersimpan dan to-do les kamu."}
          </p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                autoCapitalize="none"
                aria-describedby={isRegister ? "username-hint" : undefined}
                required
              />
              {isRegister && (
                <p id="username-hint" className="text-xs text-muted-foreground">
                  3-20 karakter: huruf, angka, atau garis bawah.
                </p>
              )}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={isRegister ? "new-password" : "current-password"}
                minLength={isRegister ? 8 : undefined}
                aria-describedby={isRegister ? "password-hint" : undefined}
                required
              />
              {isRegister && (
                <p id="password-hint" className="text-xs text-muted-foreground">
                  Minimal 8 karakter.
                </p>
              )}
            </div>

            {error && (
              <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-800">
                {error}
              </p>
            )}

            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Memproses..." : isRegister ? "Daftar" : "Masuk"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            {isRegister ? "Sudah punya akun? " : "Belum punya akun? "}
            <Link
              to={isRegister ? "/login" : "/register"}
              state={location.state}
              className="font-semibold text-primary underline underline-offset-4"
            >
              {isRegister ? "Masuk" : "Daftar"}
            </Link>
          </p>
        </CardContent>
      </Card>
      <div className="sheet hidden rounded-sm border lg:block">
        <SubjectSketch subject={isRegister ? "Kalkulus" : "Basis Data"} animate className="p-4" />
      </div>
    </section>
  );
}
