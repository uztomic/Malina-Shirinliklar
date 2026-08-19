import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft, Check, ClipboardCopy, MessageCircle, Phone, Send, X,
} from "lucide-react";
import Button from "./Button";
import Berry from "./Berry";
import { useLang } from "../../i18n";
import { useCart } from "../../context/CartContext";
import { useToast } from "../../context/ToastContext";
import { branches } from "../../data/branches";
import { isValidPhone, maskPhone, todayISO } from "../../lib/format";
import {
  buildOrderText, callShop, copyText, sendViaTelegram, sendViaWhatsapp,
} from "../../lib/order";
import { useFocusTrap, useLockBodyScroll } from "../../lib/useUi";

const EMPTY = {
  name: "", phone: "", branch: "", delivery: false, date: "", time: "", note: "",
};

const inputBase =
  "w-full rounded-xl border-2 bg-white px-4 py-3 text-[15px] text-ink outline-none " +
  "transition-colors placeholder:text-ink-soft/45 focus:border-malina-500";

export default function CheckoutModal() {
  const { t, tv } = useLang();
  const toast = useToast();
  const { items, isCheckout, closeCheckout, clear } = useCart();

  const [step, setStep] = useState("form"); // form | send | done
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sentVia, setSentVia] = useState(null);

  const panelRef = useFocusTrap(isCheckout, closeCheckout);
  useLockBodyScroll(isCheckout);

  const orderText = useMemo(
    () => (items.length ? buildOrderText(items, form, { t, tv }) : ""),
    [items, form, t, tv]
  );

  const set = (key) => (e) => {
    const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm((f) => ({ ...f, [key]: key === "phone" ? maskPhone(value) : value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = t("checkout.errName");
    if (!isValidPhone(form.phone)) next.phone = t("checkout.errPhone");
    if (!form.delivery && !form.branch) next.branch = t("checkout.errBranch");
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = (e) => {
    e.preventDefault();
    if (validate()) setStep("send");
  };

  const finish = (via) => {
    setSentVia(via);
    setStep("done");
    clear();
  };

  const onTelegram = async () => {
    const copied = await sendViaTelegram(orderText);
    toast(copied ? t("toast.copied") : t("toast.copyFail"), {
      type: copied ? "success" : "error",
    });
    finish("telegram");
  };

  const onWhatsapp = () => {
    sendViaWhatsapp(orderText);
    finish("whatsapp");
  };

  const onCall = async () => {
    await copyText(orderText);
    callShop();
    finish("call");
  };

  const onCopy = async () => {
    const ok = await copyText(orderText);
    toast(ok ? t("toast.copied") : t("toast.copyFail"), { type: ok ? "success" : "error" });
  };

  const close = () => {
    closeCheckout();
    // yopilgach boshlang'ich holatga qaytamiz
    setTimeout(() => {
      setStep("form");
      setErrors({});
      setSentVia(null);
      if (step === "done") setForm(EMPTY);
    }, 300);
  };

  const err = (key) =>
    errors[key] ? "border-red-400 focus:border-red-500" : "border-malina-200";

  return (
    <AnimatePresence>
      {isCheckout && (
        <>
          <motion.div
            key="checkout-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={close}
            className="fixed inset-0 z-[110] bg-malina-950/60 backdrop-blur-sm"
          />

          <motion.div
            key="checkout-panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={t("checkout.title")}
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="fixed inset-x-0 bottom-0 z-[115] flex max-h-[92svh] flex-col overflow-hidden rounded-t-3xl bg-malina-50 shadow-lift
                       sm:inset-0 sm:m-auto sm:h-fit sm:max-h-[90svh] sm:w-[min(34rem,92vw)] sm:rounded-3xl"
          >
            <span
              aria-hidden="true"
              className="mx-auto mt-3 h-1.5 w-12 shrink-0 rounded-full bg-malina-300 sm:hidden"
            />

            {/* Sarlavha */}
            <header className="flex shrink-0 items-center justify-between gap-3 border-b border-malina-200 px-5 py-4 sm:px-7 sm:py-5">
              <div className="flex items-center gap-2.5">
                {step === "send" && (
                  <button
                    type="button"
                    onClick={() => setStep("form")}
                    aria-label={t("checkout.back")}
                    className="grid size-9 place-items-center rounded-full bg-white text-malina-700 shadow-soft transition hover:bg-malina-100"
                  >
                    <ArrowLeft size={17} />
                  </button>
                )}
                <div className="leading-tight">
                  <h2 className="font-display text-xl font-bold text-malina-900">
                    {step === "done" ? t("checkout.successTitle") : t("checkout.title")}
                  </h2>
                  {step === "form" && (
                    <p className="text-[12.5px] text-ink-soft">{t("checkout.subtitle")}</p>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={close}
                aria-label={t("common.close")}
                className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-malina-700 shadow-soft transition hover:bg-malina-100 active:scale-95"
              >
                <X size={19} />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-7">
              {/* ─────────── 1. Forma ─────────── */}
              {step === "form" && (
                <form id="checkout-form" onSubmit={submit} className="space-y-4" noValidate>
                  <div>
                    <label htmlFor="ck-name" className="mb-1.5 block text-[13px] font-bold text-malina-900">
                      {t("checkout.name")} <span className="text-malina-500">*</span>
                    </label>
                    <input
                      id="ck-name"
                      value={form.name}
                      onChange={set("name")}
                      placeholder={t("checkout.namePh")}
                      autoComplete="name"
                      className={`${inputBase} ${err("name")}`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-[12.5px] font-medium text-red-500">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="ck-phone" className="mb-1.5 block text-[13px] font-bold text-malina-900">
                      {t("checkout.phone")} <span className="text-malina-500">*</span>
                    </label>
                    <input
                      id="ck-phone"
                      type="tel"
                      inputMode="tel"
                      value={form.phone}
                      onChange={set("phone")}
                      placeholder={t("checkout.phonePh")}
                      autoComplete="tel"
                      className={`${inputBase} ${err("phone")}`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-[12.5px] font-medium text-red-500">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="ck-branch" className="mb-1.5 block text-[13px] font-bold text-malina-900">
                      {t("checkout.branch")}{" "}
                      {!form.delivery && <span className="text-malina-500">*</span>}
                    </label>
                    <select
                      id="ck-branch"
                      value={form.branch}
                      onChange={set("branch")}
                      disabled={form.delivery}
                      className={`${inputBase} ${err("branch")} disabled:opacity-50`}
                    >
                      <option value="">{t("checkout.branchPh")}</option>
                      {branches.map((b) => (
                        <option key={b.id} value={`${tv(b.city)} (${tv(b.landmark)})`}>
                          {tv(b.city)} — {tv(b.landmark)}
                        </option>
                      ))}
                    </select>
                    {errors.branch && (
                      <p className="mt-1.5 text-[12.5px] font-medium text-red-500">{errors.branch}</p>
                    )}
                  </div>

                  <label className="flex cursor-pointer items-center gap-3 rounded-xl bg-white px-4 py-3 ring-1 ring-malina-200">
                    <input
                      type="checkbox"
                      checked={form.delivery}
                      onChange={set("delivery")}
                      className="size-5 shrink-0 accent-malina-700"
                    />
                    <span className="text-[14px] font-semibold text-malina-900">
                      {t("checkout.delivery")}
                    </span>
                  </label>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="ck-date" className="mb-1.5 block text-[13px] font-bold text-malina-900">
                        {t("checkout.date")}
                        <span className="ml-1 font-normal text-ink-soft/60">
                          ({t("common.optional")})
                        </span>
                      </label>
                      <input
                        id="ck-date"
                        type="date"
                        min={todayISO()}
                        value={form.date}
                        onChange={set("date")}
                        className={`${inputBase} border-malina-200`}
                      />
                    </div>
                    <div>
                      <label htmlFor="ck-time" className="mb-1.5 block text-[13px] font-bold text-malina-900">
                        {t("checkout.time")}
                        <span className="ml-1 font-normal text-ink-soft/60">
                          ({t("common.optional")})
                        </span>
                      </label>
                      <input
                        id="ck-time"
                        type="time"
                        min="08:00"
                        max="21:00"
                        value={form.time}
                        onChange={set("time")}
                        className={`${inputBase} border-malina-200`}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="ck-note" className="mb-1.5 block text-[13px] font-bold text-malina-900">
                      {t("checkout.note")}
                      <span className="ml-1 font-normal text-ink-soft/60">
                        ({t("common.optional")})
                      </span>
                    </label>
                    <textarea
                      id="ck-note"
                      rows={3}
                      value={form.note}
                      onChange={set("note")}
                      placeholder={t("checkout.notePh")}
                      className={`${inputBase} resize-none border-malina-200`}
                    />
                  </div>
                </form>
              )}

              {/* ─────────── 2. Yuborish ─────────── */}
              {step === "send" && (
                <div className="space-y-4">
                  <div>
                    <p className="mb-2 text-[13px] font-bold text-malina-900">
                      {t("checkout.preview")}
                    </p>
                    <pre className="max-h-52 overflow-y-auto whitespace-pre-wrap rounded-2xl bg-white p-4 font-sans text-[12.5px] leading-relaxed text-ink-soft ring-1 ring-malina-200">
                      {orderText}
                    </pre>
                    <button
                      type="button"
                      onClick={onCopy}
                      className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-bold text-malina-700 transition hover:text-malina-900"
                    >
                      <ClipboardCopy size={15} />
                      {t("checkout.copy")}
                    </button>
                  </div>

                  <p className="pt-1 text-[13px] font-bold text-malina-900">
                    {t("checkout.sendTitle")}
                  </p>

                  <div className="space-y-2.5">
                    <Button size="lg" className="w-full" onClick={onTelegram}>
                      <Send size={18} />
                      {t("checkout.sendTelegram")}
                    </Button>

                    <Button variant="outline" size="lg" className="w-full" onClick={onWhatsapp}>
                      <MessageCircle size={18} />
                      {t("checkout.sendWhatsapp")}
                    </Button>

                    <Button variant="ghost" size="md" className="w-full" onClick={onCall}>
                      <Phone size={17} />
                      {t("checkout.sendCall")}
                    </Button>
                  </div>
                </div>
              )}

              {/* ─────────── 3. Tayyor ─────────── */}
              {step === "done" && (
                <div className="flex flex-col items-center gap-4 py-6 text-center">
                  <motion.span
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 320, damping: 18 }}
                    className="relative grid size-20 place-items-center rounded-full bg-gradient-to-br from-malina-600 to-malina-800 text-white"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 animate-pulse-ring rounded-full bg-malina-500/50"
                    />
                    <Check size={38} strokeWidth={3} />
                  </motion.span>

                  <h3 className="font-display text-2xl font-bold text-malina-900">
                    {t("checkout.successTitle")}
                  </h3>

                  <p className="max-w-sm text-[14.5px] leading-relaxed text-ink-soft">
                    {sentVia === "whatsapp"
                      ? t("checkout.successTextWa")
                      : t("checkout.successText")}
                  </p>

                  <Berry className="mt-2 size-12 opacity-60" />

                  <Button variant="outline" size="md" className="mt-2" onClick={close}>
                    {t("checkout.done")}
                  </Button>
                </div>
              )}
            </div>

            {/* Pastki tugma (faqat formada) */}
            {step === "form" && (
              <footer className="shrink-0 border-t border-malina-200 bg-white px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 sm:px-7">
                <Button type="submit" form="checkout-form" size="lg" className="w-full">
                  {t("cart.checkout")}
                </Button>
              </footer>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
