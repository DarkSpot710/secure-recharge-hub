import { Shield, Lock, BadgeCheck, Clock, Users, Award } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

const TrustBadges = () => {
  const { t } = useLanguage();

  const badges = [
    { icon: Shield, ...t.badges.secure },
    { icon: Lock, ...t.badges.encrypted },
    { icon: BadgeCheck, ...t.badges.verified },
    { icon: Clock, ...t.badges.available },
    { icon: Users, ...t.badges.users },
    { icon: Award, ...t.badges.satisfaction },
  ];

  return (
    <section className="py-12 border-y border-border bg-card/50">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {badges.map((badge, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center p-4 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-3">
                <badge.icon className="h-6 w-6 text-accent" />
              </div>
              <h4 className="font-semibold text-sm text-foreground">{badge.title}</h4>
              <p className="text-xs text-muted-foreground mt-1">{badge.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;
