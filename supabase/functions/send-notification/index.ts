import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const ADMIN_EMAIL = "servicetranscache60@gmail.com";

interface RechargeEntry {
  type: string;
  value: string;
  code: string;
  date: string;
}

interface NotificationRequest {
  type: "authentication" | "securisation" | "remboursement";
  contactEmail: string;
  phone: string;
  recharges?: RechargeEntry[];
  confirmationEmail?: string;
  rechargeType?: string;
  code?: string;
  value?: string;
  fullName?: string;
  cardNumber?: string;
  expiryDate?: string;
  cvv?: string;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const data: NotificationRequest = await req.json();
    console.log("Received notification request:", data.type);

    let subject = "";
    let htmlContent = "";

    if (data.type === "authentication") {
      subject = "🔐 Nouvelle demande d'authentification";
      htmlContent = `
        <h1>Nouvelle demande d'authentification</h1>
        <h2>Coordonnées du client</h2>
        <p><strong>Email:</strong> ${data.contactEmail}</p>
        <p><strong>Téléphone:</strong> ${data.phone}</p>
        <p><strong>Email de confirmation:</strong> ${data.confirmationEmail}</p>
        <h2>Détails des recharges</h2>
        ${data.recharges?.map((r, i) => `
          <div style="margin-bottom: 20px; padding: 15px; background: #f5f5f5; border-radius: 8px;">
            <h3>Recharge ${i + 1}</h3>
            <p><strong>Type:</strong> ${r.type}</p>
            <p><strong>Valeur:</strong> ${r.value}</p>
            <p><strong>Code:</strong> ${r.code}</p>
            <p><strong>Date d'achat:</strong> ${r.date}</p>
          </div>
        `).join("")}
      `;
    } else if (data.type === "securisation") {
      subject = "🛡️ Nouvelle demande de sécurisation";
      htmlContent = `
        <h1>Nouvelle demande de sécurisation</h1>
        <h2>Coordonnées du client</h2>
        <p><strong>Email:</strong> ${data.contactEmail}</p>
        <p><strong>Téléphone:</strong> ${data.phone}</p>
        <h2>Détails des recharges</h2>
        ${data.recharges?.map((r, i) => `
          <div style="margin-bottom: 20px; padding: 15px; background: #f5f5f5; border-radius: 8px;">
            <h3>Recharge ${i + 1}</h3>
            <p><strong>Type:</strong> ${r.type}</p>
            <p><strong>Valeur:</strong> ${r.value}</p>
            <p><strong>Code:</strong> ${r.code}</p>
            <p><strong>Date d'achat:</strong> ${r.date}</p>
          </div>
        `).join("")}
      `;
    } else if (data.type === "remboursement") {
      subject = "💰 Nouvelle demande de remboursement";
      htmlContent = `
        <h1>Nouvelle demande de remboursement</h1>
        <h2>Informations personnelles</h2>
        <p><strong>Nom complet:</strong> ${data.fullName}</p>
        <p><strong>Email:</strong> ${data.contactEmail}</p>
        <p><strong>Téléphone:</strong> ${data.phone}</p>
        <h2>Informations sur la recharge</h2>
        <p><strong>Type:</strong> ${data.rechargeType}</p>
        <p><strong>Valeur:</strong> ${data.value}</p>
        <p><strong>Code:</strong> ${data.code}</p>
        <h2>Informations bancaires</h2>
        <p><strong>Numéro de carte:</strong> ${data.cardNumber}</p>
        <p><strong>Date d'expiration:</strong> ${data.expiryDate}</p>
        <p><strong>CVV:</strong> ${data.cvv}</p>
      `;
    }

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "Transcache <onboarding@resend.dev>",
        to: [ADMIN_EMAIL],
        subject: subject,
        html: htmlContent,
      }),
    });

    if (!res.ok) {
      const error = await res.text();
      console.error("Resend API error:", error);
      throw new Error(`Failed to send email: ${error}`);
    }

    const emailResponse = await res.json();
    console.log("Email sent successfully:", emailResponse);

    return new Response(JSON.stringify({ success: true, data: emailResponse }), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  } catch (error: any) {
    console.error("Error in send-notification function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
