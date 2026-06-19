import logoAsset from "@/assets/kb-logo.svg.asset.json";

export function WordMark({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <a
      href="#top"
      className="inline-flex items-center"
      aria-label="Kindness in Business Consulting — Home"
    >
      <img
        src={logoAsset.url}
        alt="Kindness in Business Consulting"
        className={`h-7 w-auto sm:h-8 md:h-9 lg:h-10 ${tone === "light" ? "brightness-0 invert" : ""}`}
        loading="eager"
        decoding="async"
      />
    </a>
  );
}
