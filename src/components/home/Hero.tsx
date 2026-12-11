import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * Hero: corte diagonal marrón/amarillo y la foto de huevos recortada (sin fondo)
 * entrelazada con la tipografía: "HUE" queda detrás de los huevos y "VO" delante.
 * El escenario usa unidades de contenedor (cqw) para escalar igual en cualquier pantalla.
 */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-[#3C1E11] text-[#FAF7F2]"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(110%_90%_at_0%_0%,#562F1A_0%,#3C1E11_60%,#2A140B_100%)]"
      />
      {/* Diagonal amarilla (escritorio) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 hidden bg-[#FFBC00] lg:block lg:[clip-path:polygon(60%_0,100%_0,100%_100%,50%_100%)]"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-4 pt-6 pb-12 sm:px-6 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-12 lg:gap-4 lg:px-8 lg:py-10">
        {/* Escenario: texto colosal + huevos */}
        <div className="relative order-1 lg:order-2 lg:col-span-7">
          {/* Diagonal amarilla (móvil): solo detrás del escenario */}
          <div
            aria-hidden="true"
            className="absolute -top-6 -right-4 bottom-0 -left-4 -z-10 bg-[#FFBC00] [clip-path:polygon(58%_0,100%_0,100%_100%,32%_100%)] sm:-right-6 sm:-left-6 lg:hidden"
          />
          <div
            role="img"
            aria-label="Huevos rojos frescos y un huevo abierto con yema dorada"
            className="@container relative mx-auto aspect-[1/0.82] w-full max-w-[min(100%,46svh)] select-none sm:max-w-[28rem] lg:max-w-[40rem]"
          >
            <span className="absolute top-[4%] left-[2%] z-10 text-[8cqw] leading-none font-bold tracking-[-0.03em]">
              Puro
            </span>
            <span
              aria-hidden="true"
              className="absolute top-[13%] left-[0%] z-10 text-[27cqw] leading-[0.8] font-black tracking-[-0.06em]"
            >
              HUE
            </span>

            <Image
              src="/images/huevos-hero.png"
              alt=""
              width={899}
              height={955}
              priority
              sizes="(max-width: 1024px) 70vw, 34vw"
              className="absolute top-[0%] left-[45%] z-20 w-[54cqw] drop-shadow-[0_30px_30px_rgba(30,12,4,0.35)]"
            />

            <span
              aria-hidden="true"
              className="absolute top-[50%] right-[0%] z-30 text-[27cqw] leading-[0.8] font-black tracking-[-0.06em] [text-shadow:0_10px_30px_rgba(60,30,17,0.35)]"
            >
              VO
            </span>
            <span className="absolute right-[1%] bottom-[6%] z-30 text-[5.6cqw] leading-none font-extrabold text-[#3C1E11]">
              de Colombia
            </span>
          </div>
        </div>

        {/* Mensaje + acción */}
        <div className="order-2 lg:order-1 lg:col-span-5">
          <h1
            id="hero-heading"
            className="text-[1.9rem] leading-[1.1] font-extrabold sm:text-4xl lg:text-[2.75rem]"
          >
            Huevos frescos, <span className="text-[#FFBC00]">recogidos hoy</span> y en tu puerta mañana.
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed font-medium text-[#FAF7F2]/80 sm:text-lg">
            Presentaciones de 6, 12, 24 y 30 huevos AA, AAA y Jumbo para tu casa o tu negocio.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="#presentaciones"
              className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full bg-[#FFBC00] px-8 text-base font-bold whitespace-nowrap text-[#3C1E11] transition-colors hover:bg-[#FFCC11]"
            >
              Comprar ahora
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
            <Link
              href="#mayoristas"
              className="inline-flex min-h-[54px] items-center justify-center rounded-full px-4 text-base font-semibold whitespace-nowrap text-[#FAF7F2] underline-offset-4 hover:text-[#FFBC00] hover:underline"
            >
              Ver precios mayoristas
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
