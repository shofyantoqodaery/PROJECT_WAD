import { Link } from "react-router-dom";
import MentorRow from "@/components/MentorRow";
import { ErrorMessage, LoadingMessage } from "@/components/StatusMessage";
import { Button } from "@/components/ui/button";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function SavedMentorsPage({ saved }) {
  usePageTitle("Mentor Tersimpan");
  const { savedMentors, isLoading, error, reload, toggle } = saved;

  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="mb-6 text-4xl font-bold md:text-5xl">Mentor tersimpan</h1>

      {isLoading && <LoadingMessage>Memuat mentor tersimpan...</LoadingMessage>}
      {error && <ErrorMessage message={error.message} onRetry={reload} />}
      {!isLoading && !error && savedMentors.length === 0 && (
        <div className="rounded-lg border bg-card p-10 text-center">
          <p className="mb-4 text-muted-foreground">Belum ada mentor yang disimpan.</p>
          <Button asChild>
            <Link to="/mentor">Jelajahi Mentor</Link>
          </Button>
        </div>
      )}
      {savedMentors.length > 0 && (
        <ul className="divide-y border-y">
          {savedMentors.map((mentor) => (
            <MentorRow key={mentor.id} mentor={mentor} isSaved onToggleSave={toggle} />
          ))}
        </ul>
      )}
    </section>
  );
}
