import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/useAuth";
import { formatRupiah, formatSchedule } from "@/lib/format";
import { formatHour, getAvailableHours, getDateRange, toSchedule } from "@/lib/schedule";

function BookingForm({ mentor, onBooked }) {
  const { request } = useAuth();
  const [date, setDate] = useState("");
  const [hour, setHour] = useState("");
  const [topic, setTopic] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { min, max } = getDateRange();
  const hours = getAvailableHours(date);

  const handleDate = (e) => {
    setDate(e.target.value);
    setHour(""); // jam yang tersedia bisa berbeda di tanggal lain
  };

  const handleHour = (value) => {
    setHour(value);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!hour) {
      setError("Pilih jam mulai terlebih dahulu");
      return;
    }
    setError("");
    setIsSubmitting(true);
    try {
      const booking = await request("/bookings", {
        method: "POST",
        body: { mentorId: mentor.id, startsAt: toSchedule(date, hour).toISOString(), topic },
      });
      onBooked(booking);
    } catch (err) {
      setError(err.message);
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <DialogHeader>
        <DialogTitle>Booking {mentor.name}</DialogTitle>
        <DialogDescription>
          Satu sesi berdurasi 1 jam dengan tarif {formatRupiah(mentor.ratePerHour)}.
        </DialogDescription>
      </DialogHeader>

      <form onSubmit={handleSubmit} className="grid gap-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="grid gap-2">
            <Label htmlFor="booking-date">Tanggal</Label>
            <Input
              id="booking-date"
              type="date"
              min={min}
              max={max}
              value={date}
              onChange={handleDate}
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="booking-hour">Jam mulai</Label>
            <Select value={hour} onValueChange={handleHour} disabled={hours.length === 0}>
              <SelectTrigger id="booking-hour" className="w-full">
                <SelectValue placeholder={date ? "Pilih jam" : "Pilih tanggal dulu"} />
              </SelectTrigger>
              <SelectContent>
                {hours.map((item) => (
                  <SelectItem key={item} value={String(item)}>
                    {formatHour(item)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        {date && hours.length === 0 && (
          <p className="text-sm text-muted-foreground">
            Tidak ada jam tersisa di tanggal ini. Pilih tanggal lain.
          </p>
        )}

        <div className="grid gap-2">
          <Label htmlFor="booking-topic">Materi yang ingin dibahas</Label>
          <Textarea
            id="booking-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            maxLength={300}
            placeholder="Contoh: Bingung cara kerja useEffect dan fetching data"
            required
          />
        </div>

        {error && (
          <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-800">
            {error}
          </p>
        )}

        <DialogFooter>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Mengirim..." : "Kirim Booking"}
          </Button>
        </DialogFooter>
      </form>
    </>
  );
}

function BookingSuccess({ booking, onClose }) {
  return (
    <>
      <DialogHeader>
        <DialogTitle>Booking terkirim</DialogTitle>
        <DialogDescription>
          {booking.mentorName}, {formatSchedule(booking.startsAt)}. Statusnya sekarang: Menunggu.
        </DialogDescription>
      </DialogHeader>
      <DialogFooter>
        <Button type="button" variant="outline" onClick={onClose}>
          Tutup
        </Button>
        <Button asChild>
          <Link to="/booking">Lihat Booking</Link>
        </Button>
      </DialogFooter>
    </>
  );
}

// Isi dialog dilepas saat ditutup, jadi form selalu kosong ketika dibuka lagi.
function BookingContent({ mentor, onClose }) {
  const [booking, setBooking] = useState(null);
  return booking ? (
    <BookingSuccess booking={booking} onClose={onClose} />
  ) : (
    <BookingForm mentor={mentor} onBooked={setBooking} />
  );
}

export default function BookingDialog({ mentor, open, onOpenChange }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <BookingContent mentor={mentor} onClose={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
