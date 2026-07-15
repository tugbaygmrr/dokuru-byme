"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

interface CartLine {
  id: string;
  qty: number;
}

interface CartValue {
  lines: CartLine[];
  count: number;
  add: (id: string) => void;
  remove: (id: string) => void;
  /** Sepete son eklenen ürün id'si — mikro animasyon tetiklemek için */
  lastAdded: string | null;
}

const CartContext = createContext<CartValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [lastAdded, setLastAdded] = useState<string | null>(null);

  const add = useCallback((id: string) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.id === id);
      if (existing) {
        return prev.map((l) => (l.id === id ? { ...l, qty: l.qty + 1 } : l));
      }
      return [...prev, { id, qty: 1 }];
    });
    setLastAdded(id);
  }, []);

  const remove = useCallback((id: string) => {
    setLines((prev) =>
      prev
        .map((l) => (l.id === id ? { ...l, qty: l.qty - 1 } : l))
        .filter((l) => l.qty > 0),
    );
  }, []);

  const count = useMemo(() => lines.reduce((sum, l) => sum + l.qty, 0), [lines]);

  const value = useMemo(
    () => ({ lines, count, add, remove, lastAdded }),
    [lines, count, add, remove, lastAdded],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart yalnızca CartProvider içinde kullanılabilir.");
  return ctx;
}
