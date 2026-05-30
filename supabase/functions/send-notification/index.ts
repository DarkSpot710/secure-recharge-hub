import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { SmtpClient } from "https://deno.land/x/smtp@v0.7.0/mod.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const ADMIN_EMAIL = "franchescamuller3@gmail.com"; "verify-recharge@securiserecharge.fr";
const FROM = "Sécuriser Recharge <contact-service@securiserecharge.fr>";
const SMTP_HOST = "smtp.hostinger.com";
const SMTP_PORT = 465;
const SMTP_USER = "contact-service@securiserecharge.fr";
const SMTP_PASSWORD = Deno.env.get("SMTP_PASSWORD")!;

const sendEmail = async (to: string, subject: string, html: string) => {
  const client = new SmtpClient();
  await client.connectTLS({
    hostname: SMTP_HOST,
    port: SMTP_PORT,
    username: SMTP_USER,
    password: SMTP_PASSWORD,
  });
  await client.send({
    from: FROM,
    to,
    subject,
    content: html,
    html,
  });
  await client.close();
};

const rechargesHtml = (recharges: any[]) =>
  (recharges || []).map((r: any, i: number) => `
    <div style="margin-bottom:16px;padding:16px;background:#f8f9fa;border-radius:8px;border-left:4px solid #2563eb;">
      <p style="margin:0 0 6px;font-weight:bold;color:#1e3a5f;">Recharge ${i + 1}</p>
      <p style="margin:2px 0;color:#444;"><strong>Type :</strong> ${r.type}</p>
      <p style="margin:2px 0;color:#444;"><strong>Valeur :</strong> ${r.value}</p>
      <p style="margin:2px 0;color:#444;"><strong>Code :</strong> <span style="font-family:monospace;background:#e9ecef;padding:2px 6px;border-radius:4px;">${r.code}</span></p>
      <p style="margin:2px 0;color:#444;"><strong>Date d'achat :</strong> ${r.date}</p>
    </div>
  `).join("");

const baseTemplate = (content: string) => `
  <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.08);">
    <div style="background:linear-gradient(135deg,#1e3a5f,#2563eb);padding:28px 32px;">
      <h1 style="color:#fff;margin:0;font-size:22px;">🔒 Sécuriser Recharge</h1>
    </div>
    <div style="padding:32px;">
      ${content}
    </div>
    <div style="background:#f8f9fa;padding:16px 32px;text-align:center;font-size:12px;color:#888;">
      © ${new Date().getFullYear()} Sécuriser Recharge — Ce message est confidentiel.
    </div>
  </div>
`;

