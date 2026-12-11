import Link from "next/link";
import { BrandLogo } from "@/components/brand/BrandLogo";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <BrandLogo variant="emblem" inverted={false} />
      <p className="eyebrow-label mt-6 text-[#8A6540]">Error 404</p>
      <h1 className="mt-3 font-editorial text-4xl font-semibold text-[#3C1E11] sm:text-5xl">
        Esta página no se encuentra en el corral
      </h1>
      <p className="mt-4 text-base leading-relaxed text-[#6B5446]">
        Es posible que el enlace haya cambiado o ya no esté disponible. Puedes volver
        al inicio o explorar directamente nuestra tienda.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#3C1E11] px-7 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#2A140B]"
        >
          Volver al inicio
        </Link>
        <Link
          href="/tienda"
          className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#3C1E11] px-7 text-sm font-semibold text-[#3C1E11] transition-colors hover:bg-[#F3EAD8]"
        >
          Ir a la tienda
        </Link>
      </div>
    </section>
  );
}
