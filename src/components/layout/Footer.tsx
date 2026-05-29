import { Link } from "react-router-dom";
import { Shield, Lock, Mail, Phone } from "lucide-react";
import logo from "@/assets/logo.png";
import trustpilot from "@/assets/trustpilot.jpg";
import { useLanguage } from "@/i18n/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-gradient-primary text-primary-foreground">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Sécuriser Recharge" className="h-12 w-12 object-contain rounded-lg bg-white/10 p-1" />
              <div>
                <span className="font-serif text-lg font-bold text-primary-foreground">{t.header.brand1}</span>
                <span className="font-serif text-lg font-bold text-sky-light ml-1">{t.header.brand2}</span>
              </div>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed max-w-md">
              {t.footer.description}
            </p>
            <div className="flex items-center gap-4 mt-4">
              <div className="flex items-center gap-2 text-xs text-primary-foreground/70">
                <Shield className="h-4 w-4" />
                <span>{t.footer.ssl}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-primary-foreground/70">
                <Lock className="h-4 w-4" />
                <span>{t.footer.encrypted}</span>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold mb-4 text-primary-foreground">{t.footer.nav}</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  {t.header.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/remboursement" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  {t.header.nav.refund}
                </Link>
              </li>
              <li>
                <Link to="/mentions-legales" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  {t.header.nav.legal}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-primary-foreground">{t.footer.contact}</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-primary-foreground/70">
                <Mail className="h-4 w-4" />
                <span>contact@securiser-recharge.fr</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-primary-foreground/70">
                <Phone className="h-4 w-4" />
                <span>01 23 45 67 89</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Trustpilot Badge */}
        <div className="flex justify-center mt-8">
          <img
            src={trustpilot}
            alt="Trustpilot - TrustScore 4.7 | 268 avis"
            className="h-16 md:h-20 object-contain"
          />
        </div>

        {/* Description paragraph */}
        <div className="border-t border-primary-foreground/10 mt-8 pt-8">
          <p className="text-sm text-primary-foreground/70 leading-relaxed text-center max-w-3xl mx-auto">
            <strong className="text-primary-foreground">{t.header.brand1} {t.header.brand2}</strong>{" "}
            {t.footer.paragraph}{" "}
            <strong className="text-primary-foreground">{t.header.brand1} {t.header.brand2}</strong>{" "}
            {t.footer.paragraphEnd}
          </p>
        </div>

        <div className="border-t border-primary-foreground/10 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-primary-foreground/50">
            © {new Date().getFullYear()} Sécuriser Recharge. {t.footer.rights}
          </p>
          <div className="flex items-center gap-4">
            <Link to="/mentions-legales" className="text-xs text-primary-foreground/50 hover:text-primary-foreground/70 transition-colors">
              {t.header.nav.legal}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
