import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronDown, MapPin, Clock, Phone, Instagram, Facebook } from "lucide-react";
import { useCartStore } from "@/store/cart";
import { useTranslation } from "@/hooks/useTranslation";
import { useMenu } from "@/hooks/useMenu";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

export default function Home() {
  const addItem = useCartStore((s) => s.addItem);
  const { t } = useTranslation();
  const { featuredItems } = useMenu();

  return (
    <main>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url("https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dark moody Japanese sushi restaurant interior with warm lighting, wooden counter, minimalist aesthetic, professional photography&image_size=landscape_16_9")`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-black via-brand-black/80 to-brand-black" />

        <motion.div
          className="relative z-10 text-center px-4"
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            variants={fadeUp}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-6xl md:text-8xl font-display text-brand-white tracking-widest leading-none"
          >
            SUSHI MON
          </motion.h1>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-xl md:text-2xl font-display italic text-brand-gold"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="mt-10"
          >
            <Link to="/menu" className="btn-gold">
              {t.hero.cta}
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-6 h-6 text-brand-gold/60" />
        </motion.div>
      </section>

      {/* Featured Section */}
      <section className="section-padding bg-brand-black">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="text-center mb-14"
          >
            <motion.h2
              variants={fadeUp}
              transition={{ duration: 0.7 }}
              className="text-3xl md:text-5xl font-display text-brand-white gold-underline"
            >
              {t.featured.title}
            </motion.h2>
          </motion.div>

          <div className="flex gap-6 overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4 snap-x snap-mandatory">
            {featuredItems.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex-shrink-0 w-72 md:w-80 snap-start"
              >
                <Link to="/menu" className="group block">
                  <div className="overflow-hidden rounded-lg">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </Link>
                <div className="mt-4 flex items-start justify-between gap-2">
                  <Link to="/menu" className="group">
                    <h3 className="font-display text-lg text-brand-white group-hover:text-brand-gold transition-colors duration-300">
                      {item.name}
                    </h3>
                  </Link>
                  <button
                    onClick={() =>
                      addItem({
                        menuItemId: item.id,
                        name: item.name,
                        price: item.price,
                        image: item.image,
                        specialInstructions: "",
                      })
                    }
                    className="shrink-0 w-8 h-8 border border-brand-gold/40 text-brand-gold text-sm font-body font-bold flex items-center justify-center hover:bg-brand-gold hover:text-brand-black transition-colors duration-300"
                    aria-label={`Add ${item.name} to cart`}
                  >
                    +
                  </button>
                </div>
                <p className="mt-2 text-brand-gold font-body font-semibold">
                  ${item.price}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-padding bg-brand-cream">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={stagger}
            >
              <motion.span
                variants={fadeUp}
                transition={{ duration: 0.6 }}
                className="text-brand-gold uppercase tracking-widest text-xs font-body font-semibold"
              >
                {t.about.label}
              </motion.span>

              <motion.h2
                variants={fadeUp}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mt-4 text-3xl md:text-4xl lg:text-5xl font-display text-brand-black leading-tight"
              >
                {t.about.title}
              </motion.h2>

              <motion.p
                variants={fadeUp}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-6 text-brand-black/70 font-body leading-relaxed text-base md:text-lg"
              >
                {t.about.description}
              </motion.p>

              <motion.div
                variants={fadeUp}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-8"
              >
                <Link to="/menu" className="btn-gold">
                  {t.about.cta}
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
              className="overflow-hidden rounded-lg"
            >
              <img
                src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Japanese sushi chef hands carefully preparing nigiri, close-up, warm lighting, dark background, professional photography&image_size=landscape_4_3"
                alt="Sushi chef preparing nigiri"
                className="w-full object-cover rounded-lg"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section id="contact" className="section-padding bg-brand-black">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="grid md:grid-cols-3 gap-8"
          >
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="border border-white/10 p-8 text-center transition-colors duration-300 hover:border-brand-gold/50"
            >
              <MapPin className="w-6 h-6 text-brand-gold mx-auto mb-4" />
              <h3 className="font-display text-xl text-brand-white mb-2">{t.info.visitUs}</h3>
              <p className="font-body text-brand-white/60 text-sm">
                {t.info.address}
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="border border-white/10 p-8 text-center transition-colors duration-300 hover:border-brand-gold/50"
            >
              <Clock className="w-6 h-6 text-brand-gold mx-auto mb-4" />
              <h3 className="font-display text-xl text-brand-white mb-2">{t.info.hours}</h3>
              <p className="font-body text-brand-white/60 text-sm">
                {t.info.hoursDetail}
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="border border-white/10 p-8 text-center transition-colors duration-300 hover:border-brand-gold/50"
            >
              <Phone className="w-6 h-6 text-brand-gold mx-auto mb-4" />
              <h3 className="font-display text-xl text-brand-white mb-2">{t.info.getInTouch}</h3>
              <p className="font-body text-brand-white/60 text-sm">
                {t.info.phone}
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center justify-center gap-6 mt-14"
          >
            <a
              href="#"
              aria-label="Instagram"
              className="text-brand-white/40 hover:text-brand-gold transition-colors duration-300"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="#"
              aria-label="Facebook"
              className="text-brand-white/40 hover:text-brand-gold transition-colors duration-300"
            >
              <Facebook className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
