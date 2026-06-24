import { useState } from "react";
import { useNavigate, useLocation, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAuthStore } from "@/store/auth";
import { useTranslation } from "@/hooks/useTranslation";

type Tab = "login" | "register";

export default function Login() {
  const [tab, setTab] = useState<Tab>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { t } = useTranslation();
  const login = useAuthStore((s) => s.login);
  const register = useAuthStore((s) => s.register);

  const from =
    searchParams.get("returnUrl") ||
    (location.state as { from?: string })?.from ||
    "/";

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const success = await login(email, password);
    setLoading(false);
    if (success) {
      navigate(from, { replace: true });
    } else {
      setError(t.auth.wrongCredentials);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const success = await register(name, email, phone, password);
    setLoading(false);
    if (success) {
      navigate(from, { replace: true });
    } else {
      setError(t.auth.emailExists);
    }
  };

  return (
    <div className="min-h-screen bg-brand-black section-padding flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        {/* Tabs */}
        <div className="flex mb-8 border-b border-brand-white/10">
          {(["login", "register"] as Tab[]).map((tabKey) => (
            <button
              key={tabKey}
              onClick={() => {
                setTab(tabKey);
                setError("");
              }}
              className={`flex-1 pb-4 font-display text-lg tracking-wide transition-colors relative ${
                tab === tabKey
                  ? "text-brand-gold"
                  : "text-brand-white/40 hover:text-brand-white/60"
              }`}
            >
              {tabKey === "login" ? t.auth.login : t.auth.register}
              {tab === tabKey && (
                <motion.div
                  layoutId="auth-tab-indicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gold"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {tab === "login" ? (
            <motion.form
              key="login"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              onSubmit={handleLogin}
              className="space-y-5"
            >
              <div>
                <label className="block font-body text-sm text-brand-white/50 mb-2">
                  {t.auth.email}
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-brand-white/5 border border-brand-white/10 rounded-lg px-4 py-3 font-body text-brand-white placeholder-brand-white/30 focus:outline-none focus:border-brand-gold/50 transition-colors"
                  placeholder={t.auth.email}
                />
              </div>

              <div>
                <label className="block font-body text-sm text-brand-white/50 mb-2">
                  {t.auth.password}
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full bg-brand-white/5 border border-brand-white/10 rounded-lg px-4 py-3 font-body text-brand-white placeholder-brand-white/30 focus:outline-none focus:border-brand-gold/50 transition-colors"
                  placeholder={t.auth.password}
                />
              </div>

              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-body text-sm text-red-400"
                >
                  {error}
                </motion.p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn-gold w-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "..." : t.auth.loginButton}
              </button>

              <p className="text-center font-body text-sm text-brand-white/40">
                {t.auth.noAccount}{" "}
                <button
                  type="button"
                  onClick={() => {
                    setTab("register");
                    setError("");
                  }}
                  className="text-brand-gold hover:underline"
                >
                  {t.auth.register}
                </button>
              </p>
            </motion.form>
          ) : (
            <motion.form
              key="register"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              onSubmit={handleRegister}
              className="space-y-5"
            >
              <div>
                <label className="block font-body text-sm text-brand-white/50 mb-2">
                  {t.auth.name}
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full bg-brand-white/5 border border-brand-white/10 rounded-lg px-4 py-3 font-body text-brand-white placeholder-brand-white/30 focus:outline-none focus:border-brand-gold/50 transition-colors"
                  placeholder={t.auth.name}
                />
              </div>

              <div>
                <label className="block font-body text-sm text-brand-white/50 mb-2">
                  {t.auth.email}
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-brand-white/5 border border-brand-white/10 rounded-lg px-4 py-3 font-body text-brand-white placeholder-brand-white/30 focus:outline-none focus:border-brand-gold/50 transition-colors"
                  placeholder={t.auth.email}
                />
              </div>

              <div>
                <label className="block font-body text-sm text-brand-white/50 mb-2">
                  {t.auth.phone}
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="w-full bg-brand-white/5 border border-brand-white/10 rounded-lg px-4 py-3 font-body text-brand-white placeholder-brand-white/30 focus:outline-none focus:border-brand-gold/50 transition-colors"
                  placeholder={t.auth.phone}
                />
              </div>

              <div>
                <label className="block font-body text-sm text-brand-white/50 mb-2">
                  {t.auth.password}
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full bg-brand-white/5 border border-brand-white/10 rounded-lg px-4 py-3 font-body text-brand-white placeholder-brand-white/30 focus:outline-none focus:border-brand-gold/50 transition-colors"
                  placeholder={t.auth.password}
                />
              </div>

              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-body text-sm text-red-400"
                >
                  {error}
                </motion.p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn-gold w-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "..." : t.auth.registerButton}
              </button>

              <p className="text-center font-body text-sm text-brand-white/40">
                {t.auth.hasAccount}{" "}
                <button
                  type="button"
                  onClick={() => {
                    setTab("login");
                    setError("");
                  }}
                  className="text-brand-gold hover:underline"
                >
                  {t.auth.login}
                </button>
              </p>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
