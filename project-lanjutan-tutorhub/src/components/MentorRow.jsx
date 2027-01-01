import { StarIcon } from "lucide-react";
import { Link } from "react-router-dom";
import SaveButton from "./SaveButton";
import SubjectSketch from "./SubjectSketch";
import { Button } from "@/components/ui/button";
import { formatRupiah } from "@/lib/format";

// Dipakai di dalam <ul>, satu baris untuk setiap mentor.
export default function MentorRow({ mentor, isSaved, onToggleSave }) {
  return (
    <li className="grid gap-5 py-7 sm:grid-cols-[11rem_1fr] sm:gap-7 lg:grid-cols-[13rem_1fr_auto]">
      <div className="sheet self-start rounded-sm border">
        <SubjectSketch subject={mentor.subject} className="max-sm:mx-auto max-sm:max-w-72" />
      </div>

      <div className="min-w-0">
        <h2 className="text-xl font-semibold">{mentor.subject}</h2>
        <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="font-semibold">{mentor.name}</span>
          <span className="inline-flex items-center gap-1">
            <StarIcon className="size-4 fill-current" aria-hidden="true" />
            <span className="sr-only">Rating</span>
            {mentor.rating}
          </span>
          <span className="text-muted-foreground">{mentor.level}</span>
        </p>
        <p className="mt-3 max-w-[60ch] text-muted-foreground">{mentor.shortDesc}</p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 sm:col-start-2 lg:col-start-3 lg:flex-col lg:items-end lg:justify-start">
        <p className="font-display text-xl font-semibold">
          {formatRupiah(mentor.ratePerHour)}
          <span className="font-sans text-base font-normal text-muted-foreground"> /jam</span>
        </p>
        <div className="flex gap-2">
          <SaveButton mentor={mentor} isSaved={isSaved} onToggle={onToggleSave} />
          <Button asChild size="sm">
            <Link to={`/mentor/${mentor.id}`} aria-label={`Lihat Profil ${mentor.name}`}>
              Lihat Profil
            </Link>
          </Button>
        </div>
      </div>
    </li>
  );
}
