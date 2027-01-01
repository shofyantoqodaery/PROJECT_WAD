// Turus: empat garis tegak dan satu garis miring untuk setiap lima sesi.
function TallyGroup({ count }) {
  return (
    <svg viewBox="0 0 44 40" className="h-10 w-11 stroke-primary stroke-3 [stroke-linecap:round]">
      {[8, 17, 26, 35].slice(0, count).map((x) => (
        <path key={x} d={`M${x} 6V34`} />
      ))}
      {count === 5 && <path d="M3 29L41 11" />}
    </svg>
  );
}

const MAX_GROUPS = 12;

export default function Tally({ count }) {
  const groups = Math.min(MAX_GROUPS, Math.ceil(count / 5));
  return (
    <div aria-hidden="true" className="flex min-h-10 flex-wrap justify-center gap-4">
      {Array.from({ length: groups }, (_, i) => (
        <TallyGroup key={i} count={Math.min(5, count - i * 5)} />
      ))}
    </div>
  );
}