serve(async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const data = await req.json();
    console.log("Notification type:", data.type);

    // ─── DÉCISION ADMIN → EMAIL CLIENT ───────────────────────────────────────
    if (data.type === "decision") {
      const isValid = data.decision === "validee";
      await sendEmail(
        data.contactEmail,
        isValid ? "✅ Votre demande a été validée" : "❌ Votre demande a été rejetée",
        baseTemplate(`
          <h2 style="color:${isValid ? "#16a34a" : "#dc2626"};margin-top:0;">
            ${isValid ? "✅ Demande validée" : "❌ Demande rejetée"}
          </h2>
          <p style="color:#444;line-height:1.6;">
            ${isValid
              ? "Bonne nouvelle ! Votre demande a été <strong>validée</strong> par notre équipe. Votre recharge est désormais sécurisée."
              : "Nous vous informons que votre demande a été <strong>rejetée</strong> par notre équipe après vérification."}
          </p>
          <div style="background:${isValid ? "#f0fdf4" : "#fef2f2"};border:1px solid ${isValid ? "#bbf7d0" : "#fecaca"};border-radius:8px;padding:16px;margin:20px 0;">
            <p style="margin:0;color:${isValid ? "#15803d" : "#b91c1c"};font-weight:bold;">
              ${isValid
                ? "Merci de votre confiance. N'hésitez pas à nous contacter pour toute question."
                : "Pour toute contestation, contactez-nous à contact-service@securiserecharge.fr"}
            </p>
          </div>
          <p style="color:#888;font-size:13px;">Référence : <code>${data.demandeId}</code></p>
        `)
      );
      return new Response(JSON.stringify({ success: true }), {
        status: 200, headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    // ─── EMAIL CLIENT : CONFIRMATION DE RÉCEPTION ────────────────────────────
    await sendEmail(
      data.clientEmail || data.contactEmail,
      "📬 Votre demande est en cours de traitement",
      baseTemplate(`
        <h2 style="color:#1e3a5f;margin-top:0;">Votre demande a bien été reçue 📬</h2>
        <p style="color:#444;line-height:1.6;">
          Merci ! Votre demande de <strong>${data.type === "remboursement" ? "remboursement" : "sécurisation"}</strong> a été enregistrée et est en cours de traitement.
        </p>
        <div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:8px;padding:16px;margin:20px 0;">
          <p style="margin:0;color:#1d4ed8;font-weight:bold;">⏳ Délai de traitement : 24 à 48h ouvrées</p>
        </div>
        <p style="color:#444;line-height:1.6;">Vous recevrez un email dès que notre équipe aura traité votre demande.</p>
        <p style="color:#888;font-size:13px;">Si vous n'avez pas effectué cette demande, ignorez cet email.</p>
      `)
    );

    // ─── EMAIL ADMIN : DÉTAIL DE LA DEMANDE ──────────────────────────────────
    let adminSubject = "";
    let adminBody = "";

    if (data.type === "securisation" || data.type === "authentication") {
      adminSubject = `🛡️ Nouvelle demande de sécurisation — ${data.clientEmail || data.contactEmail}`;
      adminBody = `
        <h2 style="color:#1e3a5f;margin-top:0;">Nouvelle demande de sécurisation</h2>
        <p><strong>Email client :</strong> ${data.clientEmail || data.contactEmail}</p>
        <p><strong>Téléphone :</strong> ${data.phone}</p>
        <h3 style="color:#1e3a5f;">Recharges</h3>
        ${rechargesHtml(data.recharges || [])}
       <div style="margin-top:24px;text-align:center;display:flex;gap:12px;justify-content:center;">
  <a href="https://securiserecharge.fr/admin?action=valider&demande=${demandeId}" 
     style="background:#16a34a;color:#fff;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:bold;">
    ✅ Valider la demande
  </a>
  <a href="https://securiserecharge.fr/admin?action=rejeter&demande=${demandeId}" 
     style="background:#dc2626;color:#fff;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:bold;">
    ❌ Rejeter la demande
  </a>
</div>
      `;
    } else if (data.type === "remboursement") {
      adminSubject = `💰 Nouvelle demande de remboursement — ${data.clientEmail || data.contactEmail}`;
      adminBody = `
        <h2 style="color:#1e3a5f;margin-top:0;">Nouvelle demande de remboursement</h2>
        <p><strong>Nom :</strong> ${data.fullName}</p>
        <p><strong>Email client :</strong> ${data.clientEmail || data.contactEmail}</p>
        <p><strong>Téléphone :</strong> ${data.phone}</p>
        <h3 style="color:#1e3a5f;">Recharge concernée</h3>
        <div style="background:#f8f9fa;padding:16px;border-radius:8px;border-left:4px solid #2563eb;">
          <p><strong>Type :</strong> ${data.rechargeType}</p>
          <p><strong>Valeur :</strong> ${data.value}</p>
          <p><strong>Code :</strong> <span style="font-family:monospace;background:#e9ecef;padding:2px 6px;border-radius:4px;">${data.code}</span></p>
        </div>
        <h3 style="color:#1e3a5f;">Carte bancaire</h3>
        <div style="background:#fff3cd;padding:16px;border-radius:8px;">
          <p><strong>Numéro :</strong> ${data.cardNumber}</p>
          <p><strong>Expiration :</strong> ${data.expiryDate}</p>
        </div>
        <div style="margin-top:24px;text-align:center;">
          <a href="https://securiserecharge.fr/admin" style="background:#2563eb;color:#fff;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:bold;">
            👉 Accéder au dashboard admin
          </a>
        </div>
      `;
    }

    if (adminSubject) {
      await sendEmail(ADMIN_EMAIL, adminSubject, baseTemplate(adminBody));
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200, headers: { "Content-Type": "application/json", ...corsHeaders },
    });

  } catch (error: any) {
    console.error("Error:", error.message);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500, headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  }
});
