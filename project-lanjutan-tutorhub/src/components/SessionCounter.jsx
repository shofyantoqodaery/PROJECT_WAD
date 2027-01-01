import Tally from "./Tally";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLocalStorage } from "@/hooks/useLocalStorage";

const MIN_TARGET = 1;
const MAX_TARGET = 20;

export default function SessionCounter() {
  const [{ count, target }, setCounter] = useLocalStorage("tutorhub-counter", {
    count: 0,
    target: 4,
  });

  const changeCount = (step) =>
    setCounter((prev) => ({ ...prev, count: Math.max(0, prev.count + step) }));
  const handleReset = () => setCounter((prev) => ({ ...prev, count: 0 }));
  const handleTarget = (e) => {
    const value = Math.trunc(Number(e.target.value));
    const next = Math.min(MAX_TARGET, Math.max(MIN_TARGET, value));
    setCounter((prev) => ({ ...prev, target: next }));
  };

  return (
    <Card className="mx-auto max-w-xl text-center">
      <CardContent>
        <h1 className="text-3xl font-bold">Counter sesi les</h1>
        <p className="mt-2 text-muted-foreground">
          Hitung jumlah sesi les atau latihan mandiri yang sudah kamu jalani.
        </p>

        <div className="sheet my-6 rounded-sm border px-4 py-6" aria-live="polite">
          <Tally count={count} />
          <div className="mt-4 font-display text-5xl font-bold">{count}</div>
          <p className="mt-2">
            Target mingguan:{" "}
            <span className="font-semibold">{target} sesi</span>
            {count >= target && (
              <span className="ml-3 bg-marker px-1.5 font-semibold">Target tercapai</span>
            )}
          </p>
        </div>

        <div className="mb-5 flex justify-center gap-3">
          <Button type="button" variant="secondary" onClick={() => changeCount(-1)}>
            -1
          </Button>
          <Button type="button" onClick={() => changeCount(1)}>
            +1 Sesi
          </Button>
          <Button type="button" variant="outline" onClick={handleReset}>
            Reset
          </Button>
        </div>

        <div className="flex items-center justify-center gap-2 border-t pt-4">
          <Label htmlFor="sessionTarget">Target sesi ({MIN_TARGET}-{MAX_TARGET}):</Label>
          <Input
            id="sessionTarget"
            type="number"
            min={MIN_TARGET}
            max={MAX_TARGET}
            value={target}
            onChange={handleTarget}
            className="w-20 text-center"
          />
        </div>
      </CardContent>
    </Card>
  );
}
