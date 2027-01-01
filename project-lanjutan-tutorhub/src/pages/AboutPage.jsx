import { usePageTitle } from "@/hooks/usePageTitle";

const STACK = [
  ["Frontend", "React, Vite, React Router, Tailwind CSS, dan shadcn/ui"],
  ["Backend", "REST API dengan Express"],
  ["Database", "PostgreSQL"],
  ["Login", "JWT, dengan password yang di-hash memakai bcrypt"],
];

export default function AboutPage() {
  usePageTitle("Tentang");
  return (
    <section className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-4xl font-bold md:text-5xl">Tentang TutorHub</h1>
      <p className="mt-5 max-w-[60ch] text-lg leading-relaxed">
        TutorHub adalah prototipe platform pencarian mentor les privat. Siswa dan mahasiswa bisa
        mencari mentor, memesan jadwal, dan menyiapkan materi sebelum sesi belajar.
      </p>
      <h2 className="mt-12 text-2xl font-semibold">Teknologi yang dipakai</h2>
      <dl className="mt-4 divide-y border-y">
        {STACK.map(([name, detail]) => (
          <div key={name} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr]">
            <dt className="font-semibold">{name}</dt>
            <dd className="text-muted-foreground">{detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
