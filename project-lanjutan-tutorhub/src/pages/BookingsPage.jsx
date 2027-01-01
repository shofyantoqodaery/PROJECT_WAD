import { useState } from "react";
import { Link } from "react-router-dom";
import DateBlock from "@/components/DateBlock";
import { ErrorMessage, LoadingMessage } from "@/components/StatusMessage";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAuth } from "@/hooks/useAuth";
import { useFetch } from "@/hooks/useFetch";
import { usePageTitle } from "@/hooks/usePageTitle";
import { formatRupiah, formatSchedule, formatTime } from "@/lib/format";

function getStatus({ status, isUpcoming }) {
  if (status === "cancelled") return "Dibatalkan";
  return isUpcoming ? "Menunggu" : "Sudah lewat";
}

function BookingItem({ booking, onCancel }) {
  const isActive = booking.status === "pending" && booking.isUpcoming;
  return (
    <li className="flex gap-5 py-6 sm:gap-7">
      <DateBlock value={booking.startsAt} />
      <div className="min-w-0 flex-grow">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h2 className="text-xl font-semibold">
            <Link to={`/mentor/${booking.mentorId}`} className="underline-offset-4 hover:underline">
              {booking.mentorName}
            </Link>
          </h2>
          <span
            className={isActive ? "bg-marker px-1.5 font-semibold" : "text-muted-foreground"}
          >
            {getStatus(booking)}
          </span>
        </div>
        <p className="text-muted-foreground">{booking.mentorSubject}</p>
        <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
          <dt className="text-muted-foreground">Jam</dt>
          <dd className="font-semibold">{formatTime(booking.startsAt)}</dd>
          <dt className="text-muted-foreground">Tarif</dt>
          <dd>{formatRupiah(booking.ratePerHour)}</dd>
          <dt className="text-muted-foreground">Materi</dt>
          <dd className="min-w-0 break-words whitespace-pre-line">{booking.topic}</dd>
        </dl>
        {isActive && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="mt-4"
            aria-label={`Batalkan booking ${booking.mentorName}`}
            onClick={() => onCancel(booking)}
          >
            Batalkan
          </Button>
        )}
      </div>
    </li>
  );
}

function CancelContent({ booking, onClose, onCancelled }) {
  const { request } = useAuth();
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCancel = async () => {
    setError("");
    setIsSubmitting(true);
    try {
      const updated = await request(`/bookings/${booking.id}`, {
        method: "PATCH",
        body: { status: "cancelled" },
      });
      onCancelled(updated);
    } catch (err) {
      setError(err.message);
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <DialogHeader>
        <DialogTitle>Batalkan booking ini?</DialogTitle>
        <DialogDescription>
          {booking.mentorName}, {formatSchedule(booking.startsAt)}. Jam ini akan bisa dipesan orang
          lain.
        </DialogDescription>
      </DialogHeader>
      {error && (
        <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-800">
          {error}
        </p>
      )}
      <DialogFooter>
        <Button type="button" variant="outline" onClick={onClose}>
          Kembali
        </Button>
        <Button
          type="button"
          variant="destructive"
          disabled={isSubmitting}
          onClick={handleCancel}
        >
          Ya, batalkan
        </Button>
      </DialogFooter>
    </>
  );
}

export default function BookingsPage() {
  usePageTitle("Booking Saya");
  const { data: bookings, error, isLoading, reload, mutate } = useFetch("/bookings");
  const [selected, setSelected] = useState(null);
  const close = () => setSelected(null);

  return (
    <section className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="mb-6 text-4xl font-bold md:text-5xl">Booking saya</h1>

      {isLoading && <LoadingMessage>Memuat booking...</LoadingMessage>}
      {error && <ErrorMessage message={error.message} onRetry={reload} />}
      {bookings?.length === 0 && (
        <div className="rounded-lg border bg-card p-10 text-center">
          <p className="mb-4 text-muted-foreground">
            Belum ada booking. Buka profil mentor untuk memilih jadwal.
          </p>
          <Button asChild>
            <Link to="/mentor">Cari Mentor</Link>
          </Button>
        </div>
      )}
      {bookings?.length > 0 && (
        <ul className="divide-y border-y">
          {bookings.map((booking) => (
            <BookingItem key={booking.id} booking={booking} onCancel={setSelected} />
          ))}
        </ul>
      )}

      <Dialog open={selected !== null} onOpenChange={(open) => !open && close()}>
        {selected && (
          <DialogContent>
            <CancelContent
              booking={selected}
              onClose={close}
              onCancelled={(updated) => {
                mutate((list) => list.map((b) => (b.id === updated.id ? updated : b)));
                close();
              }}
            />
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
}
