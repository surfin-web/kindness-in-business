export function WordMark({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const color = tone === "light" ? "text-ivory" : "text-navy-deep";
  return (
    <a href="#top" className={`group inline-flex items-baseline gap-2 ${color}`} aria-label="Kindness in Business Consulting — Home">
      <span className="font-serif text-xl leading-none tracking-tight">Kindness</span>
      <span className="h-1 w-1 rounded-full bg-brass" aria-hidden />
      <span className="text-[10px] uppercase tracking-[0.28em] opacity-80">in Business</span>
    </a>
  );
}
