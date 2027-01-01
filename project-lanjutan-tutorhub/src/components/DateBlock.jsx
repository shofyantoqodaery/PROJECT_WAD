const part = (date, options) => date.toLocaleDateString("id-ID", options);

// Tanggal besar seperti sobekan kalender
export default function DateBlock({ value }) {
  const date = new Date(value);
  return (
    <div className="sheet w-24 shrink-0 self-start rounded-sm border py-3 text-center">
      <span className="block text-sm">{part(date, { weekday: "long" })}</span>
      <span className="block font-display text-4xl leading-tight font-bold text-primary">
        {part(date, { day: "numeric" })}
      </span>
      <span className="block text-sm">{part(date, { month: "short", year: "numeric" })}</span>
    </div>
  );
}
