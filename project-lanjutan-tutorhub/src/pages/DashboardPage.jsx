import { Link } from "react-router-dom";
import DateBlock from "@/components/DateBlock";
import { ErrorMessage, LoadingMessage } from "@/components/StatusMessage";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useFetch } from "@/hooks/useFetch";
import { usePageTitle } from "@/hooks/usePageTitle";
import { formatTime } from "@/lib/format";

const PREVIEW_LIMIT = 4;

function SectionHeading({ title, to, linkText }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b pb-3">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <Link to={to} className="font-semibold text-primary underline-offset-4 hover:underline">
        {linkText}
      </Link>
    </div>
  );
}

export default function DashboardPage({ saved }) {
  usePageTitle("Dashboard");
  const { user } = useAuth();
  const todos = useFetch("/todos");
  const bookings = useFetch("/bookings");
  const isLoading = saved.isLoading || todos.isLoading || bookings.isLoading;
  const error = saved.error ?? todos.error ?? bookings.error;

  const retry = () => {
    saved.reload();
    todos.reload();
    bookings.reload();
  };

  const upcomingBookings = (bookings.data ?? []).filter(
    (item) => item.status === "pending" && item.isUpcoming
  );
  const pendingTodos = (todos.data ?? []).filter((item) => !item.done);

  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-4xl font-bold break-words md:text-5xl">Halo, {user.username}</h1>
      <p className="mt-2 mb-10 text-lg text-muted-foreground">
        {isLoading || error
          ? "Jadwal dan persiapan belajarmu."
          : upcomingBookings.length > 0
            ? `Ada ${upcomingBookings.length} sesi les yang akan datang.`
            : "Belum ada sesi les yang dijadwalkan."}
      </p>

      {isLoading && <LoadingMessage>Memuat dashboard...</LoadingMessage>}
      {!isLoading && error && <ErrorMessage message={error.message} onRetry={retry} />}
      {!isLoading && !error && (
        <div className="grid gap-12 lg:grid-cols-[3fr_2fr] lg:gap-16">
          <section>
            <SectionHeading title="Jadwal les" to="/booking" linkText="Semua booking" />
            {upcomingBookings.length === 0 ? (
              <div className="py-6">
                <p className="mb-4 text-muted-foreground">
                  Buka profil mentor untuk memilih tanggal dan jam.
                </p>
                <Button asChild>
                  <Link to="/mentor">Cari Mentor</Link>
                </Button>
              </div>
            ) : (
              <ul className="divide-y">
                {upcomingBookings.slice(0, PREVIEW_LIMIT).map((item) => (
                  <li key={item.id} className="flex gap-5 py-5">
                    <DateBlock value={item.startsAt} />
                    <div className="min-w-0">
                      <p className="font-display text-xl font-semibold">
                        Jam {formatTime(item.startsAt)}
                      </p>
                      <p className="font-semibold">{item.mentorName}</p>
                      <p className="line-clamp-2 break-words text-muted-foreground">{item.topic}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <div className="grid content-start gap-12">
            <section>
              <SectionHeading title="Persiapan les" to="/todo-belajar" linkText="Buka to-do" />
              {pendingTodos.length === 0 ? (
                <p className="py-4 text-muted-foreground">Tidak ada tugas yang tersisa.</p>
              ) : (
                <>
                  <ul className="divide-y">
                    {pendingTodos.slice(0, PREVIEW_LIMIT).map((item) => (
                      <li key={item.id} className="truncate py-3">
                        {item.title}
                      </li>
                    ))}
                  </ul>
                  {pendingTodos.length > PREVIEW_LIMIT && (
                    <p className="text-muted-foreground">
                      dan {pendingTodos.length - PREVIEW_LIMIT} tugas lain
                    </p>
                  )}
                </>
              )}
            </section>

            <section>
              <SectionHeading title="Mentor tersimpan" to="/tersimpan" linkText="Lihat semua" />
              {saved.savedMentors.length === 0 ? (
                <p className="py-4 text-muted-foreground">
                  Simpan mentor yang cocok supaya mudah dicari lagi.
                </p>
              ) : (
                <ul className="divide-y">
                  {saved.savedMentors.slice(0, PREVIEW_LIMIT).map((mentor) => (
                    <li key={mentor.id} className="py-3">
                      <Link
                        to={`/mentor/${mentor.id}`}
                        className="font-semibold underline-offset-4 hover:underline"
                      >
                        {mentor.name}
                      </Link>
                      <span className="block text-muted-foreground">{mentor.subject}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <p>
              Sudah selesai satu sesi?{" "}
              <Link
                to="/counter-sesi"
                className="font-semibold text-primary underline underline-offset-4"
              >
                Catat di counter
              </Link>
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
