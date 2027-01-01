import { useState } from "react";
import { MenuIcon, XIcon } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";

const navLinkClass = ({ isActive }) =>
  cn(
    "inline-block px-1.5 py-1 font-medium",
    isActive
      ? "marked text-foreground"
      : "text-muted-foreground hover:text-foreground hover:underline hover:underline-offset-4"
  );

export default function Navbar({ savedCount }) {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  const links = [
    { to: "/", label: "Beranda" },
    { to: "/mentor", label: "Mentor" },
    ...(user
      ? [
          { to: "/dashboard", label: "Dashboard" },
          { to: "/booking", label: "Booking" },
          { to: "/tersimpan", label: `Tersimpan (${savedCount})` },
          { to: "/todo-belajar", label: "To-Do Les" },
        ]
      : []),
    { to: "/tips-api", label: "Tips Belajar" },
    // Saat login menunya sudah panjang. Link Tentang tetap ada di footer.
    ...(user ? [] : [{ to: "/tentang", label: "Tentang" }]),
  ];

  return (
    <header className="sticky top-0 z-40 border-b bg-card">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 px-6 py-3">
        <Link to="/" onClick={close} className="font-display text-2xl font-bold text-primary">
          TutorHub.
        </Link>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="xl:hidden"
          aria-expanded={isOpen}
          aria-controls="menu-utama"
          aria-label={isOpen ? "Tutup menu" : "Buka menu"}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {isOpen ? <XIcon /> : <MenuIcon />}
        </Button>

        <nav
          id="menu-utama"
          aria-label="Menu utama"
          className={cn(
            "w-full flex-col gap-3 pt-3 xl:flex xl:w-auto xl:flex-row xl:items-center xl:pt-0",
            isOpen ? "flex" : "hidden"
          )}
        >
          <ul className="flex flex-col gap-2 xl:flex-row xl:items-center xl:gap-3">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} end={link.to === "/"} onClick={close} className={navLinkClass}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex gap-2 border-t pt-3 pb-1 xl:border-t-0 xl:border-l xl:py-0 xl:pl-3">
            {user ? (
              <>
                <Button asChild variant="outline" size="sm" className="min-w-0">
                  <Link to="/profile" onClick={close}>
                    <span className="max-w-32 truncate">{user.username}</span>
                  </Link>
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    close();
                    logout();
                  }}
                >
                  Keluar
                </Button>
              </>
            ) : (
              <>
                <Button asChild variant="outline" size="sm">
                  <Link to="/login" onClick={close}>
                    Masuk
                  </Link>
                </Button>
                <Button asChild size="sm">
                  <Link to="/register" onClick={close}>
                    Daftar
                  </Link>
                </Button>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
