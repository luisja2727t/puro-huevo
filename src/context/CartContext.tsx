"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { CartItem } from "@/types/cart";
import { siteConfig } from "@/config/site.config";

const CART_STORAGE_KEY = "ph_cart_v2";

interface AddToCartInput {
  productId: string;
  slug: string;
  size: CartItem["size"];
  productName: string;
  formatId: string;
  formatLabel: string;
  unitsPerPack: number;
  quantity: number;
  unitPrice: number | null;
  image: string;
}

interface CartContextValue {
  items: CartItem[];
  isHydrated: boolean;
  isDrawerOpen: boolean;
  totalItems: number;
  totalEggs: number;
  hasAllPricesConfigured: boolean;
  subtotal: number | null;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (item: AddToCartInput) => void;
  updateQuantity: (productId: string, formatId: string, quantity: number) => void;
  removeItem: (productId: string, formatId: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function parseStoredCart(raw: string | null): CartItem[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (entry): entry is CartItem =>
          Boolean(entry) &&
          typeof entry.productId === "string" &&
          typeof entry.formatId === "string" &&
          typeof entry.productName === "string" &&
          typeof entry.quantity === "number" &&
          Number.isInteger(entry.quantity) &&
          entry.quantity > 0
      )
      .slice(0, siteConfig.commerce.maxDistinctLines)
      .map((entry) => ({
        ...entry,
        quantity: Math.min(entry.quantity, siteConfig.commerce.maxQuantityPerLine),
      }));
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    setItems(parseStoredCart(window.localStorage.getItem(CART_STORAGE_KEY)));
    setIsHydrated(true);

    const onStorage = (event: StorageEvent) => {
      if (event.key === CART_STORAGE_KEY) {
        setItems(parseStoredCart(event.newValue));
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignora restricciones de almacenamiento privado
    }
  }, [items, isHydrated]);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addItem = useCallback((incoming: AddToCartInput) => {
    const safeQty = Math.max(
      1,
      Math.min(Math.floor(incoming.quantity), siteConfig.commerce.maxQuantityPerLine)
    );

    setItems((prev) => {
      const index = prev.findIndex(
        (item) =>
          item.productId === incoming.productId &&
          item.formatId === incoming.formatId
      );

      if (index >= 0) {
        const next = [...prev];
        const current = next[index];
        next[index] = {
          ...current,
          quantity: Math.min(
            current.quantity + safeQty,
            siteConfig.commerce.maxQuantityPerLine
          ),
        };
        return next;
      }

      if (prev.length >= siteConfig.commerce.maxDistinctLines) {
        return prev;
      }

      return [...prev, { ...incoming, quantity: safeQty }];
    });
  }, []);

  const updateQuantity = useCallback(
    (productId: string, formatId: string, quantity: number) => {
      const normalized = Math.floor(quantity);
      if (normalized <= 0) {
        setItems((prev) =>
          prev.filter(
            (item) =>
              !(item.productId === productId && item.formatId === formatId)
          )
        );
        return;
      }

      const clamped = Math.min(normalized, siteConfig.commerce.maxQuantityPerLine);
      setItems((prev) =>
        prev.map((item) =>
          item.productId === productId && item.formatId === formatId
            ? { ...item, quantity: clamped }
            : item
        )
      );
    },
    []
  );

  const removeItem = useCallback((productId: string, formatId: string) => {
    setItems((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.formatId === formatId)
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const derived = useMemo(() => {
    let totalItems = 0;
    let totalEggs = 0;
    let hasAllPricesConfigured = items.length > 0;
    let subtotalAcc = 0;

    for (const item of items) {
      totalItems += item.quantity;
      totalEggs += item.unitsPerPack * item.quantity;
      if (typeof item.unitPrice === "number" && Number.isFinite(item.unitPrice)) {
        subtotalAcc = Math.round((subtotalAcc + item.unitPrice * item.quantity) * 100) / 100;
      } else {
        hasAllPricesConfigured = false;
      }
    }

    return {
      totalItems,
      totalEggs,
      hasAllPricesConfigured,
      subtotal: hasAllPricesConfigured && items.length > 0 ? subtotalAcc : null,
    };
  }, [items]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      isHydrated,
      isDrawerOpen,
      ...derived,
      openDrawer,
      closeDrawer,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [
      items,
      isHydrated,
      isDrawerOpen,
      derived,
      openDrawer,
      closeDrawer,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart debe utilizarse dentro de un CartProvider.");
  }
  return ctx;
}
