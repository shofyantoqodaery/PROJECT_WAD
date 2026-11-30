import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white px-6 md:px-12 py-12 mt-16">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
        <div className="md:col-span-1">
          <Link to="/" className="text-2xl font-bold text-white">
            TutorHub.
          </Link>
        </div>

        <div className="md:col-span-2">
          <p className="text-gray-400 text-sm leading-relaxed">
            Platform pencarian mentor les privat untuk membantu mahasiswa dan pelajar memahami materi secara terarah, fleksibel, dan bertahap.
          </p>
        </div>

        <div className="md:col-span-1">
          <h3 className="text-base font-bold mb-3">Informasi Website</h3>
          <ul className="text-sm text-gray-400 space-y-2">
            <li>Email: halo@tutorhub.id</li>
            <li>Telepon: 0812-XXXX-XXXX</li>
            <li>
              <Link to="/mentor" className="hover:text-white transition-colors">
                Daftar Mentor
              </Link>
            </li>
            <li>
              <Link to="/tentang" className="hover:text-white transition-colors">
                Tentang TutorHub
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}