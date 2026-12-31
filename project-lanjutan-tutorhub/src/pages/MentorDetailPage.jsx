import { useState } from "react";
import { ArrowLeftIcon, CalendarPlusIcon, StarIcon } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import BookingDialog from "@/components/BookingDialog";
import MentorAvatar from "@/components/MentorAvatar";
import SaveButton from "@/components/SaveButton";
import { ErrorMessage, LoadingMessage } from "@/components/StatusMessage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useFetch } from "@/hooks/useFetch";
import { usePageTitle } from "@/hooks/usePageTitle";
import { formatRupiah } from "@/lib/format";

export default function MentorDetailPage({ isSaved, onToggleSave, requireLogin }) {
  const { id } = useParams();
  const { data: mentor, error, isLoading, reload } = useFetch(
    `/mentors/${encodeURIComponent(id)}`
  );
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  usePageTitle(mentor?.name ?? "Detail Mentor");

  // 400 = ID di URL bukan angka, 404 = mentornya tidak ada.
  const isNotFound = error?.status === 404 || error?.status === 400;

  return (
    <section className="mx-auto max-w-3xl px-6 py-10">
      <Button asChild variant="link" className="mb-4 px-0">
        <Link to="/mentor">
          <ArrowLeftIcon /> Kembali ke Katalog Mentor
        </Link>
      </Button>

      {isLoading && <LoadingMessage>Memuat profil mentor...</LoadingMessage>}
      {isNotFound && (
        <Card className="text-center">
          <CardContent>
            <h1 className="text-xl font-bold">Data Mentor Tidak Ditemukan</h1>
          </CardContent>
        </Card>
      )}
      {error && !isNotFound && <ErrorMessage message={error.message} onRetry={reload} />}
      {mentor && (
        <Card>
          <CardContent>
            <div className="mb-5 flex items-start justify-between gap-3">
              <MentorAvatar mentor={mentor} className="size-16 text-xl" />
              <SaveButton
                mentor={mentor}
                isSaved={isSaved(mentor.id)}
                onToggle={onToggleSave}
              />
            </div>
            <h1 className="text-2xl font-bold md:text-3xl">{mentor.name}</h1>
            <p className="mt-1 font-semibold text-primary">{mentor.subject}</p>
            <div className="my-4 flex flex-wrap gap-2">
              <Badge variant="accent">
                <StarIcon className="fill-current" /> {mentor.rating}
              </Badge>
              <Badge variant="secondary">{mentor.level}</Badge>
            </div>
            <p className="mb-6 text-xl font-bold">
              {formatRupiah(mentor.ratePerHour)}
              <span className="text-sm font-normal text-muted-foreground"> /jam</span>
            </p>
            <h2 className="mb-2 font-bold">Tentang mentor</h2>
            <p className="leading-relaxed text-muted-foreground">{mentor.detailDesc}</p>
            <Button
              type="button"
              size="lg"
              className="mt-6 w-full sm:w-auto"
              onClick={() => requireLogin("booking mentor") && setIsBookingOpen(true)}
            >
              <CalendarPlusIcon /> Booking Sesi
            </Button>
            <BookingDialog
              mentor={mentor}
              open={isBookingOpen}
              onOpenChange={setIsBookingOpen}
            />
          </CardContent>
        </Card>
      )}
    </section>
  );
}
