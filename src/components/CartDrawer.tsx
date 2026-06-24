import { Link } from "react-router-dom";
import { X, Plus, Minus, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCartStore } from "@/store/cart";
import { useTranslation } from "@/hooks/useTranslation";

export default function CartDrawer() {
  const items = useCartStore((s) => s.items);
  const isCartOpen = useCartStore((s) => s.isCartOpen);
  const closeCart = useCartStore((s) => s.closeCart);
  const removeItem = useCartStore((s) => s.removeItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const getSubtotal = useCartStore((s) => s.getSubtotal);
  const getTax = useCartStore((s) => s.getTax);
  const getTotal = useCartStore((s) => s.getTotal);

  const subtotal = getSubtotal();
  const tax = getTax();
  const total = getTotal();
  const { t } = useTranslation();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-black/60"
            onClick={closeCart}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 250 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-brand-black shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-brand-white/10 px-6 py-5">
              <h2 className="font-display text-xl tracking-wider text-brand-gold">
                {t.cart.yourOrder}
              </h2>
              <button
                onClick={closeCart}
                className="text-brand-white/60 transition-colors hover:text-brand-white"
                aria-label="Close cart"
              >
                <X size={22} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-4">
                  <p className="font-body text-brand-white/40">
                    {t.cart.empty}
                  </p>
                  <Link
                    to="/menu"
                    onClick={closeCart}
                    className="font-body text-sm text-brand-gold underline underline-offset-4 transition-colors hover:text-brand-gold-light"
                  >
                    {t.cart.browseMenu}
                  </Link>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((item) => (
                    <li
                      key={item.menuItemId}
                      className="flex gap-4 border-b border-brand-white/5 pb-4"
                    >
                      {/* Thumbnail */}
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-16 w-16 flex-shrink-0 rounded-md object-cover"
                      />

                      {/* Details */}
                      <div className="flex flex-1 flex-col">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-body text-sm font-medium text-brand-white">
                              {item.name}
                            </h4>
                          </div>
                          <button
                            onClick={() => removeItem(item.menuItemId)}
                            className="text-brand-white/30 transition-colors hover:text-brand-vermillion"
                            aria-label={`Remove ${item.name}`}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                          <span className="font-body text-sm text-brand-gold">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>

                          {/* Quantity controls */}
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() =>
                                updateQuantity(item.menuItemId, item.quantity - 1)
                              }
                              className="flex h-6 w-6 items-center justify-center rounded border border-brand-white/20 text-brand-white/60 transition-colors hover:border-brand-gold hover:text-brand-gold"
                              aria-label="Decrease quantity"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="w-6 text-center font-body text-sm text-brand-white">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(item.menuItemId, item.quantity + 1)
                              }
                              className="flex h-6 w-6 items-center justify-center rounded border border-brand-white/20 text-brand-white/60 transition-colors hover:border-brand-gold hover:text-brand-gold"
                              aria-label="Increase quantity"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer totals */}
            {items.length > 0 && (
              <div className="border-t border-brand-white/10 px-6 py-5">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="font-body text-sm text-brand-white/60">
                      {t.cart.subtotal}
                    </span>
                    <span className="font-body text-sm text-brand-white">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-body text-sm text-brand-white/60">
                      {t.cart.tax}
                    </span>
                    <span className="font-body text-sm text-brand-white">
                      ${tax.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-brand-white/10 pt-2">
                    <span className="font-body text-sm font-semibold text-brand-white">
                      {t.cart.total}
                    </span>
                    <span className="font-body text-sm font-semibold text-brand-gold">
                      ${total.toFixed(2)}
                    </span>
                  </div>
                </div>

                <Link
                  to="/cart"
                  onClick={closeCart}
                  className="mt-4 block w-full rounded bg-brand-gold py-3 text-center font-body text-sm font-semibold uppercase tracking-wider text-brand-black transition-colors hover:bg-brand-gold-light"
                >
                  {t.cart.checkout}
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
