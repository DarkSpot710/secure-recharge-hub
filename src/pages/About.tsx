import { Shield, Lock, Users, Target, Eye, Award, CheckCircle } from "lucide-react";
import Layout from "@/components/layout/Layout";

const About = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-navy mb-6 animate-slide-up">
              À propos de <span className="text-gradient">Sécuriser Recharge</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed animate-slide-up" style={{ animationDelay: "100ms" }}>
              Votre partenaire de confiance pour la protection et l'authentification de vos recharges prépayées en France.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-12 bg-card">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-accent/10 rounded-full text-accent text-sm font-medium mb-4">
                  <Target className="h-4 w-4" />
                  Notre mission
                </div>
                <h2 className="font-serif text-3xl font-bold text-navy mb-4">
                  Protéger les consommateurs contre les fraudes
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Face à la multiplication des arnaques liées aux cartes prépayées, nous avons créé Sécuriser Recharge 
                  pour offrir une solution simple, rapide et fiable permettant à chacun de vérifier l'authenticité 
                  de ses codes de recharge.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Notre plateforme utilise des technologies de pointe pour analyser et valider vos codes, 
                  vous protégeant ainsi contre les codes volés, expirés ou frauduleux.
                </p>
              </div>
              <div className="bg-gradient-primary rounded-2xl p-8 text-primary-foreground">
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <CheckCircle className="h-6 w-6 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Vérification instantanée</h4>
                      <p className="text-sm text-primary-foreground/70">Résultats en quelques secondes</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <CheckCircle className="h-6 w-6 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Base de données étendue</h4>
                      <p className="text-sm text-primary-foreground/70">Toutes les marques supportées</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <CheckCircle className="h-6 w-6 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Service gratuit</h4>
                      <p className="text-sm text-primary-foreground/70">Accessible à tous</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-navy mb-4">Nos engagements</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Des valeurs fortes au service de votre sécurité numérique.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-card rounded-xl p-8 shadow-card text-center">
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
                <Shield className="h-8 w-8 text-accent" />
              </div>
              <h3 className="font-serif text-xl font-bold text-navy mb-3">Sécurité maximale</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Nous utilisons un chiffrement SSL 256 bits pour protéger toutes vos données. 
                Vos informations ne sont jamais stockées ni partagées.
              </p>
            </div>

            <div className="bg-card rounded-xl p-8 shadow-card text-center">
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
                <Eye className="h-8 w-8 text-accent" />
              </div>
              <h3 className="font-serif text-xl font-bold text-navy mb-3">Transparence totale</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Nous communiquons clairement sur nos méthodes et nos processus. 
                Aucune zone d'ombre dans notre fonctionnement.
              </p>
            </div>

            <div className="bg-card rounded-xl p-8 shadow-card text-center">
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
                <Users className="h-8 w-8 text-accent" />
              </div>
              <h3 className="font-serif text-xl font-bold text-navy mb-3">Accessibilité</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Notre service est gratuit et accessible à tous, partout en France. 
                Pas d'inscription requise, pas de frais cachés.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Anti-Fraud */}
      <section className="py-16 bg-secondary/30">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="bg-card rounded-2xl p-8 md:p-12 shadow-elevated">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center">
                  <Lock className="h-6 w-6 text-destructive" />
                </div>
                <h2 className="font-serif text-2xl font-bold text-navy">Notre engagement contre la fraude</h2>
              </div>
              <div className="prose prose-sm text-muted-foreground">
                <p className="leading-relaxed mb-4">
                  La fraude aux cartes prépayées représente un fléau croissant en France. Chaque année, 
                  des milliers de consommateurs sont victimes d'arnaques : codes volés, cartes déjà utilisées, 
                  ou pire, transactions frauduleuses utilisant leurs données personnelles.
                </p>
                <p className="leading-relaxed mb-4">
                  <strong className="text-foreground">Sécuriser Recharge</strong> s'engage activement dans la lutte contre ces pratiques malveillantes. 
                  Notre système de vérification permet de détecter les codes suspects et d'alerter les utilisateurs 
                  avant qu'ils ne soient victimes.
                </p>
                <p className="leading-relaxed">
                  En collaboration avec les émetteurs de cartes prépayées et les autorités compétentes, 
                  nous contribuons à créer un écosystème plus sûr pour tous les utilisateurs de recharges prépayées.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-accent/10 rounded-full text-accent text-sm font-medium mb-4">
              <Award className="h-4 w-4" />
              Notre équipe
            </div>
            <h2 className="font-serif text-3xl font-bold text-navy mb-6">
              Une équipe d'experts à votre service
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Notre équipe est composée d'experts en cybersécurité, en systèmes de paiement et en protection des consommateurs. 
              Basée en France, elle travaille quotidiennement pour améliorer notre service et vous offrir 
              la meilleure protection possible.
            </p>
            <div className="grid grid-cols-3 gap-8">
              <div>
                <div className="text-4xl font-bold text-accent mb-2">15+</div>
                <p className="text-sm text-muted-foreground">Experts en sécurité</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-accent mb-2">24/7</div>
                <p className="text-sm text-muted-foreground">Support disponible</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-accent mb-2">5 ans</div>
                <p className="text-sm text-muted-foreground">D'expérience</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
