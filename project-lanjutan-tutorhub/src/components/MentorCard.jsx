import { StarIcon } from "lucide-react";
import { Link } from "react-router-dom";
import MentorAvatar from "./MentorAvatar";
import SaveButton from "./SaveButton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { formatRupiah } from "@/lib/format";

export default function MentorCard({ mentor, isSaved, onToggleSave }) {
  return (
    <Card>
      <CardContent className="flex-grow">
        <div className="mb-4 flex items-start justify-between gap-3">
          <MentorAvatar mentor={mentor} />
          <SaveButton mentor={mentor} isSaved={isSaved} onToggle={onToggleSave} />
        </div>
        <h2 className="text-lg font-bold">{mentor.name}</h2>
        <p className="text-sm font-semibold text-primary">{mentor.subject}</p>
        <div className="my-3 flex flex-wrap gap-2">
          <Badge variant="accent">
            <StarIcon className="fill-current" /> {mentor.rating}
          </Badge>
          <Badge variant="secondary">{mentor.level}</Badge>
        </div>
        <p className="text-sm text-muted-foreground">{mentor.shortDesc}</p>
      </CardContent>
      <CardFooter className="justify-between gap-2">
        <span className="font-bold">
          {formatRupiah(mentor.ratePerHour)}
          <span className="text-sm font-normal text-muted-foreground"> /jam</span>
        </span>
        <Button asChild size="sm">
          <Link to={`/mentor/${mentor.id}`} aria-label={`Lihat profil ${mentor.name}`}>
            Lihat Profil
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
