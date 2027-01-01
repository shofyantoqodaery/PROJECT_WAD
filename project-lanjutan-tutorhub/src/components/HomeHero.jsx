import { useState } from "react";
import { SearchIcon } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import SubjectSketch from "./SubjectSketch";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatRupiah } from "@/lib/format";
import { cn } from "@/lib/utils";

// "Basis Data & SQL" menjadi "Basis Data", supaya muat di tombol
const shortSubject = (subject) => subject.split(" & ")[0];

export default function HomeHero({ mentors }) {
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  // Awalnya menampilkan mentor di tengah daftar, supaya coretannya tidak sama
  // dengan mentor pertama di bagian bawah beranda.
  const selected =
    mentors.find((mentor) => mentor.id === selectedId) ??
    mentors[Math.floor(mentors.length / 2)];

  const handleSearch = (e) => {
    e.preventDefault();
    const q = keyword.trim();
    navigate(q ? `/mentor?${new URLSearchParams({ q })}` : "/mentor");
  };

  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-12 lg:grid-cols-2 lg:gap-16 lg:py-20">
        <div>
          <h1 className="text-5xl leading-[1.02] font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Lagi buntu di materi apa?
          </h1>
          <p className="mt-5 max-w-[42ch] text-lg text-primary-foreground/90">
            Cari mentornya, pilih jam, lalu bawa soalmu ke sesi les.
          </p>
          <form role="search" onSubmit={handleSearch} className="mt-8 flex max-w-lg gap-2">
            <Input
              type="search"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              aria-label="Cari materi atau mentor"
              placeholder="Contoh: integral, SQL, React"
              className="h-12 border-transparent text-foreground md:text-base"
            />
            <Button type="submit" size="lg" variant="marker">
              <SearchIcon aria-hidden="true" />
              Cari
            </Button>
          </form>
        </div>

        <div>
          {mentors.length > 0 && (
            <div role="group" aria-label="Pilih contoh materi" className="mb-3 flex flex-wrap gap-1.5">
              {mentors.map((mentor) => (
                <button
                  key={mentor.id}
                  type="button"
                  aria-pressed={mentor.id === selected.id}
                  onClick={() => setSelectedId(mentor.id)}
                  className={cn(
                    "cursor-pointer rounded-sm px-2.5 py-1.5 text-sm font-semibold outline-none focus-visible:ring-[3px] focus-visible:ring-white",
                    mentor.id === selected.id
                      ? "bg-marker text-foreground"
                      : "bg-white/15 hover:bg-white/25"
                  )}
                >
                  {shortSubject(mentor.subject)}
                </button>
              ))}
            </div>
          )}
          <div className="sheet rounded-sm text-foreground">
            {/* key membuat coretan digambar ulang setiap kali materinya diganti */}
            <SubjectSketch key={selected?.id} subject={selected?.subject} animate className="p-3" />
            <div className="flex min-h-20 flex-wrap items-center justify-between gap-3 border-t bg-card px-5 py-4">
              {selected && (
                <>
                  <p>
                    <span className="block font-semibold">{selected.name}</span>
                    <span className="text-muted-foreground">
                      {formatRupiah(selected.ratePerHour)} /jam
                    </span>
                  </p>
                  <Button asChild variant="outline" size="sm">
                    <Link to={`/mentor/${selected.id}`}>Buka profilnya</Link>
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
