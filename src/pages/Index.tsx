import { Shield, Lock, CheckCircle, RefreshCcw } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import RechargeForm from "@/components/home/RechargeForm";
import Testimonials from "@/components/home/Testimonials";
import TrustBadges from "@/components/home/TrustBadges";
import { Button } from "@/components/ui/button";

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-12 md:py-20">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full text-accent text-sm font-medium mb-6 animate-fade-in">
              <Shield className="h-4 w-4" />
              Plateforme officielle de sécurisation
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-navy mb-6 animate-slide-up">
              Sécurisez vos{" "}
              <span className="text-gradient">recharges prépayées</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed animate-slide-up" style={{ animationDelay: "100ms" }}>
              Protégez-vous contre les fraudes en authentifiant et sécurisant vos codes de recharge 
              PCS, Transcash, Neosurf, Google Play, iTunes, Steam et plus encore.
            </p>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center gap-6 mb-12 animate-fade-in" style={{ animationDelay: "200ms" }}>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Lock className="h-4 w-4 text-success" />
              <span>Connexion sécurisée SSL</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <CheckCircle className="h-4 w-4 text-success" />
              <span>Service 100% gratuit</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Shield className="h-4 w-4 text-success" />
              <span>Données confidentielles</span>
            </div>
          </div>

          {/* Refund Button */}
          <div className="flex justify-center mb-8">
            <Button asChild variant="outline" size="lg" className="gap-2">
              <Link to="/remboursement">
                <RefreshCcw className="h-5 w-5" />
                Demander un remboursement
              </Link>
            </Button>
          </div>

          {/* Form Section */}
          <RechargeForm />
        </div>
      </section>

      {/* Trust Badges */}
      <TrustBadges />

      {/* Testimonials */}
      <Testimonials />

      {/* CTA Section */}
      <section className="py-16 bg-gradient-primary">
        <div className="container text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Protégez vos achats dès maintenant
          </h2>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto mb-8">
            Ne prenez plus de risques avec vos recharges prépayées. Notre service de sécurisation 
            vous protège contre les arnaques et les codes invalides.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-primary-foreground/10 rounded-lg text-primary-foreground text-sm">
              <Shield className="h-4 w-4" />
              Vérification instantanée
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-primary-foreground/10 rounded-lg text-primary-foreground text-sm">
              <Lock className="h-4 w-4" />
              100% confidentiel
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-primary-foreground/10 rounded-lg text-primary-foreground text-sm">
              <CheckCircle className="h-4 w-4" />
              Support réactif
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
