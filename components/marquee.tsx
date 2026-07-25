export function Marquee({ items }: { items: readonly string[] }) {
  const row = [...items, ...items];

  return (
    <div
      className="relative z-30 -mt-px overflow-hidden border-y border-noir bg-ocre py-3 text-creme"
      aria-hidden="true"
    >
      <div className="flex w-max animate-marquee whitespace-nowrap font-display text-xl uppercase tracking-[0.07em] motion-reduce:animate-none md:text-2xl">
        {row.map((item, index) => (
          <span key={`${item}-${index}`} className="mx-5 flex items-center gap-10">
            {item}
            <span className="inline-block h-2 w-2 rounded-full bg-noir" />
          </span>
        ))}
      </div>
    </div>
  );
}
