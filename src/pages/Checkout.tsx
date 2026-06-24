import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  UtensilsCrossed,
  ShoppingBag,
  Truck,
  CreditCard,
  Banknote,
} from "lucide-react";
import { useCartStore } from "@/store/cart";
import { useAuthStore } from "@/store/auth";
import { useTranslation } from "@/hooks/useTranslation";
import type { PickupType, Order } from "@/types";

interface ContactForm {
  fullName: string;
  phone: string;
  email: string;
  address: string;
}

type PaymentMethod = "credit-card" | "cash";

export default function Checkout() {
  const navigate = useNavigate();
  const items = useCartStore((s) => s.items);
  const getSubtotal = useCartStore((s) => s.getSubtotal);
  const getTax = useCartStore((s) => s.getTax);
  const getTotal = useCartStore((s) => s.getTotal);
  const clearCart = useCartStore((s) => s.clearCart);
  const currentUser = useAuthStore((s) => s.currentUser);
  const { t } = useTranslation();

  const [pickupType, setPickupType] = useState<PickupType>("dine-in");
  const [contact, setContact] = useState<ContactForm>({
    fullName: "",
    phone: "",
    email: "",
    address: "",
  });
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("credit-card");
  const [errors, setErrors] = useState<Partial<ContactForm>>({});
  const [submitting, setSubmitting] = useState(false);

  const subtotal = getSubtotal();
  const tax = getTax();
  const total = getTotal();

  useEffect(() => {
    if (items.length === 0) {
      navigate("/cart");
    }
  }, [items.length, navigate]);

  useEffect(() => {
    if (!currentUser) {
      navigate(`/login?returnUrl=${encodeURIComponent("/checkout")}`);
    }
  }, [currentUser, navigate]);

  useEffect(() => {
    if (currentUser) {
      setContact((prev) => ({
        ...prev,
        fullName: prev.fullName || currentUser.name,
        phone: prev.phone || currentUser.phone,
        email: prev.email || currentUser.email,
      }));
    }
  }, [currentUser]);

  const pickupOptions: {
    type: PickupType;
    label: string;
    icon: React.ReactNode;
  }[] = [
    { type: "dine-in", label: t.checkout.dineIn, icon: <UtensilsCrossed className="w-6 h-6" /> },
    { type: "takeout", label: t.checkout.takeout, icon: <ShoppingBag className="w-6 h-6" /> },
    { type: "delivery", label: t.checkout.delivery, icon: <Truck className="w-6 h-6" /> },
  ];

  const validate = (): boolean => {
    const newErrors: Partial<ContactForm> = {};
    if (!contact.fullName.trim()) newErrors.fullName = t.checkout.nameRequired;
    if (!contact.phone.trim()) newErrors.phone = t.checkout.phoneRequired;
    if (!contact.email.trim()) newErrors.email = t.checkout.emailRequired;
    if (pickupType === "delivery" && !contact.address.trim())
      newErrors.address = t.checkout.addressRequired;
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);

    const order: Order = {
      id: `SM-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`,
      pickupType,
      customerName: contact.fullName,
      phone: contact.phone,
      email: contact.email,
      address: contact.address,
      notes: "",
      items: [...items],
      subtotal,
      tax,
      total,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(order),
      });
      if (!res.ok) throw new Error("Failed to place order");
      clearCart();
      navigate(`/confirmation?orderId=${order.id}`);
    } catch {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full px-4 py-3 font-body bg-brand-white/5 border border-brand-white/10 rounded-md text-brand-white placeholder:text-brand-white/30 focus:border-brand-gold focus:outline-none transition-colors";

  if (items.length === 0) return null;

  if (!currentUser) return null;

  return (
    <div className="min-h-screen bg-brand-black section-padding">
      <div className="container mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="font-display text-4xl md:text-5xl text-brand-white">
            {t.checkout.title}
          </h1>
          <div className="w-16 h-0.5 bg-brand-gold mx-auto mt-4" />
        </motion.div>

        <form onSubmit={handleSubmit} className="space-y-12">
          {/* Pickup Type */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h2 className="font-display text-2xl text-brand-white mb-6">
              {t.checkout.pickupType}
            </h2>
            <div className="grid grid-cols-3 gap-4">
              {pickupOptions.map((option) => (
                <button
                  key={option.type}
                  type="button"
                  onClick={() => setPickupType(option.type)}
                  className={`flex flex-col items-center gap-3 p-5 rounded-xl border-2 transition-all duration-300 ${
                    pickupType === option.type
                      ? "border-brand-gold bg-brand-gold/5"
                      : "border-brand-white/10 bg-transparent hover:border-brand-white/20"
                  }`}
                >
                  <span className={pickupType === option.type ? "text-brand-gold" : "text-brand-white/40"}>
                    {option.icon}
                  </span>
                  <span
                    className={`font-body text-sm font-semibold tracking-wider uppercase ${
                      pickupType === option.type ? "text-brand-gold" : "text-brand-white/50"
                    }`}
                  >
                    {option.label}
                  </span>
                </button>
              ))}
            </div>
          </motion.section>

          {/* Contact Information */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h2 className="font-display text-2xl text-brand-white mb-6">
              {t.checkout.contactInfo}
            </h2>
            <div className="space-y-4">
              <div>
                <label className="font-body text-sm font-semibold text-brand-white/60 uppercase tracking-wider block mb-2">
                  {t.checkout.fullName} <span className="text-brand-vermillion">*</span>
                </label>
                <input
                  type="text"
                  value={contact.fullName}
                  onChange={(e) => setContact({ ...contact, fullName: e.target.value })}
                  className={`${inputClass} ${errors.fullName ? "border-brand-vermillion" : ""}`}
                  placeholder="John Doe"
                />
                {errors.fullName && (
                  <p className="font-body text-xs text-brand-vermillion mt-1">{errors.fullName}</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="font-body text-sm font-semibold text-brand-white/60 uppercase tracking-wider block mb-2">
                    {t.checkout.phone} <span className="text-brand-vermillion">*</span>
                  </label>
                  <input
                    type="tel"
                    value={contact.phone}
                    onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                    className={`${inputClass} ${errors.phone ? "border-brand-vermillion" : ""}`}
                    placeholder="(555) 123-4567"
                  />
                  {errors.phone && (
                    <p className="font-body text-xs text-brand-vermillion mt-1">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label className="font-body text-sm font-semibold text-brand-white/60 uppercase tracking-wider block mb-2">
                    {t.checkout.email} <span className="text-brand-vermillion">*</span>
                  </label>
                  <input
                    type="email"
                    value={contact.email}
                    onChange={(e) => setContact({ ...contact, email: e.target.value })}
                    className={`${inputClass} ${errors.email ? "border-brand-vermillion" : ""}`}
                    placeholder="john@example.com"
                  />
                  {errors.email && (
                    <p className="font-body text-xs text-brand-vermillion mt-1">{errors.email}</p>
                  )}
                </div>
              </div>

              {pickupType === "delivery" && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <label className="font-body text-sm font-semibold text-brand-white/60 uppercase tracking-wider block mb-2">
                    {t.checkout.deliveryAddress} <span className="text-brand-vermillion">*</span>
                  </label>
                  <input
                    type="text"
                    value={contact.address}
                    onChange={(e) => setContact({ ...contact, address: e.target.value })}
                    className={`${inputClass} ${errors.address ? "border-brand-vermillion" : ""}`}
                    placeholder="123 Main St, Apt 4B, New York, NY 10001"
                  />
                  {errors.address && (
                    <p className="font-body text-xs text-brand-vermillion mt-1">{errors.address}</p>
                  )}
                </motion.div>
              )}
            </div>
          </motion.section>

          {/* Order Summary */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h2 className="font-display text-2xl text-brand-white mb-6">
              {t.checkout.orderSummary}
            </h2>
            <div className="bg-brand-white/5 border border-brand-white/10 rounded-xl p-6">
              <div className="space-y-3">
                {items.map((item) => (
                  <div key={item.menuItemId} className="flex justify-between items-center font-body">
                    <span className="text-brand-white/70">
                      {item.name} <span className="text-brand-white/40">x{item.quantity}</span>
                    </span>
                    <span className="text-brand-white font-medium">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="h-px bg-brand-white/10 my-4" />

              <div className="space-y-2 font-body">
                <div className="flex justify-between text-brand-white/60">
                  <span>{t.checkout.subtotal}</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-brand-white/60">
                  <span>{t.checkout.tax}</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="h-px bg-brand-white/10 my-2" />
                <div className="flex justify-between text-brand-white text-xl font-semibold">
                  <span>{t.checkout.total}</span>
                  <span className="text-brand-gold">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Payment */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h2 className="font-display text-2xl text-brand-white mb-6">
              {t.checkout.payment}
            </h2>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <button
                type="button"
                onClick={() => setPaymentMethod("credit-card")}
                className={`flex items-center justify-center gap-3 p-4 rounded-xl border-2 transition-all duration-300 ${
                  paymentMethod === "credit-card"
                    ? "border-brand-gold bg-brand-gold/5"
                    : "border-brand-white/10 bg-transparent hover:border-brand-white/20"
                }`}
              >
                <CreditCard className={`w-5 h-5 ${paymentMethod === "credit-card" ? "text-brand-gold" : "text-brand-white/40"}`} />
                <span className={`font-body text-sm font-semibold tracking-wider uppercase ${paymentMethod === "credit-card" ? "text-brand-gold" : "text-brand-white/50"}`}>
                  {t.checkout.creditCard}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod("cash")}
                className={`flex items-center justify-center gap-3 p-4 rounded-xl border-2 transition-all duration-300 ${
                  paymentMethod === "cash"
                    ? "border-brand-gold bg-brand-gold/5"
                    : "border-brand-white/10 bg-transparent hover:border-brand-white/20"
                }`}
              >
                <Banknote className={`w-5 h-5 ${paymentMethod === "cash" ? "text-brand-gold" : "text-brand-white/40"}`} />
                <span className={`font-body text-sm font-semibold tracking-wider uppercase ${paymentMethod === "cash" ? "text-brand-gold" : "text-brand-white/50"}`}>
                  {t.checkout.cash}
                </span>
              </button>
            </div>

            {paymentMethod === "credit-card" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                <div>
                  <label className="font-body text-sm font-semibold text-brand-white/60 uppercase tracking-wider block mb-2">
                    {t.checkout.cardNumber}
                  </label>
                  <input type="text" className={inputClass} placeholder="4242 4242 4242 4242" maxLength={19} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-body text-sm font-semibold text-brand-white/60 uppercase tracking-wider block mb-2">
                      {t.checkout.expiryDate}
                    </label>
                    <input type="text" className={inputClass} placeholder="MM/YY" maxLength={5} />
                  </div>
                  <div>
                    <label className="font-body text-sm font-semibold text-brand-white/60 uppercase tracking-wider block mb-2">
                      {t.checkout.cvv}
                    </label>
                    <input type="text" className={inputClass} placeholder="123" maxLength={4} />
                  </div>
                </div>
              </motion.div>
            )}
          </motion.section>

          {/* Submit */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <button
              type="submit"
              disabled={submitting}
              className="btn-gold-filled w-full text-center disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? "..." : t.checkout.placeOrder}
            </button>
          </motion.div>
        </form>
      </div>
    </div>
  );
}
