import SessionCounter from "@/components/SessionCounter";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function SessionCounterPage() {
  usePageTitle("Counter Sesi");
  return (
    <section className="mx-auto max-w-4xl px-6 py-12">
      <SessionCounter />
    </section>
  );
}
