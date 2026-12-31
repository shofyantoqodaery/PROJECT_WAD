import { Link } from "react-router-dom";
import { ErrorMessage, LoadingMessage } from "@/components/StatusMessage";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { useAuth } from "@/hooks/useAuth";
import { useFetch } from "@/hooks/useFetch";
import { usePageTitle } from "@/hooks/usePageTitle";
import { formatSchedule } from "@/lib/format";

const PREVIEW_LIMIT = 3;

function DashboardCard({ title, count, emptyText, items, to, linkText }) {
  return (
    <Card>
      <CardHeader>
        <h2 className="font-bold">{title}</h2>
        <p className="text-4xl font-extrabold text-primary">{count}</p>
      </CardHeader>
      <CardContent className="flex-grow">
        {items.length === 0 ? (
          <p className="text-sm text-muted-foreground">{emptyText}</p>
        ) : (
          <ul className="divide-y text-sm">{items}</ul>
        )}
      </CardContent>
      <CardFooter>
        <Button asChild variant="outline" size="sm">
          <Link to={to}>{linkText}</Link>
        </Button>
      </CardFooter>
    </Card>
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
      <h1 className="text-2xl font-bold break-words md:text-3xl">Halo, {user.username}</h1>
      <p className="mt-1 mb-8 text-muted-foreground">Ringkasan persiapan belajarmu.</p>

      {isLoading && <LoadingMessage>Memuat dashboard...</LoadingMessage>}
      {!isLoading && error && <ErrorMessage message={error.message} onRetry={retry} />}
      {!isLoading && !error && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <DashboardCard
            title="Booking mendatang"
            count={upcomingBookings.length}
            emptyText="Belum ada jadwal les."
            to={upcomingBookings.length > 0 ? "/booking" : "/mentor"}
            linkText={upcomingBookings.length > 0 ? "Lihat Booking" : "Cari Mentor"}
            items={upcomingBookings.slice(0, PREVIEW_LIMIT).map((item) => (
              <li key={item.id} className="py-2">
                <span className="font-medium">{item.mentorName}</span>
                <span className="block text-muted-foreground">{formatSchedule(item.startsAt)}</span>
              </li>
            ))}
          />
          <DashboardCard
            title="To-do belum selesai"
            count={pendingTodos.length}
            emptyText="Semua tugas sudah beres."
            to="/todo-belajar"
            linkText="Buka To-Do Les"
            items={pendingTodos.slice(0, PREVIEW_LIMIT).map((item) => (
              <li key={item.id} className="truncate py-2">
                {item.title}
              </li>
            ))}
          />
          <DashboardCard
            title="Mentor tersimpan"
            count={saved.savedMentors.length}
            emptyText="Belum ada mentor yang disimpan."
            to={saved.savedMentors.length > 0 ? "/tersimpan" : "/mentor"}
            linkText={saved.savedMentors.length > 0 ? "Lihat Tersimpan" : "Cari Mentor"}
            items={saved.savedMentors.slice(0, PREVIEW_LIMIT).map((mentor) => (
              <li key={mentor.id} className="py-2">
                <Link to={`/mentor/${mentor.id}`} className="font-medium hover:underline">
                  {mentor.name}
                </Link>
                <span className="text-muted-foreground"> · {mentor.subject}</span>
              </li>
            ))}
          />
          <Card className="md:col-span-2 lg:col-span-3">
            <CardContent className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-bold">Counter sesi les</h2>
                <p className="text-sm text-muted-foreground">
                  Pantau jumlah sesi dan target mingguanmu.
                </p>
              </div>
              <Button asChild variant="outline" size="sm">
                <Link to="/counter-sesi">Buka Counter</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </section>
  );
}
