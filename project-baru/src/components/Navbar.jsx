import { NavLink, Link } from "react-router-dom";

export default function Navbar({ bookmarkCount }) {
  const navClass = ({ isActive }) =>
    isActive
      ? "rounded-md bg-blue-50 px-3 py-2 font-semibold text-blue-700"
      : "rounded-md px-3 py-2 font-medium text-gray-600 transition-colors hover:bg-gray-50 hover:text-blue-700";

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 px-4 py-4 shadow-sm backdrop-blur sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        <Link
          to="/"
          className="shrink-0 text-2xl font-bold tracking-tight text-blue-700"
        >
          CampusNotes.
        </Link>

        <nav aria-label="Navigasi utama" className="w-full overflow-x-auto sm:w-auto">
          <ul className="flex min-w-max items-center justify-center gap-1 text-sm">
            <li><NavLink to="/" end className={navClass}>Beranda</NavLink></li>
            <li><NavLink to="/catatan" className={navClass}>Katalog</NavLink></li>
            <li><NavLink to="/favorit" className={navClass}>Favorit ({bookmarkCount})</NavLink></li>
            <li><NavLink to="/planner" className={navClass}>To-Do Belajar</NavLink></li>
            <li><NavLink to="/fokus" className={navClass}>Fokus</NavLink></li>
            <li><NavLink to="/referensi" className={navClass}>Referensi</NavLink></li>
            <li><NavLink to="/tentang" className={navClass}>Tentang</NavLink></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}