import {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { products } from "../data/products";

const STORAGE_KEY = "malina.cart";
const CartContext = createContext(null);

/** localStorage'dan o'qish — faqat hali mavjud mahsulotlarni qoldiradi. */
function readStored() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(raw)) return [];
    return raw
      .filter((row) => products.some((p) => p.id === row.id))
      .map((row) => ({ id: row.id, qty: Math.min(Math.max(1, row.qty | 0), 99) }));
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [rows, setRows] = useState(readStored);
  const [isOpen, setIsOpen] = useState(false);
  const [isCheckout, setIsCheckout] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rows));
  }, [rows]);

  const add = useCallback((product, qty = 1) => {
    setRows((prev) => {
      const found = prev.find((r) => r.id === product.id);
      if (found) {
        return prev.map((r) =>
          r.id === product.id ? { ...r, qty: Math.min(r.qty + qty, 99) } : r
        );
      }
      return [...prev, { id: product.id, qty }];
    });
  }, []);

  const setQty = useCallback((id, qty) => {
    setRows((prev) =>
      qty <= 0
        ? prev.filter((r) => r.id !== id)
        : prev.map((r) => (r.id === id ? { ...r, qty: Math.min(qty, 99) } : r))
    );
  }, []);

  const remove = useCallback((id) => {
    setRows((prev) => prev.filter((r) => r.id !== id));
  }, []);

  const clear = useCallback(() => setRows([]), []);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);
  const openCheckout = useCallback(() => {
    setIsOpen(false);
    setIsCheckout(true);
  }, []);
  const closeCheckout = useCallback(() => setIsCheckout(false), []);

  /** Savat qatorlarini to'liq mahsulot obyekti bilan birlashtiramiz */
  const items = useMemo(
    () =>
      rows
        .map((row) => ({ product: products.find((p) => p.id === row.id), qty: row.qty }))
        .filter((row) => row.product),
    [rows]
  );

  const count = useMemo(() => items.reduce((n, r) => n + r.qty, 0), [items]);

  const total = useMemo(
    () => items.reduce((sum, r) => sum + (r.product.price ?? 0) * r.qty, 0),
    [items]
  );

  /** Savatda narxi kelishiladigan mahsulot bormi? */
  const hasOnRequest = useMemo(
    () => items.some((r) => r.product.price == null),
    [items]
  );

  const qtyOf = useCallback(
    (id) => rows.find((r) => r.id === id)?.qty ?? 0,
    [rows]
  );

  const value = useMemo(
    () => ({
      items,
      count,
      total,
      hasOnRequest,
      qtyOf,
      add,
      setQty,
      remove,
      clear,
      isOpen,
      openCart,
      closeCart,
      isCheckout,
      openCheckout,
      closeCheckout,
    }),
    [
      items, count, total, hasOnRequest, qtyOf,
      add, setQty, remove, clear,
      isOpen, openCart, closeCart,
      isCheckout, openCheckout, closeCheckout,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart() faqat <CartProvider> ichida ishlaydi");
  return ctx;
}
