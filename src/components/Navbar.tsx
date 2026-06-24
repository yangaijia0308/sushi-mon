import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ShoppingBag, Menu, X, Globe, User, LogOut } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCartStore } from "@/store/cart";
import { useAuthStore } from "@/store/auth";
import { useLanguageStore } from "@/store/language";
import { useTranslation } from "@/hooks/useTranslation";
import { localeNames, type Locale } from "@/i18n/translations";

const navLinkKeys = ["menu", "about", "contact"] as const;
const navLinkHrefs: Record<string, string> = {
  menu: "/menu",
  about: "/#about",
  contact: "/#contact",
};

const locales: Locale[] = ["es", "en", "zh"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const totalItems = useCartStore((s) => s.getTotalItems());
  const openCart = useCartStore((s) => s.openCart);
  const currentUser = useAuthStore((s) => s.currentUser);
  const logout = useAuthStore((s) => s.logout);
  const locale = useLanguageStore((s) => s.locale);
  const setLocale = useLanguageStore((s) => s.setLocale);
  const { t } = useTranslation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const handleNavClick = (href: string) => {
    if (href.startsWith("/#")) {
      const id = href.slice(2);
      if (location.pathname !== "/") {
        navigate("/");
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }
    }
    setMobileOpen(false);
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-brand-black/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-4 py-4 lg:px-8">
        {/* Logo */}
        <Link
          to="/"
          className="font-display text-2xl tracking-wider text-brand-gold transition-colors hover:text-brand-gold-light"
        >
          SUSHI MON
        </Link>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinkKeys.map((key) => (
            <button
              key={key}
              onClick={() => handleNavClick(navLinkHrefs[key])}
              className="font-body text-sm uppercase tracking-widest text-brand-white/80 transition-colors hover:text-brand-gold"
            >
              {t.nav[key]}
            </button>
          ))}
        </div>

        {/* Right side: Auth + Lang + Cart + Mobile toggle */}
        <div className="flex items-center gap-4">
          {/* Auth section - desktop */}
          <div className="hidden md:flex items-center gap-3">
            {currentUser ? (
              <>
                <span className="font-body text-xs text-brand-white/50">
                  {t.auth.welcome} {currentUser.name}
                </span>
                <Link
                  to="/my-orders"
                  className="font-body text-xs uppercase tracking-wider text-brand-white/60 transition-colors hover:text-brand-gold"
                >
                  {t.myOrders.title}
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1 font-body text-xs text-brand-white/40 transition-colors hover:text-brand-gold"
                  aria-label={t.auth.logout}
                >
                  <LogOut size={14} />
                  <span className="hidden lg:inline">{t.auth.logout}</span>
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="flex items-center gap-1.5 font-body text-xs uppercase tracking-wider text-brand-white/60 transition-colors hover:text-brand-gold"
              >
                <User size={16} />
                {t.auth.login}
              </Link>
            )}
          </div>

          {/* Language Switcher */}
          <div className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-1.5 text-brand-white/80 transition-colors hover:text-brand-gold"
              aria-label="Change language"
            >
              <Globe size={18} />
              <span className="hidden sm:inline font-body text-xs uppercase tracking-wider">
                {locale.toUpperCase()}
              </span>
            </button>

            <AnimatePresence>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-full mt-2 w-36 rounded-md border border-brand-white/10 bg-brand-black/95 backdrop-blur-md py-1 shadow-xl"
                >
                  {locales.map((l) => (
                    <button
                      key={l}
                      onClick={() => {
                        setLocale(l);
                        setLangOpen(false);
                      }}
                      className={`flex w-full items-center gap-2 px-4 py-2 font-body text-sm transition-colors ${
                        locale === l
                          ? "text-brand-gold bg-brand-gold/5"
                          : "text-brand-white/60 hover:text-brand-white hover:bg-brand-white/5"
                      }`}
                    >
                      <span>{localeNames[l]}</span>
                      {locale === l && (
                        <span className="ml-auto text-brand-gold text-xs">✓</span>
                      )}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Cart */}
          <button
            onClick={openCart}
            className="relative text-brand-white/80 transition-colors hover:text-brand-gold"
            aria-label="Open cart"
          >
            <ShoppingBag size={22} />
            {totalItems > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-brand-gold text-[10px] font-bold text-brand-black">
                {totalItems}
              </span>
            )}
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-brand-white/80 transition-colors hover:text-brand-gold md:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile overlay menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-0 z-50 flex flex-col items-center justify-center bg-brand-black"
          >
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute right-6 top-5 text-brand-white/80 transition-colors hover:text-brand-gold"
              aria-label="Close menu"
            >
              <X size={28} />
            </button>

            <nav className="flex flex-col items-center gap-8">
              {navLinkKeys.map((key, i) => (
                <motion.button
                  key={key}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => handleNavClick(navLinkHrefs[key])}
                  className="font-display text-3xl tracking-wider text-brand-white transition-colors hover:text-brand-gold"
                >
                  {t.nav[key]}
                </motion.button>
              ))}

              {/* Mobile auth section */}
              {currentUser ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center gap-4"
                >
                  <span className="font-body text-sm text-brand-white/50">
                    {t.auth.welcome} {currentUser.name}
                  </span>
                  <Link
                    to="/my-orders"
                    onClick={() => setMobileOpen(false)}
                    className="font-display text-2xl tracking-wider text-brand-white transition-colors hover:text-brand-gold"
                  >
                    {t.myOrders.title}
                  </Link>
                  <button
                    onClick={() => { handleLogout(); setMobileOpen(false); }}
                    className="flex items-center gap-2 font-body text-sm text-brand-white/40 transition-colors hover:text-brand-gold"
                  >
                    <LogOut size={16} />
                    {t.auth.logout}
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 font-display text-2xl tracking-wider text-brand-white transition-colors hover:text-brand-gold"
                  >
                    <User size={24} />
                    {t.auth.login}
                  </Link>
                </motion.div>
              )}

              {/* Mobile language switcher */}
              <div className="flex gap-3 mt-4">
                {locales.map((l) => (
                  <button
                    key={l}
                    onClick={() => {
                      setLocale(l);
                      setMobileOpen(false);
                    }}
                    className={`rounded-full px-4 py-1.5 font-body text-sm transition-all ${
                      locale === l
                        ? "bg-brand-gold text-brand-black font-semibold"
                        : "border border-brand-white/20 text-brand-white/50 hover:text-brand-gold hover:border-brand-gold"
                    }`}
                  >
                    {localeNames[l]}
                  </button>
                ))}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
