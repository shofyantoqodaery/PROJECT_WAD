import { BookmarkIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SaveButton({ mentor, isSaved, onToggle }) {
  const text = isSaved ? "Tersimpan" : "Simpan";
  return (
    <Button
      type="button"
      variant={isSaved ? "secondary" : "outline"}
      size="sm"
      aria-label={`${text}: ${mentor.name}`}
      onClick={() => onToggle(mentor)}
    >
      <BookmarkIcon className={isSaved ? "fill-current" : undefined} />
      {text}
    </Button>
  );
}
