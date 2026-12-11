"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site.config";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { useCart } from "@/context/CartContext";

export function Header() {
  const pathname = usePathname();
  const { totalItems, isHydrated, openDrawer } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  const count = isHydrated ? totalItems : 0;
  const isActive = (href: string) =>
    href.startsWith("/#") ? false : href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-40 bg-[#3C1E11] transition-shadow ${
        scrolled ? "shadow-[0_8px_30px_-12px_rgba(0,0,0,0.55)]" : ""
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-20 lg:px-8">
        <Link
          href="/"
          aria-label={`${siteConfig.brand.name}, ir al inicio`}
          className="rounded-lg py-1"
        >
          <BrandLogo variant="horizontal" inverted />
        </Link>

        <nav aria-label="Navegación principal" className="hidden items-center gap-1 xl:flex">
          {siteConfig.navigation.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap rounded-full px-3.5 py-2 text-[0.92rem] font-semibold transition-colors ${
                  active
                    ? "bg-white/10 text-[#FFBC00]"
                    : "text-[#FAF7F2]/90 hover:bg-white/5 hover:text-[#FFBC00]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Abrir carrito (${count} artículos)`}
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-full text-[#FAF7F2] transition-colors hover:bg-white/10"
          >
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            <span
              aria-live="polite"
              className="absolute -top-0.5 -right-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FFBC00] px-1 text-[11px] font-extrabold text-[#3C1E11]"
            >
              {count}
            </span>
          </button>

          <Link
            href="/tienda"
            className="hidden h-11 items-center gap-2 whitespace-nowrap rounded-full bg-[#FFBC00] px-5 text-sm font-extrabold text-[#3C1E11] shadow-[0_6px_18px_-6px_rgba(255,188,0,0.6)] transition-colors hover:bg-[#FFCC11] sm:inline-flex"
          >
            Hacer pedido
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-panel"
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-[#FAF7F2] transition-colors hover:bg-white/10 xl:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-navigation-panel"
          className="border-t border-white/10 bg-[#3C1E11] px-4 pt-3 pb-6 xl:hidden"
        >
          <nav aria-label="Navegación móvil" className="flex flex-col gap-1">
            {siteConfig.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                aria-current={isActive(item.href) ? "page" : undefined}
                className="flex min-h-[48px] items-center rounded-xl px-4 text-base font-semibold text-[#FAF7F2] hover:bg-white/10"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/tienda"
            className="mt-4 flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#FFBC00] px-5 text-base font-extrabold text-[#3C1E11]"
          >
            Hacer pedido <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      )}
    </header>
  );
}
