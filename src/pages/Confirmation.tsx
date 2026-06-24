import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle, Clock, UtensilsCrossed, ShoppingBag, Truck } from "lucide-react";
import type { Order, OrderStatus } from "@/types";
import { useTranslation } from "@/hooks/useTranslation";

const statusColors: Record<OrderStatus, string> = {
  pending: "bg-yellow-500/20 text-yellow-400",
  confirmed: "bg-blue-500/20 text-blue-400",
  preparing: "bg-orange-500/20 text-orange-400",
  ready: "bg-green-500/20 text-green-400",
  completed: "bg-brand-gold/20 text-brand-gold",
  cancelled: "bg-red-500/20 text-red-400",
};

export default function Confirmation() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [order, setOrder] = useState<Order | null>(null);
  const [currentStatus, setCurrentStatus] = useState<OrderStatus | null>(null);
  const { t } = useTranslation();

  const orderId = searchParams.get("orderId");

  useEffect(() => {
    if (!orderId) {
      navigate("/");
      return;
    }

    const fetchOrder = async () => {
      try {
        const res = await fetch(`/api/orders/${orderId}`);
        if (!res.ok) throw new Error("Order not found");
        const data: Order = await res.json();
        setOrder(data);
        setCurrentStatus(data.status);
      } catch {
        navigate("/");
      }
    };

    fetchOrder();

    // Poll for status updates every 5 seconds
    const interval = setInterval(async () => {
      try {
        const res = await fetch(`/api/orders/${orderId}`);
        if (res.ok) {
          const data: Order = await res.json();
          setCurrentStatus(data.status);
          setOrder(data);
        }
      } catch {
        // ignore polling errors
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [orderId, navigate]);

  if (!order) return null;

  const displayStatus = currentStatus ?? order.status;

  const estimatedTime =
    order.pickupType === "delivery" ? t.confirmation.delivery : t.confirmation.dineInTakeout;

  const pickupLabel =
    order.pickupType === "dine-in"
      ? t.checkout.dineIn
      : order.pickupType === "takeout"
        ? t.checkout.takeout
        : t.checkout.delivery;

  const PickupIcon =
    order.pickupType === "dine-in"
      ? UtensilsCrossed
      : order.pickupType === "takeout"
        ? ShoppingBag
        : Truck;

  return (
    <div className="min-h-screen bg-brand-black section-padding">
      <div className="container mx-auto max-w-2xl">
        <div className="text-center">
          <motion.div
            initial={{ scale: 0.3, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 12, duration: 0.6 }}
            className="mb-8"
          >
            <CheckCircle className="w-20 h-20 mx-auto text-brand-matcha" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="font-display text-4xl md:text-5xl text-brand-white mb-4"
          >
            {t.confirmation.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="font-body text-3xl font-bold text-brand-gold mb-6"
          >
            {order.id}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="inline-flex items-center gap-2 bg-brand-white/5 border border-brand-white/10 px-6 py-3 rounded-full mb-10"
          >
            <Clock className="w-5 h-5 text-brand-gold" />
            <span className="font-body text-brand-white/70">
              {t.confirmation.estimatedTime}{" "}
              <span className="font-semibold text-brand-white">{estimatedTime}</span>
            </span>
          </motion.div>
        </div>

        {/* Track Order Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="bg-brand-white/5 border border-brand-white/10 rounded-xl p-6 md:p-8 mb-4"
        >
          <h2 className="font-display text-xl text-brand-white mb-4">
            {t.confirmation.trackOrder}
          </h2>
          <div className="flex items-center gap-3">
            <span className="font-body text-sm text-brand-white/50">
              {t.confirmation.orderStatus}
            </span>
            <span
              className={`inline-flex items-center rounded-full px-3 py-1 font-body text-xs font-semibold uppercase tracking-wider ${statusColors[displayStatus]}`}
            >
              {t.orderStatuses[displayStatus]}
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-brand-white/5 border border-brand-white/10 rounded-xl p-6 md:p-8 mt-4"
        >
          <div className="flex items-center gap-3 mb-6 pb-6 border-b border-brand-white/10">
            <PickupIcon className="w-5 h-5 text-brand-gold" />
            <span className="font-body font-semibold text-brand-white">{pickupLabel}</span>
          </div>

          <div className="space-y-2 mb-6 pb-6 border-b border-brand-white/10 font-body text-sm">
            <div className="flex justify-between">
              <span className="text-brand-white/50">{t.confirmation.name}</span>
              <span className="text-brand-white">{order.customerName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-brand-white/50">{t.confirmation.phone}</span>
              <span className="text-brand-white">{order.phone}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-brand-white/50">{t.confirmation.email}</span>
              <span className="text-brand-white">{order.email}</span>
            </div>
            {order.pickupType === "delivery" && order.address && (
              <div className="flex justify-between">
                <span className="text-brand-white/50">{t.confirmation.address}</span>
                <span className="text-brand-white text-right max-w-[60%]">{order.address}</span>
              </div>
            )}
            {order.notes && (
              <div className="flex justify-between">
                <span className="text-brand-white/50">{t.confirmation.notes}</span>
                <span className="text-brand-white text-right max-w-[60%]">{order.notes}</span>
              </div>
            )}
          </div>

          <div className="space-y-3 mb-6 pb-6 border-b border-brand-white/10">
            {order.items.map((item) => (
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

          <div className="space-y-2 font-body">
            <div className="flex justify-between text-brand-white/60">
              <span>{t.checkout.subtotal}</span>
              <span>${order.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-brand-white/60">
              <span>{t.checkout.tax}</span>
              <span>${order.tax.toFixed(2)}</span>
            </div>
            <div className="h-px bg-brand-white/10 my-2" />
            <div className="flex justify-between text-brand-white text-xl font-semibold">
              <span>{t.checkout.total}</span>
              <span className="text-brand-gold">${order.total.toFixed(2)}</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="text-center mt-10"
        >
          <Link to="/" className="btn-gold">
            {t.confirmation.backToHome}
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
