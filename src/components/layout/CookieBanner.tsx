"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const COOKIE_PREF_KEY = "ph_cookie_pref_v1";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(COOKIE_PREF_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      // Si localStorage no está disponible no mostramos banner persistente
    }
  }, []);

  function savePreference(choice: "essential" | "accepted") {
    try {
      window.localStorage.setItem(
        COOKIE_PREF_KEY,
        JSON.stringify({ choice, updatedAt: new Date().toISOString() })
      );
    } catch {
      // noop
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <aside
      aria-label="Aviso de almacenamiento local y cookies"
      className="fixed right-4 bottom-4 left-4 z-50 mx-auto max-w-3xl rounded-2xl border border-[#D8CCB7] bg-[#FAF7F2] p-5 shadow-xl sm:right-6 sm:bottom-6 sm:left-6"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm leading-relaxed text-[#2A1A10]">
          <p className="font-semibold text-[#3C1E11]">
            Respetamos tu privacidad desde el primer clic
          </p>
          <p className="mt-1 text-xs text-[#6B5446] sm:text-sm">
            Esta web utiliza únicamente almacenamiento técnico esencial en tu navegador
            para conservar tu carrito de compra y tus preferencias, sin rastreadores
            publicitarios. Consulta nuestra{" "}
            <Link
              href="/legal/politica-cookies"
              className="font-medium text-[#3C1E11] underline underline-offset-2 hover:text-[#8A4F00]"
            >
              Política de cookies
            </Link>
            .
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap gap-2">
          <button
            type="button"
            onClick={() => savePreference("essential")}
            className="min-h-[42px] rounded-full border border-[#3C1E11] px-4 text-xs font-semibold text-[#3C1E11] transition-colors hover:bg-[#F3EAD8]"
          >
            Solo esenciales
          </button>
          <button
            type="button"
            onClick={() => savePreference("accepted")}
            className="min-h-[42px] rounded-full bg-[#3C1E11] px-5 text-xs font-semibold text-[#FAF7F2] transition-colors hover:bg-[#2A140B]"
          >
            Entendido
          </button>
        </div>
      </div>
    </aside>
  );
}
