export function Marquee({ items }: { items: readonly string[] }) {
  const row = [...items, ...items];
  return (
    <div
      className="overflow-hidden border-y border-ocre/25 py-4"
      aria-hidden="true"
    >
      <div className="flex w-max animate-marquee whitespace-nowrap font-mono text-xs uppercase tracking-[0.32em] text-ocre motion-reduce:animate-none">
        {row.map((item, i) => (
          <span key={i} className="mx-7">
            {item} ·
          </span>
        ))}
      </div>
    </div>
  );
}
