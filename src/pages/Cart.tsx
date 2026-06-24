import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/cart";
import { useTranslation } from "@/hooks/useTranslation";

export default function Cart() {
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const setSpecialInstructions = useCartStore((s) => s.setSpecialInstructions);
  const getSubtotal = useCartStore((s) => s.getSubtotal);
  const getTax = useCartStore((s) => s.getTax);
  const getTotal = useCartStore((s) => s.getTotal);
  const clearCart = useCartStore((s) => s.clearCart);

  const subtotal = getSubtotal();
  const tax = getTax();
  const total = getTotal();
  const { t } = useTranslation();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-brand-black flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <ShoppingBag size={48} className="mx-auto text-brand-white/20 mb-6" />
          <h1 className="font-display text-3xl text-brand-white mb-3">
            {t.cart.empty}
          </h1>
          <p className="font-body text-brand-white/40 mb-8">
            {t.cart.emptySub}
          </p>
          <Link to="/menu" className="btn-gold">
            {t.cart.browseMenu}
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-black section-padding">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="font-display text-4xl md:text-5xl text-brand-white">
            {t.cart.title}
          </h1>
          <div className="w-16 h-0.5 bg-brand-gold mt-4" />
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <AnimatePresence>
              {items.map((item) => (
                <motion.div
                  key={item.menuItemId}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex gap-4 border-b border-brand-white/5 py-6"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 flex-shrink-0 rounded-md object-cover"
                  />

                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-display text-lg text-brand-white">
                          {item.name}
                        </h3>
                      </div>
                      <button
                        onClick={() => removeItem(item.menuItemId)}
                        className="text-brand-white/30 transition-colors hover:text-brand-vermillion"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() =>
                            updateQuantity(item.menuItemId, item.quantity - 1)
                          }
                          className="flex h-8 w-8 items-center justify-center rounded border border-brand-white/20 text-brand-white/60 transition-colors hover:border-brand-gold hover:text-brand-gold"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center font-body text-brand-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.menuItemId, item.quantity + 1)
                          }
                          className="flex h-8 w-8 items-center justify-center rounded border border-brand-white/20 text-brand-white/60 transition-colors hover:border-brand-gold hover:text-brand-gold"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <span className="font-body text-lg font-semibold text-brand-gold">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>

                    <textarea
                      value={item.specialInstructions}
                      onChange={(e) =>
                        setSpecialInstructions(item.menuItemId, e.target.value)
                      }
                      placeholder={t.cart.specialInstructionsLabel}
                      className="mt-3 w-full rounded border border-brand-white/10 bg-brand-white/5 px-3 py-2 font-body text-xs text-brand-white placeholder:text-brand-white/25 focus:border-brand-gold focus:outline-none transition-colors resize-none"
                      rows={1}
                    />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            <button
              onClick={clearCart}
              className="mt-6 font-body text-sm text-brand-white/30 transition-colors hover:text-brand-vermillion"
            >
              {t.cart.clearCart}
            </button>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-28 rounded-lg border border-brand-white/10 bg-brand-black/50 p-6">
              <h2 className="font-display text-xl text-brand-white mb-6">
                {t.cart.orderSummary}
              </h2>

              <div className="space-y-3 font-body">
                <div className="flex justify-between text-brand-white/60">
                  <span>{t.cart.subtotal}</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-brand-white/60">
                  <span>{t.cart.tax}</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="h-px bg-brand-white/10 my-3" />
                <div className="flex justify-between text-brand-white text-xl font-semibold">
                  <span>{t.cart.total}</span>
                  <span className="text-brand-gold">${total.toFixed(2)}</span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="mt-6 block w-full rounded bg-brand-gold py-3 text-center font-body text-sm font-semibold uppercase tracking-wider text-brand-black transition-colors hover:bg-brand-gold-light"
              >
                {t.cart.checkout}
              </Link>

              <Link
                to="/menu"
                className="mt-3 block text-center font-body text-sm text-brand-white/40 transition-colors hover:text-brand-gold"
              >
                {t.cart.continueShopping}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
