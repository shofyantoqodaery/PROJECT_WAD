import { useSearchParams } from "react-router-dom";
import MentorRow from "@/components/MentorRow";
import { ErrorMessage, LoadingMessage } from "@/components/StatusMessage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useDebounce } from "@/hooks/useDebounce";
import { useFetch } from "@/hooks/useFetch";
import { usePageTitle } from "@/hooks/usePageTitle";
import { formatRupiah } from "@/lib/format";

const RATE_OPTIONS = [65000, 70000, 75000, 80000];

export default function MentorsCatalogPage({ isSaved, onToggleSave }) {
  usePageTitle("Katalog Mentor");

  // Filter disimpan di URL, supaya tidak hilang saat refresh atau menekan tombol Back.
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get("q") ?? "";
  const maxRate = RATE_OPTIONS.map(String).includes(searchParams.get("maxRate"))
    ? searchParams.get("maxRate")
    : "";

  const setFilter = (name, value) =>
    setSearchParams(
      (prev) => {
        if (value) prev.set(name, value);
        else prev.delete(name);
        return prev;
      },
      { replace: true }
    );

  const query = new URLSearchParams({
    q: useDebounce(keyword.trim()),
    maxRate,
  });
  const { data: mentors, error, isLoading, reload } = useFetch(`/mentors?${query}`, {
    keepPrevious: true,
  });

  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-4xl font-bold md:text-5xl">Cari mentor</h1>
      <p className="mt-2 mb-7 text-lg text-muted-foreground">
        Ketik materi yang bikin buntu, misalnya integral atau JOIN.
      </p>

      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <Input
          type="search"
          value={keyword}
          onChange={(e) => setFilter("q", e.target.value)}
          aria-label="Cari mentor"
          placeholder="Cari nama, mata pelajaran, atau materi..."
        />
        <Select
          value={maxRate || "ALL"}
          onValueChange={(value) => setFilter("maxRate", value === "ALL" ? "" : value)}
        >
          <SelectTrigger aria-label="Batas tarif per jam" className="w-full sm:w-60">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">Semua tarif</SelectItem>
            {RATE_OPTIONS.map((rate) => (
              <SelectItem key={rate} value={String(rate)}>
                Maks. {formatRupiah(rate)}/jam
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {error && <ErrorMessage message={error.message} onRetry={reload} />}
      {isLoading && !mentors && <LoadingMessage>Memuat mentor...</LoadingMessage>}
      {mentors?.length === 0 && (
        <div className="rounded-lg border bg-card p-10 text-center">
          <p className="mb-4 text-muted-foreground">
            Tidak ada mentor yang cocok dengan filter ini.
          </p>
          <Button variant="outline" onClick={() => setSearchParams({}, { replace: true })}>
            Hapus filter
          </Button>
        </div>
      )}
      {mentors?.length > 0 && (
        <>
          <p role="status" className="border-b pb-4 text-muted-foreground">
            {mentors.length} mentor ditemukan
          </p>
          <ul className="divide-y border-b">
            {mentors.map((mentor) => (
              <MentorRow
                key={mentor.id}
                mentor={mentor}
                isSaved={isSaved(mentor.id)}
                onToggleSave={onToggleSave}
              />
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
