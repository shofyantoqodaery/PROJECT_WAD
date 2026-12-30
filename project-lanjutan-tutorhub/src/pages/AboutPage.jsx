import { Card, CardContent } from "@/components/ui/card";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function AboutPage() {
  usePageTitle("Tentang");
  return (
    <section className="mx-auto max-w-3xl px-6 py-12">
      <Card>
        <CardContent>
          <h1 className="mb-3 text-2xl font-bold">Tentang TutorHub</h1>
          <p className="mb-4 leading-relaxed text-muted-foreground">
            TutorHub adalah prototipe platform pencarian mentor les privat. Siswa dan mahasiswa
            bisa mencari mentor, menyimpan pilihan, dan menyiapkan materi sebelum sesi belajar.
          </p>
          <h2 className="mb-2 font-bold">Teknologi yang dipakai</h2>
          <ul className="list-inside list-disc space-y-1 text-muted-foreground">
            <li>Frontend: React, Vite, React Router, Tailwind CSS, dan shadcn/ui</li>
            <li>Backend: REST API dengan Express</li>
            <li>Database: PostgreSQL</li>
            <li>Login: JWT, dengan password yang di-hash memakai bcrypt</li>
          </ul>
        </CardContent>
      </Card>
    </section>
  );
}
