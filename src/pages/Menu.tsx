import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, X, Flame, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/cart";
import { useTranslation } from "@/hooks/useTranslation";
import { useMenu } from "@/hooks/useMenu";
import type { LocalizedMenuItem } from "@/hooks/useMenu";

const categoryKeyMap: Record<string, string> = {
  nigiri: "nigiri",
  sashimi: "sashimi",
  "signature-rolls": "signatureRolls",
  appetizers: "appetizers",
  drinks: "drinks",
  desserts: "desserts",
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Menu() {
  const { categories, items: localizedItems, loading } = useMenu();
  const [activeSlug, setActiveSlug] = useState(categories[0]?.slug || "nigiri");
  const [selectedItem, setSelectedItem] = useState<LocalizedMenuItem | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [addedFeedback, setAddedFeedback] = useState<string | null>(null);
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const totalItems = useCartStore((s) => s.getTotalItems());
  const getSubtotal = useCartStore((s) => s.getSubtotal);
  const { t } = useTranslation();

  const filteredItems = useMemo(
    () => localizedItems.filter((item) => item.categoryId === categories.find((c) => c.slug === activeSlug)?.id),
    [activeSlug, localizedItems, categories]
  );

  const handleAddToCart = (item: LocalizedMenuItem) => {
    addItem({
      menuItemId: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      quantity,
      specialInstructions,
    });
    setAddedFeedback(item.id);
    setTimeout(() => setAddedFeedback(null), 1500);
    setSelectedItem(null);
    setQuantity(1);
    setSpecialInstructions("");
  };

  const handleQuickAdd = (item: LocalizedMenuItem) => {
    addItem({
      menuItemId: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      specialInstructions: "",
    });
    setAddedFeedback(item.id);
    setTimeout(() => setAddedFeedback(null), 1500);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-brand-black flex items-center justify-center">
        <div className="font-display text-2xl text-brand-gold animate-pulse">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-black">
      {/* Page Header */}
      <section className="relative pt-32 pb-16 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-black via-brand-black/95 to-brand-black" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-gold/5 rounded-full blur-3xl" />
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          className="relative z-10"
        >
          <motion.h1
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="font-display text-5xl md:text-6xl text-brand-white"
          >
            {t.menuPage.title}
          </motion.h1>
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-4 font-body text-brand-white/50 text-lg"
          >
            {t.menuPage.subtitle}
          </motion.p>
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mx-auto mt-6 w-16 h-0.5 bg-brand-gold"
          />
        </motion.div>
      </section>

      {/* Category Navigation */}
      <div className="sticky top-[72px] z-30 bg-brand-black/95 backdrop-blur-md border-b border-brand-white/5">
        <div className="container mx-auto px-4">
          <div className="flex gap-1 overflow-x-auto scrollbar-hide py-3">
            {categories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => setActiveSlug(cat.slug)}
                className={`relative flex-shrink-0 px-5 py-2 font-body text-sm uppercase tracking-wider transition-colors duration-300 ${
                  activeSlug === cat.slug
                    ? "text-brand-gold"
                    : "text-brand-white/40 hover:text-brand-white/70"
                }`}
              >
                {t.categories[categoryKeyMap[cat.slug] as keyof typeof t.categories]}
                {activeSlug === cat.slug && (
                  <motion.div
                    layoutId="category-underline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gold"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Items Grid */}
      <section className="container mx-auto px-4 py-12">
        <motion.div
          key={activeSlug}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group cursor-pointer overflow-hidden rounded-lg border border-brand-white/5 bg-brand-black/50 transition-all duration-300 hover:border-brand-gold/20 hover:shadow-lg hover:shadow-brand-gold/5"
              onClick={() => {
                setSelectedItem(item);
                setQuantity(1);
                setSpecialInstructions("");
              }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 flex gap-2">
                  {item.isNew && (
                    <span className="rounded bg-brand-matcha px-2 py-0.5 font-body text-[10px] font-bold uppercase tracking-wider text-white">
                      {t.menuPage.new}
                    </span>
                  )}
                  {item.popular && (
                    <span className="rounded bg-brand-gold px-2 py-0.5 font-body text-[10px] font-bold uppercase tracking-wider text-brand-black">
                      {t.menuPage.popular}
                    </span>
                  )}
                  {item.spicy && (
                    <span className="flex items-center gap-1 rounded bg-brand-vermillion px-2 py-0.5 font-body text-[10px] font-bold uppercase tracking-wider text-white">
                      <Flame size={10} /> {t.menuPage.spicy}
                    </span>
                  )}
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg text-brand-white group-hover:text-brand-gold transition-colors duration-300">
                      {item.name}
                    </h3>
                  </div>
                  <span className="font-body text-lg font-semibold text-brand-gold">
                    ${item.price}
                  </span>
                </div>
                <p className="mt-2 font-body text-sm text-brand-white/50 line-clamp-2">
                  {item.description}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  {item.allergens.length > 0 && (
                    <div className="flex gap-1.5">
                      {item.allergens.map((a) => (
                        <span
                          key={a}
                          className="rounded-full border border-brand-white/10 px-2 py-0.5 font-body text-[10px] text-brand-white/30"
                        >
                          {a}
                        </span>
                      ))}
                    </div>
                  )}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleQuickAdd(item);
                    }}
                    className={`flex-shrink-0 rounded border px-4 py-1.5 font-body text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                      addedFeedback === item.id
                        ? "border-brand-matcha bg-brand-matcha text-white"
                        : "border-brand-gold/40 text-brand-gold hover:bg-brand-gold hover:text-brand-black"
                    }`}
                  >
                    {addedFeedback === item.id ? t.menuPage.added : t.menuPage.add}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Item Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
              onClick={() => setSelectedItem(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed inset-4 z-50 mx-auto my-auto max-w-3xl max-h-[90vh] overflow-y-auto rounded-lg bg-brand-black border border-brand-white/10 shadow-2xl md:inset-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute right-4 top-4 z-10 rounded-full bg-brand-black/50 p-2 text-brand-white/60 transition-colors hover:text-brand-white"
                aria-label="Close"
              >
                <X size={20} />
              </button>

              <div className="grid md:grid-cols-2">
                <div className="overflow-hidden">
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.name}
                    className="h-full w-full object-cover min-h-[250px]"
                  />
                </div>

                <div className="p-6 md:p-8 flex flex-col">
                  <div>
                    <div className="flex gap-2 mb-3">
                      {selectedItem.isNew && (
                        <span className="rounded bg-brand-matcha px-2 py-0.5 font-body text-[10px] font-bold uppercase tracking-wider text-white">
                          {t.menuPage.new}
                        </span>
                      )}
                      {selectedItem.popular && (
                        <span className="rounded bg-brand-gold px-2 py-0.5 font-body text-[10px] font-bold uppercase tracking-wider text-brand-black">
                          {t.menuPage.popular}
                        </span>
                      )}
                      {selectedItem.spicy && (
                        <span className="flex items-center gap-1 rounded bg-brand-vermillion px-2 py-0.5 font-body text-[10px] font-bold uppercase tracking-wider text-white">
                          <Flame size={10} /> {t.menuPage.spicy}
                        </span>
                      )}
                    </div>
                    <h2 className="font-display text-2xl md:text-3xl text-brand-white">
                      {selectedItem.name}
                    </h2>
                    <p className="mt-4 font-body text-brand-white/60 leading-relaxed">
                      {selectedItem.description}
                    </p>

                    {selectedItem.allergens.length > 0 && (
                      <div className="mt-4">
                        <p className="font-body text-xs uppercase tracking-wider text-brand-white/30 mb-2">
                          {t.menuPage.allergens}
                        </p>
                        <div className="flex gap-2">
                          {selectedItem.allergens.map((a) => (
                            <span
                              key={a}
                              className="rounded-full border border-brand-white/10 px-3 py-1 font-body text-xs text-brand-white/40"
                            >
                              {a}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-auto pt-6">
                    <div className="flex items-center gap-4 mb-4">
                      <span className="font-body text-sm uppercase tracking-wider text-brand-white/50">
                        {t.menuPage.quantity}
                      </span>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                          className="flex h-8 w-8 items-center justify-center rounded border border-brand-white/20 text-brand-white/60 transition-colors hover:border-brand-gold hover:text-brand-gold"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center font-body text-brand-white">
                          {quantity}
                        </span>
                        <button
                          onClick={() => setQuantity(quantity + 1)}
                          className="flex h-8 w-8 items-center justify-center rounded border border-brand-white/20 text-brand-white/60 transition-colors hover:border-brand-gold hover:text-brand-gold"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>

                    <textarea
                      value={specialInstructions}
                      onChange={(e) => setSpecialInstructions(e.target.value)}
                      placeholder={t.menuPage.specialInstructionsOptional}
                      className="w-full rounded border border-brand-white/10 bg-brand-white/5 px-4 py-3 font-body text-sm text-brand-white placeholder:text-brand-white/25 focus:border-brand-gold focus:outline-none transition-colors resize-none"
                      rows={2}
                    />

                    <div className="mt-4 flex items-center justify-between">
                      <span className="font-display text-2xl text-brand-gold">
                        ${(selectedItem.price * quantity).toFixed(2)}
                      </span>
                      <button
                        onClick={() => handleAddToCart(selectedItem)}
                        className="btn-gold-filled"
                      >
                        {t.menuPage.addToCart}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Cart Bar */}
      {totalItems > 0 && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="fixed bottom-0 left-0 right-0 z-30 border-t border-brand-gold/20 bg-brand-black/95 backdrop-blur-md px-4 py-3 md:hidden"
        >
          <button
            onClick={openCart}
            className="flex w-full items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <ShoppingBag size={18} className="text-brand-gold" />
              <span className="font-body text-sm text-brand-white">
                {totalItems} {totalItems === 1 ? t.cart.item : t.cart.items}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-body font-semibold text-brand-gold">
                ${getSubtotal().toFixed(2)}
              </span>
              <span className="rounded bg-brand-gold px-4 py-1.5 font-body text-xs font-semibold uppercase tracking-wider text-brand-black">
                {t.cart.viewCart}
              </span>
            </div>
          </button>
        </motion.div>
      )}
    </div>
  );
}
