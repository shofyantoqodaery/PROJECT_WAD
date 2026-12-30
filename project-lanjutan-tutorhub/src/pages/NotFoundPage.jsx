import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function NotFoundPage() {
  usePageTitle("Halaman Tidak Ditemukan");
  return (
    <section className="mx-auto max-w-xl px-6 py-20 text-center">
      <Card>
        <CardContent>
          <h1 className="mb-2 text-3xl font-bold">404</h1>
          <p className="mb-6 text-muted-foreground">Halaman yang kamu cari tidak ditemukan.</p>
          <Button asChild>
            <Link to="/">Kembali ke Beranda</Link>
          </Button>
        </CardContent>
      </Card>
    </section>
  );
}
