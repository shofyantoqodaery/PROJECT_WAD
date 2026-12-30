import { BookmarkIcon, LightbulbIcon, ListChecksIcon } from "lucide-react";
import { Link } from "react-router-dom";
import MentorCard from "@/components/MentorCard";
import { ErrorMessage, LoadingMessage } from "@/components/StatusMessage";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/hooks/useAuth";
import { useFetch } from "@/hooks/useFetch";
import { usePageTitle } from "@/hooks/usePageTitle";

const FEATURES = [
  {
    to: "/tersimpan",
    icon: BookmarkIcon,
    title: "Simpan mentor",
    text: "Kumpulkan mentor yang cocok dan bandingkan kapan saja.",
  },
  {
    to: "/todo-belajar",
    icon: ListChecksIcon,
    title: "Siapkan materi les",
    text: "Catat soal dan pertanyaan sebelum sesi dimulai.",
  },
  {
    to: "/tips-api",
    icon: LightbulbIcon,
    title: "Baca tips belajar",
    text: "Cara singkat supaya waktu belajarmu lebih efektif.",
  },
];

export default function HomePage({ isSaved, onToggleSave }) {
  usePageTitle();
  const { user } = useAuth();
  const { data: mentors, error, isLoading, reload } = useFetch("/mentors");
  const featured = [...(mentors ?? [])]
    .sort((a, b) => Number(b.rating) - Number(a.rating))
    .slice(0, 3);

  return (
    <div>
      <section className="bg-accent px-6 py-16 text-center md:py-24">
        <h1 className="mx-auto mb-4 max-w-3xl text-3xl font-bold text-balance md:text-5xl">
          Belajar Lebih Terarah dengan Mentor Pilihan
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-base text-muted-foreground md:text-lg">
          Temukan mentor les privat untuk pemrograman, basis data, matematika, dan mata kuliah
          dasar.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild size="lg">
            <Link to="/mentor">Cari Mentor</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to={user ? "/dashboard" : "/register"}>
              {user ? "Buka Dashboard" : "Buat Akun"}
            </Link>
          </Button>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pt-12">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-2xl font-bold">Mentor dengan rating tertinggi</h2>
          <Button asChild variant="link" className="px-0">
            <Link to="/mentor">Lihat semua mentor</Link>
          </Button>
        </div>
        {isLoading && <LoadingMessage>Memuat mentor...</LoadingMessage>}
        {error && <ErrorMessage message={error.message} onRetry={reload} />}
        {mentors && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((mentor) => (
              <MentorCard
                key={mentor.id}
                mentor={mentor}
                isSaved={isSaved(mentor.id)}
                onToggleSave={onToggleSave}
              />
            ))}
          </div>
        )}
      </section>

      <section className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-6 py-12 md:grid-cols-3">
        {FEATURES.map(({ to, icon: Icon, title, text }) => (
          <Link key={to} to={to} className="group rounded-xl">
            <Card className="h-full transition-colors group-hover:border-primary">
              <CardContent>
                <Icon className="mb-3 size-6 text-primary" aria-hidden="true" />
                <h2 className="text-lg font-bold">{title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{text}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </section>
    </div>
  );
}
