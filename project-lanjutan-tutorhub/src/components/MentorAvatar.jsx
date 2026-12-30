import { getInitials } from "@/lib/format";
import { cn } from "@/lib/utils";

const COLORS = [
  "bg-blue-100 text-blue-800",
  "bg-emerald-100 text-emerald-800",
  "bg-amber-100 text-amber-900",
  "bg-violet-100 text-violet-800",
  "bg-rose-100 text-rose-800",
];

export default function MentorAvatar({ mentor, className }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex size-12 shrink-0 items-center justify-center rounded-full font-bold",
        COLORS[mentor.id % COLORS.length],
        className
      )}
    >
      {getInitials(mentor.name)}
    </div>
  );
}
