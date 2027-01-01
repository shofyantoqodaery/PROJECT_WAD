import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-20 bg-foreground text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
        <div>
          <Link to="/" className="font-display text-2xl font-bold">
            TutorHub.
          </Link>
          <p className="mt-3 max-w-[45ch] text-white/75">
            Tempat mahasiswa dan pelajar mencari mentor les privat, mengatur jadwal, dan menyiapkan
            materinya.
          </p>
        </div>
        <nav aria-label="Menu footer">
          <ul className="space-y-2">
            {[
              ["/mentor", "Daftar mentor"],
              ["/tips-api", "Tips belajar"],
              ["/counter-sesi", "Counter sesi"],
              ["/tentang", "Tentang TutorHub"],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="text-white/75 hover:text-white hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="space-y-2 text-white/75">
          <li>halo@tutorhub.id</li>
          <li>0812-XXXX-XXXX</li>
        </ul>
      </div>
    </footer>
  );
}
