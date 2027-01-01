import { Link } from "react-router-dom";
import HomeHero from "@/components/HomeHero";
import MentorRow from "@/components/MentorRow";
import { ErrorMessage, LoadingMessage } from "@/components/StatusMessage";
import { Button } from "@/components/ui/button";
import { useFetch } from "@/hooks/useFetch";
import { usePageTitle } from "@/hooks/usePageTitle";

const STEPS = [
  {
    to: "/mentor",
    title: "Cari mentor",
    text: "Ketik materinya, bandingkan tarif dan rating, lalu simpan yang cocok.",
  },
  {
    to: "/booking",
    title: "Booking jam les",
    text: "Pilih tanggal dan jam di profil mentor, lalu tulis materi yang mau dibahas.",
  },
  {
    to: "/todo-belajar",
    title: "Siapkan soalnya",
    text: "Catat soal dan pertanyaan di to-do, supaya satu jam les tidak terbuang.",
  },
];

export default function HomePage({ isSaved, onToggleSave }) {
  usePageTitle();
  const { data: mentors, error, isLoading, reload } = useFetch("/mentors");
  const articles = useFetch("/articles");
  const topRated = [...(mentors ?? [])]
    .sort((a, b) => Number(b.rating) - Number(a.rating))
    .slice(0, 3);

  return (
    <>
      <HomeHero mentors={mentors ?? []} />

      <section className="mx-auto max-w-6xl px-6 pt-16">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b pb-4">
          <h2 className="text-3xl font-bold">Rating tertinggi</h2>
          <Button asChild variant="link" className="h-auto px-0 text-base">
            <Link to="/mentor">Lihat semua mentor</Link>
          </Button>
        </div>
        {isLoading && <LoadingMessage>Memuat mentor...</LoadingMessage>}
        {error && (
          <div className="pt-6">
            <ErrorMessage message={error.message} onRetry={reload} />
          </div>
        )}
        <ul className="divide-y">
          {topRated.map((mentor) => (
            <MentorRow
              key={mentor.id}
              mentor={mentor}
              isSaved={isSaved(mentor.id)}
              onToggleSave={onToggleSave}
            />
          ))}
        </ul>
      </section>

      <section className="mt-16 bg-secondary">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <h2 className="text-3xl font-bold">Dari buntu sampai sesi les</h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <li key={step.to} className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="font-display text-5xl leading-none font-bold text-primary"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-xl font-semibold">
                    <Link to={step.to} className="underline-offset-4 hover:underline">
                      {step.title}
                    </Link>
                  </h3>
                  <p className="mt-1 text-muted-foreground">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {articles.data && (
        <section className="mx-auto grid max-w-6xl gap-6 px-6 pt-16 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div>
            <h2 className="text-3xl font-bold">Tips belajar</h2>
            <Button asChild variant="link" className="mt-2 h-auto px-0 text-base">
              <Link to="/tips-api">Baca semua tips</Link>
            </Button>
          </div>
          <ul className="divide-y border-y">
            {articles.data.slice(0, 3).map((article) => (
              <li key={article.id} className="py-5">
                <h3 className="text-xl font-semibold">{article.title}</h3>
                <p className="mt-1 line-clamp-2 max-w-[65ch] text-muted-foreground">
                  {article.body}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
