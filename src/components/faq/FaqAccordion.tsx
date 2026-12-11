"use client";

import { useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/services/catalog.service";

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((item) => item.category)));
    return ["Todas", ...unique];
  }, [items]);

  const [activeCategory, setActiveCategory] = useState("Todas");
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const visibleItems = useMemo(() => {
    if (activeCategory === "Todas") return items;
    return items.filter((item) => item.category === activeCategory);
  }, [items, activeCategory]);

  return (
    <div>
      {/* Pestañas de categoría */}
      <div
        className="mb-8 flex flex-wrap gap-2"
        role="group"
        aria-label="Filtrar preguntas frecuentes por tema"
      >
        {categories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={isActive}
              className={`min-h-[40px] rounded-full px-4 text-xs font-semibold tracking-[0.06em] uppercase transition-colors sm:text-sm ${
                isActive
                  ? "bg-[#3C1E11] text-[#FAF7F2]"
                  : "border border-[#D8CCB7] bg-white text-[#3C1E11] hover:border-[#3C1E11]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Lista desplegable */}
      <div className="space-y-3">
        {visibleItems.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className="overflow-hidden rounded-2xl border border-[#E2D9C8] bg-white"
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${item.id}`}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
              >
                <div>
                  <span className="block text-[11px] font-semibold tracking-[0.14em] text-[#8A6540] uppercase">
                    {item.category}
                  </span>
                  <span className="mt-1 block font-editorial text-lg font-semibold text-[#3C1E11] sm:text-xl">
                    {item.question}
                  </span>
                </div>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#8A4F00] transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div
                  id={`faq-panel-${item.id}`}
                  className="border-t border-[#EFE7D8] px-5 pt-4 pb-5 text-sm leading-relaxed text-[#6B5446] sm:px-6"
                >
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
