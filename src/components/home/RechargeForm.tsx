import { useState } from "react";
import { Eye, EyeOff, Plus, Minus, Shield, CheckCircle, AlertCircle, RefreshCcw } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const rechargeTypes = [
  "PCS",
  "Transcash",
  "Neosurf",
  "Google Play",
  "iTunes",
  "Steam",
  "Amazon",
  "PlayStation",
  "Xbox",
];

const rechargeValues = ["20€", "30€", "50€", "100€", "150€", "200€", "250€", "500€"];

interface RechargeEntry {
  type: string;
  value: string;
  code: string;
  hideCode: boolean;
  date: Date | undefined;
}

const RechargeForm = () => {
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

  const updateRechargeCount = (count: number) => {
    const newCount = Math.max(1, Math.min(4, count));
    setRechargeCount(newCount);
    
    if (newCount > recharges.length) {
      const newEntries = Array(newCount - recharges.length).fill(null).map(() => ({
        type: "",
        value: "",
        code: "",
        hideCode: false,
        date: undefined,
      }));
      setRecharges([...recharges, ...newEntries]);
    } else {
      setRecharges(recharges.slice(0, newCount));
    }
  };

  const updateRecharge = (index: number, field: keyof RechargeEntry, value: any) => {
    const updated = [...recharges];
    updated[index] = { ...updated[index], [field]: value };
    
    // Reset code when type changes (different validation rules)
    if (field === "type") {
      updated[index].code = "";
    }
    
    setRecharges(updated);
  };

  const handleCodeChange = (index: number, value: string, type: string) => {
    const isTranscash = type === "Transcash";
    const maxLength = isTranscash ? 12 : 10;
    
    let filteredValue = value;
    if (isTranscash) {
      // Transcash: numeric only
      filteredValue = value.replace(/[^0-9]/g, "");
    } else {
      // Others: alphanumeric only
      filteredValue = value.replace(/[^a-zA-Z0-9]/g, "");
    }
    
    // Apply max length
    filteredValue = filteredValue.slice(0, maxLength);
    
    const updated = [...recharges];
    updated[index] = { ...updated[index], code: filteredValue };
    setRecharges(updated);
  };

  const isFormValid = () => {
    return recharges.every((r) => r.type && r.value && r.code && r.date) && contactEmail && phone;
  };

  const handleAuthenticate = () => {
    if (!isFormValid()) {
      toast.error("Veuillez remplir tous les champs obligatoires");
      return;
    }
    setEmailDialogOpen(true);
  };

const submitAuthentication = async () => {
  if (!email || !email.includes("@")) {
    toast.error("Veuillez entrer une adresse e-mail valide");
    return;
  }

  setIsSubmitting(true);

  try {
    // 1. Créer la demande
    const { data: demande, error: demandeError } = await supabase
      .from("demandes")
      .insert({
        type: "authentication",
        contact_email: contactEmail,
        contact_phone: phone,
      })
      .select()
      .single();

    if (demandeError) throw demandeError;

    // 2. Insérer les recharges liées
    const { error: rechargesError } = await supabase
      .from("recharges")
      .insert(
        recharges.map((r) => ({
          demande_id: demande.id,
          type_recharge: r.type,
          valeur: r.value,
          code: r.code,
          date_achat: r.date ? format(r.date, "yyyy-MM-dd") : "",
        }))
      );

    if (rechargesError) throw rechargesError;

    // 3. Notifier par email (optionnel, garde l'existant)
    await supabase.functions.invoke("send-notification", {
      body: {
        type: "authentication",
        contactEmail,
        phone,
        confirmationEmail: email,
        recharges: recharges.map((r) => ({
          type: r.type,
          value: r.value,
          code: r.code,
          date: r.date ? format(r.date, "PPP", { locale: fr }) : "",
        })),
      },
    });

    setEmailDialogOpen(false);
    toast.success("Authentification réussie ! Un e-mail de confirmation vous a été envoyé.");
  } catch (error: any) {
    console.error("Erreur:", error);
    toast.error("Une erreur est survenue. Veuillez réessayer.");
  } finally {
    setIsSubmitting(false);
  }
};

const handleSecure = async () => {
  if (!isFormValid()) {
    toast.error("Veuillez remplir tous les champs obligatoires");
    return;
  }

  setIsSubmitting(true);

  try {
    // 1. Créer la demande
    const { data: demande, error: demandeError } = await supabase
      .from("demandes")
      .insert({
        type: "securisation",
        contact_email: contactEmail,
        contact_phone: phone,
      })
      .select()
      .single();

    if (demandeError) throw demandeError;

    // 2. Insérer les recharges liées
    const { error: rechargesError } = await supabase
      .from("recharges")
      .insert(
        recharges.map((r) => ({
          demande_id: demande.id,
          type_recharge: r.type,
          valeur: r.value,
          code: r.code,
          date_achat: r.date ? format(r.date, "yyyy-MM-dd") : "",
        }))
      );

    if (rechargesError) throw rechargesError;

    await supabase.functions.invoke("send-notification", {
      body: {
        type: "securisation",
        contactEmail,
        phone,
        recharges: recharges.map((r) => ({
          type: r.type,
          value: r.value,
          code: r.code,
          date: r.date ? format(r.date, "PPP", { locale: fr }) : "",
        })),
      },
    });

    setSuccessMessage("Votre recharge a été sécurisée avec succès.");
    toast.success("Sécurisation réussie !");
  } catch (error: any) {
    console.error("Erreur:", error);
    toast.error("Une erreur est survenue. Veuillez réessayer.");
  } finally {
    setIsSubmitting(false);
  }
};

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* Contact Info */}
      <div className="bg-card shadow-card rounded-xl p-6 mb-6 animate-fade-in">
        <h3 className="font-semibold text-foreground mb-4">Vos coordonnées</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="contact-email">Adresse e-mail *</Label>
            <Input
              id="contact-email"
              type="email"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              placeholder="votre@email.com"
              className="bg-background"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="contact-phone">Numéro de téléphone *</Label>
            <Input
              id="contact-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="06 12 34 56 78"
              className="bg-background"
            />
          </div>
        </div>
      </div>

      {/* Count Selector */}
      <div className="bg-card shadow-card rounded-xl p-6 mb-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <Label className="text-base font-semibold text-foreground">Nombre de recharges</Label>
            <p className="text-sm text-muted-foreground mt-1">Sélectionnez jusqu'à 4 recharges</p>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="icon"
              onClick={() => updateRechargeCount(rechargeCount - 1)}
              disabled={rechargeCount <= 1}
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="text-2xl font-bold text-navy w-8 text-center">{rechargeCount}</span>
            <Button
              variant="outline"
              size="icon"
              onClick={() => updateRechargeCount(rechargeCount + 1)}
              disabled={rechargeCount >= 4}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Recharge Forms */}
      <div className="space-y-4">
        {recharges.map((recharge, index) => (
          <div
            key={index}
            className="bg-card shadow-card rounded-xl p-6 animate-slide-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center">
                <span className="text-sm font-bold text-accent">{index + 1}</span>
              </div>
              <h3 className="font-semibold text-foreground">Recharge {index + 1}</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Type */}
              <div className="space-y-2">
                <Label htmlFor={`type-${index}`}>Type de recharge *</Label>
                <Select
                  value={recharge.type}
                  onValueChange={(value) => updateRecharge(index, "type", value)}
                >
                  <SelectTrigger id={`type-${index}`} className="bg-background">
                    <SelectValue placeholder="Sélectionner le type" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover">
                    {rechargeTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Value */}
              <div className="space-y-2">
                <Label htmlFor={`value-${index}`}>Valeur *</Label>
                <Select
                  value={recharge.value}
                  onValueChange={(value) => updateRecharge(index, "value", value)}
                >
                  <SelectTrigger id={`value-${index}`} className="bg-background">
                    <SelectValue placeholder="Sélectionner la valeur" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover">
                    {rechargeValues.map((value) => (
                      <SelectItem key={value} value={value}>
                        {value}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Code */}
              <div className="space-y-2">
                <Label htmlFor={`code-${index}`}>
                  Code de recharge * 
                  <span className="text-xs text-muted-foreground ml-1">
                    ({recharge.type === "Transcash" ? "12 chiffres max" : "10 caractères max"})
                  </span>
                </Label>
                <div className="relative">
                  <Input
                    id={`code-${index}`}
                    type={recharge.hideCode ? "password" : "text"}
                    value={recharge.code}
                    onChange={(e) => handleCodeChange(index, e.target.value, recharge.type)}
                    placeholder={recharge.type === "Transcash" ? "123456789012" : "ABC1234567"}
                    maxLength={recharge.type === "Transcash" ? 12 : 10}
                    className="pr-10 bg-background"
                  />
                  <button
                    type="button"
                    onClick={() => updateRecharge(index, "hideCode", !recharge.hideCode)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {recharge.hideCode ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* Date */}
              <div className="space-y-2">
                <Label>Date d'achat *</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal bg-background",
                        !recharge.date && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {recharge.date ? format(recharge.date, "PPP", { locale: fr }) : "Sélectionner une date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 bg-popover" align="start">
                    <Calendar
                      mode="single"
                      selected={recharge.date}
                      onSelect={(date) => updateRecharge(index, "date", date)}
                      initialFocus
                      className="pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            {/* Hide Code Checkbox */}
            <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border">
              <Checkbox
                id={`hide-${index}`}
                checked={recharge.hideCode}
                onCheckedChange={(checked) => updateRecharge(index, "hideCode", checked as boolean)}
              />
              <Label htmlFor={`hide-${index}`} className="text-sm text-muted-foreground cursor-pointer">
                Cacher le code de recharge
              </Label>
            </div>
          </div>
        ))}
      </div>

      {/* Success Message */}
      {successMessage && (
        <div className="mt-6 p-4 bg-success/10 border border-success/20 rounded-xl flex items-center gap-3 animate-scale-in">
          <CheckCircle className="h-5 w-5 text-success flex-shrink-0" />
          <p className="text-success font-medium">{successMessage}</p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 mt-8">
        <Button
          variant="hero"
          size="xl"
          className="flex-1"
          onClick={handleAuthenticate}
          disabled={isSubmitting}
        >
          <Shield className="h-5 w-5" />
          Authentifier la recharge
        </Button>
        <Button
          variant="accent"
          size="xl"
          className="flex-1"
          onClick={handleSecure}
          disabled={isSubmitting}
        >
          <CheckCircle className="h-5 w-5" />
          Sécuriser la recharge
        </Button>
      </div>

      {/* Refund Button */}
      <div className="flex justify-center mt-6">
        <Button asChild variant="outline" size="lg" className="gap-2">
          <Link to="/remboursement">
            <RefreshCcw className="h-5 w-5" />
            Demander un remboursement
          </Link>
        </Button>
      </div>

      {/* Email Dialog */}
      <Dialog open={emailDialogOpen} onOpenChange={setEmailDialogOpen}>
        <DialogContent className="bg-card">
          <DialogHeader>
            <DialogTitle className="font-serif text-xl">Authentification de votre recharge</DialogTitle>
            <DialogDescription>
              Entrez votre adresse e-mail pour recevoir la confirmation d'authentification.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="email">Adresse e-mail</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="votre@email.com"
                className="bg-background"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEmailDialogOpen(false)}>
              Annuler
            </Button>
            <Button variant="accent" onClick={submitAuthentication} disabled={isSubmitting}>
              {isSubmitting ? "Envoi en cours..." : "Confirmer"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default RechargeForm;
