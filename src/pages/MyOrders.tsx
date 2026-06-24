import { useEffect, useState, useCallback } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShoppingBag, UtensilsCrossed, Truck } from "lucide-react";
import type { Order, OrderStatus, PickupType } from "@/types";
import { useAuthStore } from "@/store/auth";
import { useTranslation } from "@/hooks/useTranslation";

const statusColors: Record<OrderStatus, string> = {
  pending: "bg-yellow-500/20 text-yellow-400",
  confirmed: "bg-blue-500/20 text-blue-400",
  preparing: "bg-orange-500/20 text-orange-400",
  ready: "bg-green-500/20 text-green-400",
  completed: "bg-brand-gold/20 text-brand-gold",
  cancelled: "bg-red-500/20 text-red-400",
};

const pickupIcons: Record<PickupType, typeof ShoppingBag> = {
  "dine-in": UtensilsCrossed,
  takeout: ShoppingBag,
  delivery: Truck,
};

export default function MyOrders() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const currentUser = useAuthStore((s) => s.currentUser);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!currentUser) {
      navigate("/login", { state: { from: "/my-orders" }, replace: true });
    }
  }, [currentUser, navigate]);

  const fetchOrders = useCallback(async () => {
    if (!currentUser) return;
    try {
      const res = await fetch(`/api/orders?email=${encodeURIComponent(currentUser.email)}`);
      if (res.ok) {
        const data = await res.json();
        setOrders(Array.isArray(data) ? data : []);
      }
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }, [currentUser]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  // Poll for status updates every 10 seconds
  useEffect(() => {
    if (!currentUser) return;
    const interval = setInterval(fetchOrders, 10000);
    return () => clearInterval(interval);
  }, [currentUser, fetchOrders]);

  if (!currentUser) return null;

  const getPickupLabel = (type: PickupType) => {
    switch (type) {
      case "dine-in": return t.checkout.dineIn;
      case "takeout": return t.checkout.takeout;
      case "delivery": return t.checkout.delivery;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-brand-black flex items-center justify-center">
        <div className="font-display text-2xl text-brand-gold animate-pulse">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-black section-padding">
      <div className="container mx-auto max-w-3xl">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-display text-4xl md:text-5xl text-brand-white mb-2"
        >
          {t.myOrders.title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-body text-brand-white/50 mb-10"
        >
          {t.auth.welcome}, {currentUser.name}
        </motion.p>

        {orders.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-center py-20"
          >
            <p className="font-display text-2xl text-brand-white/60 mb-2">
              {t.myOrders.noOrders}
            </p>
            <p className="font-body text-brand-white/40 mb-8">
              {t.myOrders.noOrdersSub}
            </p>
            <Link to="/menu" className="btn-gold">
              {t.myOrders.browseMenu}
            </Link>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {orders.map((order, index) => {
              const PickupIcon = pickupIcons[order.pickupType];
              return (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 * index }}
                  className="bg-brand-white/5 border border-brand-white/10 rounded-xl p-6"
                >
                  {/* Header */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-4 border-b border-brand-white/10">
                    <span className="font-body text-lg font-semibold text-brand-gold">
                      {order.id}
                    </span>
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 font-body text-xs font-semibold uppercase tracking-wider ${statusColors[order.status]}`}
                    >
                      {t.orderStatuses[order.status]}
                    </span>
                  </div>

                  {/* Info grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 pb-4 border-b border-brand-white/10 font-body text-sm">
                    <div>
                      <span className="text-brand-white/50">{t.myOrders.orderDate}</span>
                      <p className="text-brand-white mt-1">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <span className="text-brand-white/50">{t.myOrders.status}</span>
                      <p className="text-brand-white mt-1">
                        {t.orderStatuses[order.status]}
                      </p>
                    </div>
                    <div>
                      <span className="text-brand-white/50">{t.myOrders.pickupType}</span>
                      <p className="flex items-center gap-1.5 text-brand-white mt-1">
                        <PickupIcon className="w-4 h-4 text-brand-gold" />
                        {getPickupLabel(order.pickupType)}
                      </p>
                    </div>
                    <div>
                      <span className="text-brand-white/50">{t.myOrders.total}</span>
                      <p className="text-brand-gold font-semibold text-lg mt-0.5">
                        ${order.total.toFixed(2)}
                      </p>
                    </div>
                  </div>

                  {/* Items */}
                  <div>
                    <span className="font-body text-sm text-brand-white/50 mb-2 block">
                      {t.myOrders.items}
                    </span>
                    <div className="space-y-1.5">
                      {order.items.map((item) => (
                        <div
                          key={item.menuItemId}
                          className="flex justify-between items-center font-body text-sm"
                        >
                          <span className="text-brand-white/70">
                            {item.name}{" "}
                            <span className="text-brand-white/40">x{item.quantity}</span>
                          </span>
                          <span className="text-brand-white font-medium">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
