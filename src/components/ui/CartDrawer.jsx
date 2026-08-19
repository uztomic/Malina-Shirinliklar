import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import ProductImage from "./ProductImage";
import Button from "./Button";
import { useLang } from "../../i18n";
import { useCart } from "../../context/CartContext";
import { useToast } from "../../context/ToastContext";
import { formatSum } from "../../lib/format";
import { useFocusTrap, useLockBodyScroll, useMediaQuery } from "../../lib/useUi";

export default function CartDrawer() {
  const { t, tv } = useLang();
  const toast = useToast();
  const {
    items, count, total, hasOnRequest,
    setQty, remove, clear,
    isOpen, closeCart, openCheckout,
  } = useCart();

  const isMobile = useMediaQuery("(max-width: 639px)");
  const panelRef = useFocusTrap(isOpen, closeCart);
  useLockBodyScroll(isOpen);

  const enter = isMobile ? { y: 0 } : { x: 0 };
  const exit = isMobile ? { y: "100%" } : { x: "100%" };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={closeCart}
            className="fixed inset-0 z-[90] bg-malina-950/55 backdrop-blur-sm"
          />

          <motion.aside
            key="cart-panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={t("cart.title")}
            initial={exit}
            animate={enter}
            exit={exit}
            transition={{ type: "spring", stiffness: 320, damping: 36 }}
            className="fixed z-[100] flex flex-col bg-malina-50 shadow-lift
                       inset-x-0 bottom-0 max-h-[88svh] rounded-t-3xl
                       sm:inset-y-0 sm:left-auto sm:right-0 sm:max-h-none sm:w-[27rem] sm:rounded-none"
          >
            {/* mobil uchun tortish chizig'i */}
            <span
              aria-hidden="true"
              className="mx-auto mt-3 h-1.5 w-12 shrink-0 rounded-full bg-malina-300 sm:hidden"
            />

            {/* Sarlavha */}
            <header className="flex shrink-0 items-center justify-between gap-3 border-b border-malina-200 px-5 py-4 sm:px-6 sm:py-5">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-malina-600 to-malina-800 text-white">
                  <ShoppingBag size={18} />
                </span>
                <div className="leading-tight">
                  <h2 className="font-display text-xl font-bold text-malina-900">
                    {t("cart.title")}
                  </h2>
                  {count > 0 && (
                    <p className="text-[12.5px] text-ink-soft">
                      {count} {t("cart.items")}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={closeCart}
                aria-label={t("common.close")}
                className="grid size-10 place-items-center rounded-full bg-white text-malina-700 shadow-soft transition hover:bg-malina-100 active:scale-95"
              >
                <X size={19} />
              </button>
            </header>

            {/* Ro'yxat */}
            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 py-16 text-center">
                <span className="grid size-20 place-items-center rounded-full bg-malina-100 text-malina-400">
                  <ShoppingBag size={34} />
                </span>
                <p className="font-display text-xl font-bold text-malina-900">
                  {t("cart.empty")}
                </p>
                <p className="max-w-[16rem] text-sm text-ink-soft">{t("cart.emptyHint")}</p>
                <Button as="a" href="#menu" onClick={closeCart} variant="outline" size="md">
                  {t("cart.goToMenu")}
                </Button>
              </div>
            ) : (
              <>
                <ul className="flex-1 space-y-3 overflow-y-auto px-5 py-4 sm:px-6">
                  <AnimatePresence initial={false}>
                    {items.map(({ product, qty }) => (
                      <motion.li
                        key={product.id}
                        layout
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 60, height: 0, marginBottom: 0 }}
                        transition={{ duration: 0.28 }}
                        className="flex gap-3 rounded-2xl bg-white p-3 shadow-soft ring-1 ring-malina-900/5"
                      >
                        <ProductImage
                          product={product}
                          className="size-20 shrink-0 rounded-xl"
                        />

                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-[14.5px] font-bold leading-tight text-malina-900">
                              {tv(product.name)}
                            </h3>
                            <button
                              type="button"
                              onClick={() => {
                                remove(product.id);
                                toast(`${tv(product.name)} — ${t("toast.removed")}`);
                              }}
                              aria-label={`${tv(product.name)} — ${t("cart.remove")}`}
                              className="grid size-7 shrink-0 place-items-center rounded-full text-ink-soft/60 transition hover:bg-malina-100 hover:text-malina-700"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>

                          <p className="mt-0.5 text-[12px] text-ink-soft">{tv(product.unit)}</p>

                          <div className="mt-auto flex items-end justify-between gap-2 pt-2">
                            {/* miqdor */}
                            <div className="flex items-center gap-1 rounded-full bg-malina-50 p-1 ring-1 ring-malina-200">
                              <button
                                type="button"
                                onClick={() => setQty(product.id, qty - 1)}
                                aria-label="−"
                                className="grid size-7 place-items-center rounded-full text-malina-700 transition hover:bg-white active:scale-90"
                              >
                                <Minus size={14} />
                              </button>
                              <span className="min-w-6 text-center text-[13.5px] font-bold text-malina-900">
                                {qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => setQty(product.id, qty + 1)}
                                aria-label="+"
                                className="grid size-7 place-items-center rounded-full text-malina-700 transition hover:bg-white active:scale-90"
                              >
                                <Plus size={14} />
                              </button>
                            </div>

                            <span className="text-right text-[14px] font-extrabold text-malina-800">
                              {product.price == null ? (
                                <span className="text-[12.5px] font-bold text-malina-600">
                                  {t("cart.priceOnRequest")}
                                </span>
                              ) : (
                                <>
                                  {formatSum(product.price * qty)}
                                  <span className="ml-1 text-[11px] font-semibold text-ink-soft">
                                    {t("common.sum")}
                                  </span>
                                </>
                              )}
                            </span>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>

                {/* Pastki panel */}
                <footer className="shrink-0 space-y-3 border-t border-malina-200 bg-white px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 sm:px-6">
                  <div className="flex items-end justify-between">
                    <span className="text-[14px] font-semibold text-ink-soft">
                      {t("cart.total")}
                    </span>
                    <span className="text-right">
                      <span className="block font-display text-2xl font-extrabold leading-none text-malina-900">
                        {formatSum(total)}
                        <span className="ml-1 text-[13px] font-semibold text-ink-soft">
                          {t("common.sum")}
                        </span>
                      </span>
                      {hasOnRequest && (
                        <span className="mt-1 block text-[11.5px] text-malina-600">
                          + {t("cart.priceOnRequest").toLowerCase()}
                        </span>
                      )}
                    </span>
                  </div>

                  <p className="text-[11.5px] leading-snug text-ink-soft/75">
                    {t("cart.note")}
                  </p>

                  <Button size="lg" className="w-full" onClick={openCheckout}>
                    {t("cart.checkout")}
                  </Button>

                  <button
                    type="button"
                    onClick={() => {
                      clear();
                      toast(t("toast.cleared"));
                    }}
                    className="w-full py-1 text-[13px] font-semibold text-ink-soft/70 transition hover:text-malina-700"
                  >
                    {t("cart.clear")}
                  </button>
                </footer>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
