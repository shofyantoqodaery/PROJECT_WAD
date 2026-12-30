import { Link } from "react-router-dom";
import MentorCard from "@/components/MentorCard";
import { ErrorMessage, LoadingMessage } from "@/components/StatusMessage";
import { Button } from "@/components/ui/button";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function SavedMentorsPage({ saved }) {
  usePageTitle("Mentor Tersimpan");
  const { savedMentors, isLoading, error, reload, toggle } = saved;

  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="mb-6 text-2xl font-bold md:text-3xl">Mentor Tersimpan</h1>

      {isLoading && <LoadingMessage>Memuat mentor tersimpan...</LoadingMessage>}
      {error && <ErrorMessage message={error.message} onRetry={reload} />}
      {!isLoading && !error && savedMentors.length === 0 && (
        <div className="rounded-xl border bg-card p-10 text-center">
          <p className="mb-4 text-sm text-muted-foreground">Belum ada mentor yang disimpan.</p>
          <Button asChild>
            <Link to="/mentor">Jelajahi Mentor</Link>
          </Button>
        </div>
      )}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {savedMentors.map((mentor) => (
          <MentorCard key={mentor.id} mentor={mentor} isSaved onToggleSave={toggle} />
        ))}
      </div>
    </section>
  );
}
