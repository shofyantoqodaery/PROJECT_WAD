import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function NotFoundPage() {
  usePageTitle("Halaman Tidak Ditemukan");
  return (
    <section className="mx-auto max-w-3xl px-6 py-20">
      <h1 className="text-4xl font-bold md:text-5xl">Halaman ini tidak ada</h1>
      <p className="mt-3 mb-7 text-lg text-muted-foreground">
        Alamatnya mungkin salah ketik (404). Mulai lagi dari beranda atau langsung cari mentor.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button asChild>
          <Link to="/">Kembali ke Beranda</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/mentor">Cari Mentor</Link>
        </Button>
      </div>
    </section>
  );
}
