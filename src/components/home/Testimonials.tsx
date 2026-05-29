import { Star, Quote } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

const testimonialsData = [
  { name: "Marie Dupont", city: "Paris", avatar: "MD" },
  { name: "Thomas Bernard", city: "Lyon", avatar: "TB" },
  { name: "Sophie Martin", city: "Marseille", avatar: "SM" },
  { name: "Jean-Pierre Lefèvre", city: "Toulouse", avatar: "JL" },
  { name: "Émilie Rousseau", city: "Bordeaux", avatar: "ER" },
  { name: "Lucas Moreau", city: "Nantes", avatar: "LM" },
];

const Testimonials = () => {
  const { t } = useLanguage();

  return (
    <section className="py-16 bg-secondary/30">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy mb-4">
            {t.testimonials.title}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t.testimonials.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonialsData.map((person, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-6 shadow-card hover:shadow-elevated transition-shadow duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-accent flex items-center justify-center text-accent-foreground font-bold text-sm flex-shrink-0">
                  {person.avatar}
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">{person.name}</h4>
                  <p className="text-sm text-muted-foreground">{person.city}</p>
                </div>
                <Quote className="h-6 w-6 text-accent/30 ml-auto" />
              </div>

              <p className="text-foreground/80 text-sm leading-relaxed mb-4">
                "{t.testimonials.items[index].text}"
              </p>

              <div className="flex items-center gap-1">
                {Array(5).fill(null).map((_, i) => (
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
