import { Link } from "react-router-dom";
import { Instagram, Facebook, Mail } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-brand-black text-brand-white">
      <div className="container mx-auto px-4 py-16 lg:px-8">
        {/* Top section */}
        <div className="grid gap-12 md:grid-cols-3">
          {/* Brand */}
          <div>
            <h3 className="font-display text-2xl tracking-wider text-brand-gold">
              SUSHI MON
            </h3>
            <p className="mt-3 font-body text-sm leading-relaxed text-brand-white/60">
              {t.footer.tagline}
            </p>
            <div className="mt-6 flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-white/50 transition-colors hover:text-brand-gold"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-white/50 transition-colors hover:text-brand-gold"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="mailto:hello@sushimon.com"
                className="text-brand-white/50 transition-colors hover:text-brand-gold"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-body text-sm font-semibold uppercase tracking-widest text-brand-gold">
              {t.footer.quickLinks}
            </h4>
            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  to="/menu"
                  className="font-body text-sm text-brand-white/60 transition-colors hover:text-brand-gold"
                >
                  {t.nav.menu}
                </Link>
              </li>
              <li>
                <a
                  href="/#about"
                  className="font-body text-sm text-brand-white/60 transition-colors hover:text-brand-gold"
                >
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a
                  href="/#contact"
                  className="font-body text-sm text-brand-white/60 transition-colors hover:text-brand-gold"
                >
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-body text-sm font-semibold uppercase tracking-widest text-brand-gold">
              {t.footer.hours}
            </h4>
            <div className="mt-4 space-y-2">
              <p className="font-body text-sm text-brand-white/60">
                {t.footer.monSun}
              </p>
              <p className="font-body text-sm text-brand-white/80">
                11:30 AM – 10:00 PM
              </p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 border-t border-brand-white/10 pt-8 text-center">
          <p className="font-body text-xs text-brand-white/40">
            &copy; {new Date().getFullYear()} SUSHI MON. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
