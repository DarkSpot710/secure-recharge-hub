import { Link } from "react-router-dom";
import { Shield, Lock, Mail, Phone } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-gradient-primary text-primary-foreground">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Sécuriser Recharge" className="h-12 w-12 object-contain rounded-lg bg-white/10 p-1" />
              <div>
                <span className="font-serif text-lg font-bold text-primary-foreground">Sécuriser</span>
                <span className="font-serif text-lg font-bold text-sky-light ml-1">Recharge</span>
              </div>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed max-w-md">
              Votre plateforme de confiance pour sécuriser et authentifier vos recharges prépayées. 
              Protection maximale contre les fraudes.
            </p>
            <div className="flex items-center gap-4 mt-4">
              <div className="flex items-center gap-2 text-xs text-primary-foreground/70">
                <Shield className="h-4 w-4" />
                <span>SSL sécurisé</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-primary-foreground/70">
                <Lock className="h-4 w-4" />
                <span>Données chiffrées</span>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold mb-4 text-primary-foreground">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/a-propos" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  À propos
                </Link>
              </li>
              <li>
                <Link to="/remboursement" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Remboursement
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/mentions-legales" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Mentions légales
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-primary-foreground">Contact</h4>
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

        <div className="border-t border-primary-foreground/10 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-primary-foreground/50">
            © {new Date().getFullYear()} Sécuriser Recharge. Tous droits réservés.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/mentions-legales" className="text-xs text-primary-foreground/50 hover:text-primary-foreground/70 transition-colors">
              Mentions légales
            </Link>
            <Link to="/contact" className="text-xs text-primary-foreground/50 hover:text-primary-foreground/70 transition-colors">
              Politique de confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
