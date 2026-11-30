import { Link, NavLink } from "react-router-dom";

export default function Navbar({ savedCount }) {
  const navLinkClass = ({ isActive }) =>
    isActive
      ? "font-semibold text-blue-700 border-b-2 border-blue-700 pb-1"
      : "font-medium text-gray-600 hover:text-blue-700 transition-colors";

  return (
    <header className="bg-white px-6 md:px-12 py-4 shadow-sm sticky top-0 z-40">
      <div className="max-w-6xl mx-auto flex flex-wrap justify-between items-center gap-4">
        <Link to="/" className="text-2xl font-bold text-blue-700">
          TutorHub.
        </Link>

        <nav>
          <ul className="flex flex-wrap items-center gap-4 md:gap-6 text-xs sm:text-sm">
            <li>
              <NavLink to="/" className={navLinkClass}>
                Beranda
              </NavLink>
            </li>
            <li>
              <NavLink to="/mentor" className={navLinkClass}>
                Mentor
              </NavLink>
            </li>
            <li>
              <NavLink to="/tersimpan" className={navLinkClass}>
                Tersimpan ({savedCount})
              </NavLink>
            </li>
            <li>
              <NavLink to="/todo-belajar" className={navLinkClass}>
                To-Do Les
              </NavLink>
            </li>
            <li>
              <NavLink to="/counter-sesi" className={navLinkClass}>
                Counter Sesi
              </NavLink>
            </li>
            <li>
              <NavLink to="/tips-api" className={navLinkClass}>
                Tips API
              </NavLink>
            </li>
            <li>
              <NavLink to="/tentang" className={navLinkClass}>
                Tentang
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}