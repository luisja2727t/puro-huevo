import { siteConfig } from "@/config/site.config";

interface BrandLogoProps {
  variant?: "horizontal" | "stacked" | "emblem";
  /** true = versión para fondos oscuros (marrón). false = para fondos claros. */
  inverted?: boolean;
  className?: string;
}

/**
 * Símbolo de Puro Huevo: un huevo de trazo grueso con la yema desplazada
 * hacia abajo y un brillo de luz natural. Se dibuja en SVG para heredar color
 * sin depender de archivos externos.
 */
export function BrandMark({
  inverted = true,
  className = "h-11 w-auto",
}: {
  inverted?: boolean;
  className?: string;
}) {
  const shell = inverted ? "#FAF7F2" : "#3C1E11";
  return (
    <svg
      viewBox="0 0 40 50"
      className={className}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M20 2.5C10.8 2.5 3.5 15.8 3.5 29.6C3.5 40.4 10.9 47.5 20 47.5C29.1 47.5 36.5 40.4 36.5 29.6C36.5 15.8 29.2 2.5 20 2.5Z"
        stroke={shell}
        strokeWidth="4.2"
      />
      <circle cx="20" cy="31" r="9" fill="#FFBC00" />
      <path
        d="M15.2 28.4a5.6 5.6 0 0 1 4.6-3.6"
        stroke="#FFF2C2"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BrandLogo({
  variant = "horizontal",
  inverted = true,
  className = "",
}: BrandLogoProps) {
  const word = inverted ? "text-[#FAF7F2]" : "text-[#3C1E11]";
  const accent = inverted ? "text-[#FFBC00]" : "text-[#8A4F00]";
  const tagline = inverted ? "text-[#FAF7F2]/75" : "text-[#6B5446]";

  if (variant === "emblem") {
    return (
      <span className={`inline-flex items-center ${className}`}>
        <BrandMark inverted={inverted} />
        <span className="sr-only">{siteConfig.brand.name}</span>
      </span>
    );
  }

  if (variant === "stacked") {
    return (
      <span className={`inline-flex flex-col items-center text-center ${className}`}>
        <BrandMark inverted={inverted} className="h-16 w-auto" />
        <span className={`mt-2 font-display text-2xl font-extrabold lowercase ${word}`}>
          puro<span className={accent}>huevo</span>
        </span>
        <span className={`mt-1 text-[10px] font-semibold tracking-[0.2em] uppercase ${tagline}`}>
          {siteConfig.brand.subtitle}
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <BrandMark inverted={inverted} className="h-10 w-auto sm:h-11" />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.55rem] font-extrabold tracking-[-0.03em] lowercase sm:text-[1.75rem] ${word}`}
        >
          puro<span className={accent}>huevo</span>
        </span>
        <span
          className={`mt-1 text-[9px] font-semibold tracking-[0.18em] uppercase sm:text-[10px] ${tagline}`}
        >
          {siteConfig.brand.subtitle}
        </span>
      </span>
    </span>
  );
}
