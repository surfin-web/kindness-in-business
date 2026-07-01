import logoDark from "@/assets/kb-logo.png?url";
import logoLight from "@/assets/kb-logo-light.png?url";
import { Link } from "@tanstack/react-router";
import { useLocalizedPath } from "@/i18n/context";

const LOGO_WIDTH = 608;
const LOGO_HEIGHT = 204;

export function WordMark({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const src = tone === "light" ? logoLight : logoDark;
  const home = useLocalizedPath("/");

  return (
    <Link
      to={home as never}
      className="inline-flex shrink-0 items-center"
      aria-label="Kindness in Business Consulting — Home"
    >
      <span
        className="block h-9 w-[108px] sm:h-10 sm:w-[120px] md:h-11 md:w-[132px] lg:h-12 lg:w-[144px] max-w-[44vw]"
        style={{ aspectRatio: `${LOGO_WIDTH} / ${LOGO_HEIGHT}` }}
      >
        <img
          src={src}
          alt="Kindness in Business Consulting"
          width={LOGO_WIDTH}
          height={LOGO_HEIGHT}
          className="h-full w-full object-contain object-left"
          loading="eager"
          decoding="async"
        />
      </span>
    </Link>
  );
}
