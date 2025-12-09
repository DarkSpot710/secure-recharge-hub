import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Marie Dupont",
    city: "Paris",
    text: "Service impeccable ! J'ai pu vérifier l'authenticité de ma carte PCS en quelques secondes. Je recommande vivement.",
    rating: 5,
    avatar: "MD",
  },
  {
    name: "Thomas Bernard",
    city: "Lyon",
    text: "Après avoir été victime d'une arnaque, j'utilise maintenant systématiquement Sécuriser Recharge. Un service indispensable.",
    rating: 5,
    avatar: "TB",
  },
  {
    name: "Sophie Martin",
    city: "Marseille",
    text: "Interface simple et intuitive. J'ai sécurisé mes codes Neosurf en quelques clics. Très professionnel.",
    rating: 5,
    avatar: "SM",
  },
  {
    name: "Jean-Pierre Lefèvre",
    city: "Toulouse",
    text: "Excellent service client. Ils m'ont aidé à comprendre le processus et à protéger mes recharges Steam.",
    rating: 5,
    avatar: "JL",
  },
  {
    name: "Émilie Rousseau",
    city: "Bordeaux",
    text: "Rapide, fiable et sécurisé. Exactement ce dont j'avais besoin pour mes achats de cartes cadeaux.",
    rating: 5,
    avatar: "ER",
  },
  {
    name: "Lucas Moreau",
    city: "Nantes",
    text: "Je travaille dans le commerce et j'utilise ce service pour vérifier les recharges de mes clients. Parfait !",
    rating: 5,
    avatar: "LM",
  },
];

const Testimonials = () => {
  return (
    <section className="py-16 bg-secondary/30">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy mb-4">
            Ils nous font confiance
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Découvrez les témoignages de nos utilisateurs satisfaits qui ont sécurisé leurs recharges prépayées.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-6 shadow-card hover:shadow-elevated transition-shadow duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-accent flex items-center justify-center text-accent-foreground font-bold text-sm flex-shrink-0">
                  {testimonial.avatar}
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.city}</p>
                </div>
                <Quote className="h-6 w-6 text-accent/30 ml-auto" />
              </div>

              <p className="text-foreground/80 text-sm leading-relaxed mb-4">
                "{testimonial.text}"
              </p>

              <div className="flex items-center gap-1">
                {Array(testimonial.rating)
                  .fill(null)
                  .map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
