import Link from "next/link";
import { siteConfig } from "@/config/site.config";

interface LegalPageShellProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

const LEGAL_LINKS = [
  { href: "/legal/aviso-legal", label: "Aviso legal" },
  { href: "/legal/politica-privacidad", label: "Política de privacidad" },
  { href: "/legal/politica-cookies", label: "Política de cookies" },
  { href: "/legal/condiciones-compra", label: "Condiciones de compra" },
];

export function LegalPageShell({
  title,
  subtitle,
  children,
}: LegalPageShellProps) {
  return (
    <>
      <section className="border-b border-[#E2D9C8] bg-[#F5F0E4] py-12 sm:py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Migas de pan" className="text-xs text-[#6B5446]">
            <Link href="/" className="hover:text-[#3C1E11]">
              Inicio
            </Link>{" "}
            <span aria-hidden="true">/</span>{" "}
            <span className="font-semibold text-[#3C1E11]">{title}</span>
          </nav>

          <p className="eyebrow-label mt-4 text-[#8A6540]">Información legal</p>
          <h1 className="mt-2 font-editorial text-3xl font-bold text-[#3C1E11] sm:text-4xl">
            {title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#6B5446] sm:text-base">
            {subtitle}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 rounded-2xl border border-[#D8CCB7] bg-[#FFF4D1] p-4 text-xs leading-relaxed text-[#3C1E11]">
          <strong>Nota de configuración:</strong> Los datos identificativos entre
          corchetes se editan en{" "}
          <code className="rounded bg-white px-1.5 py-0.5">
            src/config/site.config.ts
          </code>
          . Revisa estos textos con asesoría legal antes del lanzamiento comercial
          definitivo. ({siteConfig.legal.lastUpdated})
        </div>

        <article className="space-y-8 rounded-3xl border border-[#E2D9C8] bg-white p-6 text-sm leading-relaxed text-[#6B5446] sm:p-10 [&_h2]:font-editorial [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-[#3C1E11] [&_strong]:text-[#3C1E11] [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
          {children}
        </article>

        <nav
          aria-label="Otras páginas legales"
          className="mt-10 flex flex-wrap gap-2.5"
        >
          {LEGAL_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[40px] items-center rounded-full border border-[#D8CCB7] bg-[#FAF7F2] px-4 text-xs font-semibold text-[#3C1E11] transition-colors hover:border-[#3C1E11]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </section>
    </>
  );
}
