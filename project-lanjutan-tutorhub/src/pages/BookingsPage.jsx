import { useState } from "react";
import { Link } from "react-router-dom";
import { ErrorMessage, LoadingMessage } from "@/components/StatusMessage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
import { formatRupiah, formatSchedule } from "@/lib/format";

function getStatus({ status, isUpcoming }) {
  if (status === "cancelled") return { label: "Dibatalkan", variant: "secondary" };
  if (!isUpcoming) return { label: "Sudah lewat", variant: "secondary" };
  return { label: "Menunggu", variant: "accent" };
}

function BookingItem({ booking, onCancel }) {
  const status = getStatus(booking);
  return (
    <Card>
      <CardContent>
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            <h2 className="font-bold">
              <Link to={`/mentor/${booking.mentorId}`} className="hover:underline">
                {booking.mentorName}
              </Link>
            </h2>
            <p className="text-sm font-semibold text-primary">{booking.mentorSubject}</p>
          </div>
          <Badge variant={status.variant}>{status.label}</Badge>
        </div>

        <dl className="mt-4 grid gap-3 text-sm">
          <div>
            <dt className="text-muted-foreground">Jadwal</dt>
            <dd className="font-medium">{formatSchedule(booking.startsAt)}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Tarif (1 jam)</dt>
            <dd className="font-medium">{formatRupiah(booking.ratePerHour)}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Materi</dt>
            <dd className="break-words whitespace-pre-line">{booking.topic}</dd>
          </div>
        </dl>

        {booking.status === "pending" && booking.isUpcoming && (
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
      </CardContent>
    </Card>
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
      <h1 className="mb-6 text-2xl font-bold md:text-3xl">Booking Saya</h1>

      {isLoading && <LoadingMessage>Memuat booking...</LoadingMessage>}
      {error && <ErrorMessage message={error.message} onRetry={reload} />}
      {bookings?.length === 0 && (
        <div className="rounded-xl border bg-card p-10 text-center">
          <p className="mb-4 text-sm text-muted-foreground">
            Belum ada booking. Buka profil mentor untuk memilih jadwal.
          </p>
          <Button asChild>
            <Link to="/mentor">Cari Mentor</Link>
          </Button>
        </div>
      )}
      <div className="grid gap-4">
        {bookings?.map((booking) => (
          <BookingItem key={booking.id} booking={booking} onCancel={setSelected} />
        ))}
      </div>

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
