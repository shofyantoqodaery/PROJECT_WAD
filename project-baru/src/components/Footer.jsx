import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-auto bg-gray-900 px-6 py-10 text-white md:px-12">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-8 md:grid-cols-4">
        <div className="md:col-span-1">
          <Link to="/" className="text-2xl font-bold text-white">
            CampusNotes.
          </Link>
        </div>

        <div className="md:col-span-2">
          <p className="text-gray-400 text-sm leading-relaxed">
            Repositori catatan kuliah dan alat bantu belajar untuk membantu
            mahasiswa mengulang materi, menyusun target, dan menjaga fokus.
          </p>
        </div>

        <div className="md:col-span-1">
          <h3 className="text-base font-bold mb-3">Informasi Website</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>
              <Link to="/tentang" className="transition-colors hover:text-white">
                Tentang Aplikasi
              </Link>
            </li>
            <li>
              <Link to="/catatan" className="transition-colors hover:text-white">
                Katalog Catatan
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}