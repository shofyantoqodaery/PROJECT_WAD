import { useState } from "react";
import { ArrowLeftIcon, CalendarPlusIcon, StarIcon } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import BookingDialog from "@/components/BookingDialog";
import SaveButton from "@/components/SaveButton";
import { ErrorMessage, LoadingMessage } from "@/components/StatusMessage";
import SubjectSketch from "@/components/SubjectSketch";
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
    <section className="mx-auto max-w-6xl px-6 py-8">
      <Button asChild variant="link" className="mb-4 px-0">
        <Link to="/mentor">
          <ArrowLeftIcon /> Kembali ke Katalog Mentor
        </Link>
      </Button>

      {isLoading && <LoadingMessage>Memuat profil mentor...</LoadingMessage>}
      {isNotFound && (
        <div className="py-10">
          <h1 className="text-3xl font-bold">Data Mentor Tidak Ditemukan</h1>
          <p className="mt-2 text-muted-foreground">
            Mentor ini mungkin sudah tidak terdaftar. Pilih mentor lain dari katalog.
          </p>
        </div>
      )}
      {error && !isNotFound && <ErrorMessage message={error.message} onRetry={reload} />}
      {mentor && (
        <div className="grid gap-x-14 gap-y-8 lg:grid-cols-[1fr_20rem] lg:grid-rows-[auto_1fr]">
          <div>
            <div className="sheet rounded-sm border">
              <SubjectSketch subject={mentor.subject} animate className="mx-auto max-w-lg p-3" />
            </div>
            <h1 className="mt-7 text-4xl font-bold md:text-5xl">{mentor.name}</h1>
            <p className="mt-2 text-xl font-semibold text-primary">{mentor.subject}</p>
          </div>

          <aside className="lg:row-span-2">
            <Card className="lg:sticky lg:top-24">
              <CardContent>
                <p className="font-display text-3xl font-bold">
                  {formatRupiah(mentor.ratePerHour)}
                  <span className="font-sans text-base font-normal text-muted-foreground">
                    {" "}
                    /jam
                  </span>
                </p>
                <dl className="my-5 divide-y border-y">
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-muted-foreground">Rating</dt>
                    <dd className="inline-flex items-center gap-1 font-semibold">
                      <StarIcon className="size-4 fill-current" aria-hidden="true" />
                      {mentor.rating}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-muted-foreground">Jenjang</dt>
                    <dd className="text-right font-semibold">{mentor.level}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-muted-foreground">Durasi sesi</dt>
                    <dd className="font-semibold">1 jam</dd>
                  </div>
                </dl>
                <div className="grid gap-2">
                  <Button
                    type="button"
                    size="lg"
                    onClick={() => requireLogin("booking mentor") && setIsBookingOpen(true)}
                  >
                    <CalendarPlusIcon aria-hidden="true" /> Booking Sesi
                  </Button>
                  <SaveButton
                    mentor={mentor}
                    isSaved={isSaved(mentor.id)}
                    onToggle={onToggleSave}
                  />
                </div>
              </CardContent>
            </Card>
            <BookingDialog
              mentor={mentor}
              open={isBookingOpen}
              onOpenChange={setIsBookingOpen}
            />
          </aside>

          <div>
            <h2 className="text-2xl font-semibold">Yang akan kamu pelajari</h2>
            <p className="mt-3 max-w-[62ch] text-lg leading-relaxed">{mentor.detailDesc}</p>
            <p className="mt-3 max-w-[62ch] text-lg leading-relaxed text-muted-foreground">
              {mentor.shortDesc}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
