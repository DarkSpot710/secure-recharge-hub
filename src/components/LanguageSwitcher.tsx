import { useLanguage } from "@/i18n/LanguageContext";
import { Language } from "@/i18n/translations";

const flags: Record<Language, string> = {
  fr: "🇫🇷",
  en: "🇬🇧",
  es: "🇪🇸",
};

const labels: Record<Language, string> = {
  fr: "FR",
  en: "EN",
  es: "ES",
};

const LanguageSwitcher = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-1 rounded-lg border border-border bg-background/50 p-1">
      {(["fr", "en", "es"] as Language[]).map((lang) => (
        <button
          key={lang}
          onClick={() => setLanguage(lang)}
          className={`flex items-center gap-1 px-2 py-1 rounded-md text-xs font-semibold transition-all ${
            language === lang
              ? "bg-accent text-accent-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground hover:bg-secondary"
          }`}
          title={lang.toUpperCase()}
        >
          <span>{flags[lang]}</span>
          <span>{labels[lang]}</span>
        </button>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
