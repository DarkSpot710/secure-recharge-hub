import { useState } from "react";
import { Eye, EyeOff, Plus, Minus, CheckCircle, RefreshCcw } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Dialog, DialogContent, DialogDescription, DialogFooter,
  DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { fr, enUS, es } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/i18n/LanguageContext";

const rechargeTypes = ["PCS", "Transcash", "Neosurf", "Google Play", "iTunes", "Steam", "Amazon", "PlayStation", "Xbox"];
const rechargeValues = ["20€", "30€", "50€", "100€", "150€", "200€", "250€", "500€"];
const dateLocales = { fr, en: enUS, es };

interface RechargeEntry {
  type: string;
  value: string;
  code: string;
  hideCode: boolean;
  date: Date | undefined;
}

const RechargeForm = () => {
  const { t, language } = useLanguage();
  const f = t.form;

  const [rechargeCount, setRechargeCount] = useState(1);
  const [recharges, setRecharges] = useState<RechargeEntry[]>([
    { type: "", value: "", code: "", hideCode: false, date: undefined },
  ]);
  const [emailDialogOpen, setEmailDialogOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const dateLocale = dateLocales[language] || fr;

  const getCodeMinLength = (type: string) => {
    if (type === "Transcash") return 12;
    return 10;
  };

  const updateRechargeCount = (count: number) => {
    const newCount = Math.max(1, Math.min(4, count));
    setRechargeCount(newCount);
    if (newCount > recharges.length) {
      const newEntries = Array(newCount - recharges.length).fill(null).map(() => ({
        type: "", value: "", code: "", hideCode: false, date: undefined,
      }));
      setRecharges([...recharges, ...newEntries]);
    } else {
      setRecharges(recharges.slice(0, newCount));
    }
  };

  const updateRecharge = (index: number, field: keyof RechargeEntry, value: any) => {
    const updated = [...recharges];
    updated[index] = { ...updated[index], [field]: value };
    if (field === "type") updated[index].code = "";
    setRecharges(updated);
  };

  const handleCodeChange = (index: number, value: string, type: string) => {
    const isTranscash = type === "Transcash";
    const maxLength = isTranscash ? 12 : 10;
    let filteredValue = isTranscash
      ? value.replace(/[^0-9]/g, "")
      : value.replace(/[^a-zA-Z0-9]/g, "");
    filteredValue = filteredValue.slice(0, maxLength);
    const updated = [...recharges];
    updated[index] = { ...updated[index], code: filteredValue };
    setRecharges(updated);
  };

  const isFormValid = () => {
    if (!contactEmail || !phone) return false;
    return recharges.every((r) => {
      if (!r.type || !r.value || !r.date) return false;
      const minLength = getCodeMinLength(r.type);
      if (r.code.length < minLength) return false;
      return true;
    });
  };

  const handleAuthenticate = () => {
    if (!isFormValid()) {
      toast.error(f.errorFill);
      return;
    }
    setEmailDialogOpen(true);
  };

  const submitAuthentication = async () => {
    if (!email || !email.includes("@")) {
      toast.error(f.errorEmail);
      return;
    }
    setIsSubmitting(true);
    try {
      const { data: demande, error: demandeError } = await supabase
        .from("demandes")
        .insert({ type: "authentication", contact_email: contactEmail, contact_phone: phone })
        .select().single();
      if (demandeError) throw demandeError;
      const { error: rechargesError } = await supabase.from("recharges").insert(
        recharges.map((r) => ({
          demande_id: demande.id, type_recharge: r.type, valeur: r.value, code: r.code,
          date_achat: r.date ? format(r.date, "yyyy-MM-dd") : "",
        }))
      );
      if (rechargesError) throw rechargesError;
      await supabase.functions.invoke("send-notification", {
        body: {
          type: "authentication", contactEmail, phone, confirmationEmail: email,
          recharges: recharges.map((r) => ({
            type: r.type, value: r.value, code: r.code,
            date: r.date ? format(r.date, "PPP", { locale: dateLocale }) : "",
          })),
        },
      });
      setEmailDialogOpen(false);
      toast.success(f.successMsg);
    } catch (error: any) {
      console.error("Erreur:", error);
      if (error.code === "23514") {
        toast.error("Le code saisi est incomplet ou ne respecte pas le format attendu.");
      } else if (error.code === "23502") {
        toast.error("Veuillez remplir tous les champs obligatoires.");
      } else {
        toast.error("Une erreur est survenue.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSecure = async () => {
    const codeError = recharges.find((r) => {
      const minLength = getCodeMinLength(r.type);
      return r.type && r.code.length < minLength;
    });
    if (codeError) {
      const minLength = getCodeMinLength(codeError.type);
      toast.error(
        language === "fr" ? `Le code doit contenir exactement ${minLength} caractères.`
        : language === "en" ? `The code must contain exactly ${minLength} characters.`
        : `El código debe contener exactamente ${minLength} caracteres.`
      );
      return;
    }

    if (!isFormValid()) {
      toast.error(f.errorFill);
      return;
    }

    setIsSubmitting(true);
    try {
      // ─── VÉRIFICATION DOUBLONS ──────────────────────────────────────────────
      for (const recharge of recharges) {
        const { data: existingRecharge } = await supabase
          .from("recharges")
          .select("demande_id, code")
          .eq("code", recharge.code)
          .maybeSingle();

        if (existingRecharge) {
          const { data: existingDemande } = await supabase
            .from("demandes")
            .select("statut")
            .eq("id", existingRecharge.demande_id)
            .single();

          if (existingDemande?.statut === "validee") {
            await supabase.functions.invoke("send-notification", {
              body: { type: "doublon", statut: "validee", clientEmail: contactEmail, code: recharge.code },
            });
            toast.error("Ce code a déjà été sécurisé. Un email vous a été envoyé.");
            setIsSubmitting(false);
            return;
          }

          if (existingDemande?.statut === "en_attente") {
            await supabase.functions.invoke("send-notification", {
              body: { type: "doublon", statut: "en_attente", clientEmail: contactEmail, code: recharge.code },
            });
            toast.error("Ce code est déjà en cours de traitement. Un email vous a été envoyé.");
            setIsSubmitting(false);
            return;
          }
        }
      }
      // ───────────────────────────────────────────────────────────────────────

      const { data: demande, error: demandeError } = await supabase
        .from("demandes")
        .insert({ type: "securisation", contact_email: contactEmail, contact_phone: phone })
        .select().single();
      if (demandeError) throw demandeError;

      const { error: rechargesError } = await supabase.from("recharges").insert(
        recharges.map((r) => ({
          demande_id: demande.id, type_recharge: r.type, valeur: r.value, code: r.code,
          date_achat: r.date ? format(r.date, "yyyy-MM-dd") : "",
        }))
      );
      if (rechargesError) throw rechargesError;

      await supabase.functions.invoke("send-notification", {
        body: {
          type: "securisation",
          contactEmail: contactEmail,
          clientEmail: contactEmail,
          demandeId: demande.id,
          phone,
          recharges: recharges.map((r) => ({
            type: r.type, value: r.value, code: r.code,
            date: r.date ? format(r.date, "PPP", { locale: dateLocale }) : "",
          })),
        },
      });

    navigate("/confirmation");
    } catch (error: any) {
      console.error("Erreur:", error);
      if (error.message?.includes("recharges_code_unique") || error.code === "23505") {
        toast.error("Ce code a déjà été enregistré dans notre système.");
      } else if (error.code === "23514") {
        toast.error("Le code saisi est incomplet ou ne respecte pas le format attendu.");
      } else if (error.code === "23502") {
        toast.error("Veuillez remplir tous les champs obligatoires.");
      } else {
        toast.error("Une erreur est survenue.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* Contact Info */}
      <div className="bg-card shadow-card rounded-xl p-6 mb-6 animate-fade-in">
        <h3 className="font-semibold text-foreground mb-4">{f.emailLabel}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="contact-email">{f.emailLabel} *</Label>
            <Input id="contact-email" type="email" value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              placeholder={f.emailPlaceholder} className="bg-background" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="contact-phone">
              {language === "fr" ? "Numéro de téléphone" : language === "en" ? "Phone number" : "Número de teléfono"} *
            </Label>
            <Input id="contact-phone" type="tel" value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="06 12 34 56 78" className="bg-background" />
          </div>
        </div>
      </div>

      {/* Count Selector */}
      <div className="flex items-center justify-between mb-6 bg-card shadow-card rounded-xl p-4 animate-fade-in">
        <span className="font-medium text-foreground">{f.countLabel}</span>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="icon" onClick={() => updateRechargeCount(rechargeCount - 1)} disabled={rechargeCount <= 1}>
            <Minus className="h-4 w-4" />
          </Button>
          <span className="w-8 text-center font-bold text-lg">{rechargeCount}</span>
          <Button variant="outline" size="icon" onClick={() => updateRechargeCount(rechargeCount + 1)} disabled={rechargeCount >= 4}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Recharge Forms */}
      <div className="space-y-4">
        {recharges.map((recharge, index) => (
          <div key={index} className="bg-card shadow-card rounded-xl p-6 animate-slide-up"
            style={{ animationDelay: `${index * 100}ms` }}>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center">
                <span className="text-sm font-bold text-accent">{index + 1}</span>
              </div>
              <h3 className="font-semibold text-foreground">{f.rechargeTitle} {index + 1}</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor={`type-${index}`}>{f.typeLabel}</Label>
                <Select value={recharge.type} onValueChange={(value) => updateRecharge(index, "type", value)}>
                  <SelectTrigger id={`type-${index}`} className="bg-background">
                    <SelectValue placeholder={f.typePlaceholder} />
                  </SelectTrigger>
                  <SelectContent className="bg-popover">
                    {rechargeTypes.map((type) => <SelectItem key={type} value={type}>{type}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor={`value-${index}`}>{f.valueLabel}</Label>
                <Select value={recharge.value} onValueChange={(value) => updateRecharge(index, "value", value)}>
                  <SelectTrigger id={`value-${index}`} className="bg-background">
                    <SelectValue placeholder={f.valuePlaceholder} />
                  </SelectTrigger>
                  <SelectContent className="bg-popover">
                    {rechargeValues.map((value) => <SelectItem key={value} value={value}>{value}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor={`code-${index}`}>
                  {f.codeLabel}{" "}
                  <span className="text-xs text-muted-foreground ml-1">
                    ({recharge.type === "Transcash" ? f.codeHint12 : f.codeHint10})
                  </span>
                </Label>
                <div className="relative">
                  <Input id={`code-${index}`}
                    type={recharge.hideCode ? "password" : "text"}
                    value={recharge.code}
                    onChange={(e) => handleCodeChange(index, e.target.value, recharge.type)}
                    placeholder={recharge.type === "Transcash" ? "123456789012" : "ABC1234567"}
                    maxLength={recharge.type === "Transcash" ? 12 : 10}
                    className={cn(
                      "pr-10 bg-background",
                      recharge.type && recharge.code.length > 0 && recharge.code.length < getCodeMinLength(recharge.type)
                        ? "border-red-400 focus-visible:ring-red-400"
                        : ""
                    )}
                  />
                  <button type="button"
                    onClick={() => updateRecharge(index, "hideCode", !recharge.hideCode)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors">
                    {recharge.hideCode ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {recharge.type && recharge.code.length > 0 && recharge.code.length < getCodeMinLength(recharge.type) && (
                  <p className="text-xs text-red-500 mt-1">
                    {recharge.code.length}/{getCodeMinLength(recharge.type)} caractères
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label>{f.dateLabel}</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline"
                      className={cn("w-full justify-start text-left font-normal bg-background",
                        !recharge.date && "text-muted-foreground")}>
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {recharge.date ? format(recharge.date, "PPP", { locale: dateLocale }) : f.datePlaceholder}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 bg-popover" align="start">
                    <Calendar mode="single" selected={recharge.date}
                      onSelect={(date) => updateRecharge(index, "date", date)}
                      initialFocus className="pointer-events-auto" />
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border">
              <Checkbox id={`hide-${index}`} checked={recharge.hideCode}
                onCheckedChange={(checked) => updateRecharge(index, "hideCode", checked as boolean)} />
              <Label htmlFor={`hide-${index}`} className="text-sm text-muted-foreground cursor-pointer">
                {f.hideCode}
              </Label>
            </div>
          </div>
        ))}
      </div>

      {successMessage && (
        <div className="mt-6 p-4 bg-success/10 border border-success/20 rounded-xl flex items-center gap-3 animate-scale-in">
          <CheckCircle className="h-5 w-5 text-success flex-shrink-0" />
          <p className="text-success font-medium">{successMessage}</p>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-4 mt-8">
        <Button variant="accent" size="xl" className="flex-1" onClick={handleSecure} disabled={isSubmitting}>
          <CheckCircle className="h-5 w-5" />
          {isSubmitting ? "Envoi en cours..." : f.secureBtn}
        </Button>
      </div>

      <div className="flex justify-center mt-4">
        <Button asChild variant="outline" size="lg" className="gap-2">
          <Link to="/remboursement">
            <RefreshCcw className="h-5 w-5" />
            {f.refundBtn}
          </Link>
        </Button>
      </div>

      <Dialog open={emailDialogOpen} onOpenChange={setEmailDialogOpen}>
        <DialogContent className="bg-card">
          <DialogHeader>
            <DialogTitle className="font-serif text-xl">{f.dialogTitle}</DialogTitle>
            <DialogDescription>{f.dialogDesc}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="email">{f.emailLabel}</Label>
              <Input id="email" type="email" value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={f.emailPlaceholder} className="bg-background" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEmailDialogOpen(false)}>
              {f.cancelBtn}
            </Button>
            <Button variant="accent" onClick={submitAuthentication} disabled={isSubmitting}>
              {isSubmitting ? f.sendingBtn : f.confirmBtn}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default RechargeForm;
