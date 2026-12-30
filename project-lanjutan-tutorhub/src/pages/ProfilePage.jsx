import { ErrorMessage, LoadingMessage } from "@/components/StatusMessage";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/hooks/useAuth";
import { useFetch } from "@/hooks/useFetch";
import { usePageTitle } from "@/hooks/usePageTitle";

const formatDate = (value) =>
  new Date(value).toLocaleDateString("id-ID", { dateStyle: "long" });

export default function ProfilePage({ savedCount }) {
  usePageTitle("Profil");
  const { logout } = useAuth();
  const { data: profile, error, isLoading, reload } = useFetch("/profile");

  return (
    <section className="mx-auto max-w-xl px-6 py-10">
      <h1 className="mb-6 text-2xl font-bold md:text-3xl">Profil Saya</h1>

      {isLoading && <LoadingMessage>Memuat profil...</LoadingMessage>}
      {error && <ErrorMessage message={error.message} onRetry={reload} />}
      {profile && (
        <Card>
          <CardContent>
            <dl className="divide-y text-sm">
              {[
                ["Username", profile.username],
                ["Bergabung sejak", formatDate(profile.createdAt)],
                ["Mentor tersimpan", savedCount],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 py-3">
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="min-w-0 font-semibold break-words">{value}</dd>
                </div>
              ))}
            </dl>
            <Button variant="outline" className="mt-4" onClick={logout}>
              Keluar dari akun
            </Button>
          </CardContent>
        </Card>
      )}
    </section>
  );
}
