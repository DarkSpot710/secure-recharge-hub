import Layout from "@/components/layout/Layout";

const Legal = () => {
  return (
    <Layout>
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-navy mb-8 animate-slide-up">
              Mentions légales
            </h1>

            <div className="prose prose-slate max-w-none">
              <div className="bg-card rounded-xl p-8 shadow-card mb-8 animate-slide-up" style={{ animationDelay: "100ms" }}>
                <h2 className="font-serif text-2xl font-bold text-navy mb-4">Éditeur du site</h2>
                <p className="text-muted-foreground mb-4">
                  <strong className="text-foreground">Sécuriser Recharge</strong><br />
                  Société par actions simplifiée (SAS)<br />
                  Capital social : 10 000 €<br />
                  RCS Paris : 123 456 789<br />
                  SIRET : 123 456 789 00001<br />
                  TVA intracommunautaire : FR 12 345678901
                </p>
                <p className="text-muted-foreground">
                  <strong className="text-foreground">Siège social :</strong><br />
                  123 Avenue de la Sécurité<br />
                  75001 Paris, France
                </p>
              </div>

              <div className="bg-card rounded-xl p-8 shadow-card mb-8 animate-slide-up" style={{ animationDelay: "150ms" }}>
                <h2 className="font-serif text-2xl font-bold text-navy mb-4">Directeur de la publication</h2>
                <p className="text-muted-foreground">
                  M. Jean Dupont, en qualité de Président de la société Sécuriser Recharge.
                </p>
              </div>

              <div className="bg-card rounded-xl p-8 shadow-card mb-8 animate-slide-up" style={{ animationDelay: "200ms" }}>
                <h2 className="font-serif text-2xl font-bold text-navy mb-4">Hébergement</h2>
                <p className="text-muted-foreground">
                  Le site securiser-recharge.fr est hébergé par :<br />
                  <strong className="text-foreground">Lovable</strong><br />
                  Plateforme de développement web<br />
                  support@lovable.dev
                </p>
              </div>

              <div className="bg-card rounded-xl p-8 shadow-card mb-8 animate-slide-up" style={{ animationDelay: "250ms" }}>
                <h2 className="font-serif text-2xl font-bold text-navy mb-4">Propriété intellectuelle</h2>
                <p className="text-muted-foreground mb-4">
                  L'ensemble du contenu de ce site (textes, images, vidéos, logos, icônes, sons, logiciels, etc.) 
                  est protégé par le droit d'auteur et le droit de propriété intellectuelle.
                </p>
                <p className="text-muted-foreground">
                  Toute reproduction, représentation, modification, publication, transmission, dénaturation, 
                  totale ou partielle du site ou de son contenu, par quelque procédé que ce soit, et sur quelque 
                  support que ce soit est interdite sans l'autorisation écrite préalable de Sécuriser Recharge.
                </p>
              </div>

              <div className="bg-card rounded-xl p-8 shadow-card mb-8 animate-slide-up" style={{ animationDelay: "300ms" }}>
                <h2 className="font-serif text-2xl font-bold text-navy mb-4">Protection des données personnelles</h2>
                <p className="text-muted-foreground mb-4">
                  Conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi 
                  Informatique et Libertés du 6 janvier 1978 modifiée, vous disposez d'un droit d'accès, 
                  de rectification, d'effacement et de portabilité de vos données personnelles.
                </p>
                <p className="text-muted-foreground mb-4">
                  <strong className="text-foreground">Responsable du traitement :</strong> Sécuriser Recharge<br />
                  <strong className="text-foreground">Finalité :</strong> Gestion des demandes de vérification et de sécurisation<br />
                  <strong className="text-foreground">Durée de conservation :</strong> Les données sont supprimées après traitement
                </p>
                <p className="text-muted-foreground">
                  Pour exercer vos droits, contactez-nous à : <strong className="text-foreground">dpo@securiser-recharge.fr</strong>
                </p>
              </div>

              <div className="bg-card rounded-xl p-8 shadow-card mb-8 animate-slide-up" style={{ animationDelay: "350ms" }}>
                <h2 className="font-serif text-2xl font-bold text-navy mb-4">Cookies</h2>
                <p className="text-muted-foreground mb-4">
                  Ce site utilise des cookies pour améliorer l'expérience utilisateur et réaliser des 
                  statistiques de visite. En poursuivant votre navigation, vous acceptez l'utilisation de ces cookies.
                </p>
                <p className="text-muted-foreground">
                  Vous pouvez configurer votre navigateur pour refuser les cookies ou être alerté lors de 
                  leur utilisation.
                </p>
              </div>

              <div className="bg-card rounded-xl p-8 shadow-card mb-8 animate-slide-up" style={{ animationDelay: "400ms" }}>
                <h2 className="font-serif text-2xl font-bold text-navy mb-4">Limitation de responsabilité</h2>
                <p className="text-muted-foreground mb-4">
                  Sécuriser Recharge s'efforce d'assurer l'exactitude des informations diffusées sur ce site, 
                  mais ne peut garantir l'absence d'erreurs ou d'omissions.
                </p>
                <p className="text-muted-foreground">
                  L'utilisateur reconnaît utiliser ces informations sous sa seule responsabilité. 
                  Sécuriser Recharge ne pourra être tenu responsable des dommages directs ou indirects 
                  résultant de l'utilisation du site.
                </p>
              </div>

              <div className="bg-card rounded-xl p-8 shadow-card animate-slide-up" style={{ animationDelay: "450ms" }}>
                <h2 className="font-serif text-2xl font-bold text-navy mb-4">Droit applicable</h2>
                <p className="text-muted-foreground">
                  Les présentes mentions légales sont régies par le droit français. 
                  En cas de litige, les tribunaux de Paris seront seuls compétents.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Legal;
