import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

// Halaman baru selalu dibuka dari atas. Tombol Back (POP) dibiarkan,
// supaya browser mengembalikan posisi scroll sebelumnya.
export default function ScrollToTop() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (navigationType !== "POP") window.scrollTo(0, 0);
  }, [pathname, navigationType]);

  return null;
}
