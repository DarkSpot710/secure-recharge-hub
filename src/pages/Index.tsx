import ImageCarousel from "@/components/home/ImageCarousel";
import { Shield, Lock, CheckCircle } from "lucide-react";
import Layout from "@/components/layout/Layout";
import RechargeForm from "@/components/home/RechargeForm";
import Testimonials from "@/components/home/Testimonials";
import TrustBadges from "@/components/home/TrustBadges";
import PartnersBanner from "@/components/home/PartnersBanner";
import { useLanguage } from "@/i18n/LanguageContext";

const Index = () => {
  const { t } = useLanguage();

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-12 md:py-20">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full text-accent text-sm font-medium mb-6 animate-fade-in">
              <Shield className="h-4 w-4" />
              {t.index.badge}
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-navy mb-6 animate-slide-up">
              {t.index.title1}{" "}
              <span className="text-gradient">{t.index.title2}</span>
            </h1>

            <ImageCarousel />
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center gap-6 mb-12 animate-fade-in" style={{ animationDelay: "200ms" }}>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Lock className="h-4 w-4 text-success" />
              <span>{t.index.trustSSL}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <CheckCircle className="h-4 w-4 text-success" />
              <span>{t.index.trustFree}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Shield className="h-4 w-4 text-success" />
              <span>{t.index.trustConfidential}</span>
            </div>
          </div>

          {/* Form Section */}
          <RechargeForm />
        </div>
      </section>

      {/* Partners Banner */}
      <PartnersBanner />

      {/* Trust Badges */}
      <TrustBadges />

      {/* Testimonials */}
      <Testimonials />

      {/* CTA Section */}
      <section className="py-16 bg-gradient-primary">
        <div className="container text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            {t.index.ctaTitle}
          </h2>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto mb-8">
            {t.index.ctaDesc}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-primary-foreground/10 rounded-lg text-primary-foreground text-sm">
              <Shield className="h-4 w-4" />
              {t.index.ctaInstant}
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-primary-foreground/10 rounded-lg text-primary-foreground text-sm">
              <Lock className="h-4 w-4" />
              {t.index.ctaConfidential}
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-primary-foreground/10 rounded-lg text-primary-foreground text-sm">
              <CheckCircle className="h-4 w-4" />
              {t.index.ctaSupport}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
