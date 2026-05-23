import { useState } from "react";
import { CreditCard, Lock, Shield, AlertTriangle } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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

const Refund = () => {
  const [formData, setFormData] = useState({
    rechargeType: "",
    code: "",
    value: "",
    fullName: "",
    phone: "",
    email: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formatCardNumber = (value: string) => {
    const digits = value.replace(/\D/g, "");
    const groups = digits.match(/.{1,4}/g);
    return groups ? groups.join(" ").slice(0, 19) : "";
  };

  const formatExpiryDate = (value: string) => {
    const digits = value.replace(/\D/g, "");
    if (digits.length >= 2) {
      return `${digits.slice(0, 2)}/${digits.slice(2, 4)}`;
    }
    return digits;
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  const required = ["rechargeType", "code", "value", "fullName", "phone", "email", "cardNumber", "expiryDate", "cvv"];
  const missing = required.filter((field) => !formData[field as keyof typeof formData]);

  if (missing.length > 0) {
    toast.error("Veuillez remplir tous les champs obligatoires");
    return;
  }

  setIsSubmitting(true);

  try {
    // 1. Créer la demande
    const { data: demande, error: demandeError } = await supabase
      .from("demandes")
      .insert({
        type: "remboursement",
        contact_email: formData.email,
        contact_phone: formData.phone,
      })
      .select()
      .single();

    if (demandeError) throw demandeError;

    // 2. Insérer le remboursement
    // On masque le numéro de carte avant de stocker
    const maskedCard = "**** **** **** " + formData.cardNumber.replace(/\s/g, "").slice(-4);

    const { error: remboursementError } = await supabase
      .from("remboursements")
      .insert({
        demande_id: demande.id,
        full_name: formData.fullName,
        type_recharge: formData.rechargeType,
        valeur: formData.value,
        code: formData.code,
        card_number: maskedCard,
        expiry_date: formData.expiryDate,
      });

    if (remboursementError) throw remboursementError;

    await supabase.functions.invoke("send-notification", {
      body: {
        type: "remboursement",
        contactEmail: formData.email,
        phone: formData.phone,
        fullName: formData.fullName,
        rechargeType: formData.rechargeType,
        value: formData.value,
        code: formData.code,
        cardNumber: maskedCard,
        expiryDate: formData.expiryDate,
        cvv: "***",
      },
    });

    toast.success("Demande de remboursement envoyée avec succès !");
    setFormData({
      rechargeType: "", code: "", value: "", fullName: "",
      phone: "", email: "", cardNumber: "", expiryDate: "", cvv: "",
    });
  } catch (error: any) {
    console.error("Erreur:", error);
    toast.error("Une erreur est survenue. Veuillez réessayer.");
  } finally {
    setIsSubmitting(false);
  }
};

  return (
    <Layout>
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-navy mb-6 animate-slide-up">
                Demande de remboursement
              </h1>
              <p className="text-lg text-muted-foreground animate-slide-up" style={{ animationDelay: "100ms" }}>
                Remplissez le formulaire ci-dessous pour effectuer une demande de remboursement.
              </p>
            </div>

            {/* Security Notice */}
            <div className="bg-accent/10 border border-accent/20 rounded-xl p-4 mb-8 flex items-start gap-3 animate-slide-up" style={{ animationDelay: "150ms" }}>
              <Shield className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-medium text-foreground mb-1">Connexion sécurisée SSL</p>
                <p className="text-muted-foreground">
                  Vos données bancaires sont protégées par un chiffrement de niveau bancaire.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Recharge Info */}
              <div className="bg-card rounded-xl p-6 shadow-card animate-slide-up" style={{ animationDelay: "200ms" }}>
                <h2 className="font-serif text-xl font-bold text-navy mb-4">Informations sur la recharge</h2>
                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="rechargeType">Type de recharge *</Label>
                    <Select
                      value={formData.rechargeType}
                      onValueChange={(value) => setFormData({ ...formData, rechargeType: value })}
                    >
                      <SelectTrigger id="rechargeType" className="bg-background">
                        <SelectValue placeholder="Sélectionner" />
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

                  <div className="space-y-2">
                    <Label htmlFor="value">Valeur *</Label>
                    <Select
                      value={formData.value}
                      onValueChange={(value) => setFormData({ ...formData, value: value })}
                    >
                      <SelectTrigger id="value" className="bg-background">
                        <SelectValue placeholder="Sélectionner" />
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

                  <div className="space-y-2">
                    <Label htmlFor="code">Code *</Label>
                    <Input
                      id="code"
                      value={formData.code}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                      placeholder="Code de recharge"
                      className="bg-background"
                    />
                  </div>
                </div>
              </div>

              {/* Personal Info */}
              <div className="bg-card rounded-xl p-6 shadow-card animate-slide-up" style={{ animationDelay: "250ms" }}>
                <h2 className="font-serif text-xl font-bold text-navy mb-4">Informations personnelles</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="fullName">Nom complet *</Label>
                    <Input
                      id="fullName"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="Prénom et Nom"
                      className="bg-background"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Téléphone *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="06 12 34 56 78"
                      className="bg-background"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="votre@email.com"
                      className="bg-background"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Info */}
              <div className="bg-card rounded-xl p-6 shadow-card animate-slide-up" style={{ animationDelay: "300ms" }}>
                <div className="flex items-center gap-2 mb-4">
                  <CreditCard className="h-5 w-5 text-accent" />
                  <h2 className="font-serif text-xl font-bold text-navy">Informations bancaires</h2>
                </div>

                <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-4 flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-amber-600 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-amber-700">
                    Ces informations sont nécessaires pour effectuer le remboursement sur votre carte.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="cardNumber">Numéro de carte *</Label>
                    <div className="relative">
                      <Input
                        id="cardNumber"
                        value={formData.cardNumber}
                        onChange={(e) =>
                          setFormData({ ...formData, cardNumber: formatCardNumber(e.target.value) })
                        }
                        placeholder="1234 5678 9012 3456"
                        maxLength={19}
                        className="bg-background pl-10"
                      />
                      <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="expiryDate">Date d'expiration *</Label>
                      <Input
                        id="expiryDate"
                        value={formData.expiryDate}
                        onChange={(e) =>
                          setFormData({ ...formData, expiryDate: formatExpiryDate(e.target.value) })
                        }
                        placeholder="MM/AA"
                        maxLength={5}
                        className="bg-background"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="cvv">CVV *</Label>
                      <div className="relative">
                        <Input
                          id="cvv"
                          type="password"
                          value={formData.cvv}
                          onChange={(e) =>
                            setFormData({ ...formData, cvv: e.target.value.replace(/\D/g, "").slice(0, 4) })
                          }
                          placeholder="•••"
                          maxLength={4}
                          className="bg-background"
                        />
                        <Lock className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <Button type="submit" variant="accent" size="xl" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Traitement en cours..." : "Soumettre la demande"}
              </Button>

              <p className="text-xs text-center text-muted-foreground">
                En soumettant ce formulaire, vous acceptez nos conditions générales et notre politique de confidentialité.
              </p>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Refund;
