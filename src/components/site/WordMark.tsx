import logoAsset from "@/assets/kb-logo.svg.asset.json";

export function WordMark({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <a
      href="#top"
      className="inline-flex shrink-0 items-center"
      aria-label="Kindness in Business Consulting — Home"
    >
      {/* Fixed aspect-ratio box prevents layout shift / flicker while the SVG loads */}
      <span
        className="block h-7 w-[112px] sm:h-8 sm:w-[128px] md:h-9 md:w-[144px] lg:h-10 lg:w-[160px] max-w-[40vw]"
        style={{ aspectRatio: "4 / 1" }}
      >
        <img
          src={logoAsset.url}
          alt="Kindness in Business Consulting"
          width={160}
          height={40}
          className={`h-full w-full object-contain object-left ${
            tone === "light" ? "brightness-0 invert" : ""
          }`}
          loading="eager"
          decoding="async"
        />
      </span>
    </a>
  );
}
