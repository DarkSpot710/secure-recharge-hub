export type Language = "fr" | "en" | "es";

export const translations = {
  fr: {
    // Header
    header: {
      brand1: "Sécuriser",
      brand2: "Recharge",
      nav: {
        home: "Accueil",
        refund: "Remboursement",
        legal: "Mentions légales",
      },
      secure: "Site sécurisé",
    },
    // Footer
    footer: {
      description:
        "Votre plateforme de confiance pour sécuriser et authentifier vos recharges prépayées. Protection maximale contre les fraudes.",
      ssl: "SSL sécurisé",
      encrypted: "Données chiffrées",
      nav: "Navigation",
      contact: "Contact",
      rights: "Tous droits réservés.",
      paragraph:
        "est la plateforme de référence pour authentifier et sécuriser vos recharges prépayées en ligne — PCS, Transcash, Neosurf, Google Play, iTunes, Steam et bien plus. Vérifiez la validité de votre code en quelques secondes, protégez-vous contre les fraudes et demandez un remboursement en cas de problème. Le paiement est possible par carte bancaire (CB, Visa, Mastercard) ou PayPal. Après validation, vous recevez une confirmation directement sur votre écran et par e-mail. Quelle que soit votre recharge,",
      paragraphEnd: "est là pour vous protéger.",
    },
    // Index page
    index: {
      badge: "Plateforme officielle de Recharge.fr",
      title1: "Sécurisez vos",
      title2: "recharges prépayées",
      trustSSL: "Connexion sécurisée SSL",
      trustFree: "Service 100% gratuit",
      trustConfidential: "Données confidentielles",
      ctaTitle: "Protégez vos achats dès maintenant",
      ctaDesc:
        "Ne prenez plus de risques avec vos recharges prépayées. Notre service de sécurisation vous protège contre les arnaques et les codes invalides.",
      ctaInstant: "Vérification instantanée",
      ctaConfidential: "100% confidentiel",
      ctaSupport: "Support réactif",
    },
    // RechargeForm
    form: {
      title: "Sécuriser une recharge",
      subtitle: "Renseignez les informations de votre recharge pour la sécuriser",
      countLabel: "Nombre de recharges",
      rechargeTitle: "Recharge",
      typeLabel: "Type de recharge *",
      typePlaceholder: "Sélectionner le type",
      valueLabel: "Valeur *",
      valuePlaceholder: "Sélectionner la valeur",
      codeLabel: "Code de recharge *",
      codeHint12: "12 chiffres max",
      codeHint10: "10 caractères max",
      dateLabel: "Date d'achat *",
      datePlaceholder: "Sélectionner une date",
      hideCode: "Cacher le code de recharge",
      secureBtn: "Sécuriser la recharge",
      refundBtn: "Demander un remboursement",
      dialogTitle: "Authentification de votre recharge",
      dialogDesc: "Entrez votre adresse e-mail pour recevoir la confirmation d'authentification.",
      emailLabel: "Adresse e-mail",
      emailPlaceholder: "votre@email.com",
      cancelBtn: "Annuler",
      confirmBtn: "Confirmer",
      sendingBtn: "Envoi en cours...",
      errorFill: "Veuillez remplir tous les champs obligatoires pour toutes les recharges.",
      errorDate: "Veuillez sélectionner une date pour toutes les recharges.",
      errorEmail: "Veuillez entrer votre adresse e-mail.",
      successMsg: "Votre recharge a été sécurisée avec succès !",
    },
    // Testimonials
    testimonials: {
      title: "Ils nous font confiance",
      subtitle:
        "Découvrez les témoignages de nos utilisateurs satisfaits qui ont sécurisé leurs recharges prépayées.",
      items: [
        {
          text: "Service impeccable ! J'ai pu vérifier l'authenticité de ma carte PCS en quelques secondes. Je recommande vivement.",
        },
        {
          text: "Après avoir été victime d'une arnaque, j'utilise maintenant systématiquement Sécuriser Recharge. Un service indispensable.",
        },
        {
          text: "Interface simple et intuitive. J'ai sécurisé mes codes Neosurf en quelques clics. Très professionnel.",
        },
        {
          text: "Excellent service client. Ils m'ont aidé à comprendre le processus et à protéger mes recharges Steam.",
        },
        {
          text: "Rapide, fiable et sécurisé. Exactement ce dont j'avais besoin pour mes achats de cartes cadeaux.",
        },
        {
          text: "Je travaille dans le commerce et j'utilise ce service pour vérifier les recharges de mes clients. Parfait !",
        },
      ],
    },
    // TrustBadges
    badges: {
      secure: { title: "100% Sécurisé", desc: "Protocole SSL 256 bits" },
      encrypted: { title: "Données Chiffrées", desc: "Protection maximale" },
      verified: { title: "Service Vérifié", desc: "Certification française" },
      available: { title: "24h/24 - 7j/7", desc: "Disponibilité totale" },
      users: { title: "+50 000 Utilisateurs", desc: "Communauté de confiance" },
      satisfaction: { title: "Satisfaction Client", desc: "98% d'avis positifs" },
    },
    // Confirmation page
    confirmation: {
      title: "Sécurisation effectuée !",
      desc1: "Votre demande de sécurisation a bien été enregistrée.",
      desc2: "Un e-mail de confirmation vous a été envoyé. Notre équipe traite votre demande dans les plus brefs délais.",
      checkEmail: "📧 Vérifiez votre boîte mail et vos spams.",
      backHome: "Retour à l'accueil",
    },
    // NotFound page
    notFound: {
      message: "Oops! Page not found",
      back: "Return to Home",
    },
    // Legal page
    legal: {
      title: "Mentions légales",
      editor: {
        title: "Éditeur du site",
        content: `<strong class="text-foreground">Sécuriser Recharge</strong><br />
          Société par actions simplifiée (SAS)<br />
          Capital social : 10 000 €<br />
          RCS Paris : 123 456 789<br />
          SIRET : 123 456 789 00001<br />
          TVA intracommunautaire : FR 12 345678901`,
        address: `<strong class="text-foreground">Siège social :</strong><br />
          123 Avenue de la Sécurité<br />
          75001 Paris, France`,
      },
      director: {
        title: "Directeur de la publication",
        content: "M. Jean Dupont, en qualité de Président de la société Sécuriser Recharge.",
      },
      hosting: {
        title: "Hébergement",
        content: `Le site securiser-recharge.fr est hébergé par :<br />
          <strong class="text-foreground">Lovable</strong><br />
          Plateforme de développement web<br />
          support@lovable.dev`,
      },
      ip: {
        title: "Propriété intellectuelle",
        p1: "L'ensemble du contenu de ce site (textes, images, vidéos, logos, icônes, sons, logiciels, etc.) est protégé par le droit d'auteur et le droit de propriété intellectuelle.",
        p2: "Toute reproduction, représentation, modification, publication, transmission, dénaturation, totale ou partielle du site ou de son contenu, par quelque procédé que ce soit, et sur quelque support que ce soit est interdite sans l'autorisation écrite préalable de Sécuriser Recharge.",
      },
      data: {
        title: "Protection des données personnelles",
        p1: "Conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi Informatique et Libertés du 6 janvier 1978 modifiée, vous disposez d'un droit d'accès, de rectification, d'effacement et de portabilité de vos données personnelles.",
        p2: `<strong class="text-foreground">Responsable du traitement :</strong> Sécuriser Recharge<br />
          <strong class="text-foreground">Finalité :</strong> Gestion des demandes de vérification et de sécurisation<br />
          <strong class="text-foreground">Durée de conservation :</strong> Les données sont supprimées après traitement`,
        p3: `Pour exercer vos droits, contactez-nous à : <strong class="text-foreground">dpo@securiser-recharge.fr</strong>`,
      },
      cookies: {
        title: "Cookies",
        p1: "Ce site utilise des cookies techniques nécessaires à son bon fonctionnement. Ces cookies ne collectent pas de données personnelles à des fins commerciales.",
        p2: "Vous pouvez configurer votre navigateur pour refuser les cookies, mais certaines fonctionnalités du site pourraient ne plus être disponibles.",
      },
      liability: {
        title: "Limitation de responsabilité",
        p1: "Sécuriser Recharge s'efforce d'assurer l'exactitude et la mise à jour des informations diffusées sur ce site. Cependant, nous ne pouvons garantir l'exactitude, la complétude et l'actualité des informations diffusées.",
        p2: "Sécuriser Recharge décline toute responsabilité pour tout dommage résultant d'une intrusion frauduleuse d'un tiers ayant entraîné une modification des informations mises à disposition sur le site.",
      },
      law: {
        title: "Droit applicable",
        content: "Les présentes mentions légales sont soumises au droit français. En cas de litige, les tribunaux français seront compétents.",
      },
    },
    // Refund page
    refund: {
      title: "Demande de Remboursement",
      subtitle: "Remplissez le formulaire ci-dessous pour initier votre demande de remboursement.",
      warning: "Informations importantes",
      warningText: "Assurez-vous que vos informations sont correctes avant de soumettre. Toute demande frauduleuse sera signalée aux autorités.",
      rechargeTypeLabel: "Type de recharge",
      rechargeTypePlaceholder: "Sélectionner",
      codeLabel: "Code de la recharge",
      codePlaceholder: "Entrez votre code",
      valueLabel: "Valeur de la recharge",
      valuePlaceholder: "Sélectionner",
      fullNameLabel: "Nom complet",
      fullNamePlaceholder: "Jean Dupont",
      phoneLabel: "Numéro de téléphone",
      phonePlaceholder: "+33 6 12 34 56 78",
      emailLabel: "Adresse e-mail",
      emailPlaceholder: "jean.dupont@email.com",
      cardSection: "Informations de paiement",
      cardNumber: "Numéro de carte",
      cardNumberPlaceholder: "1234 5678 9012 3456",
      expiry: "Date d'expiration",
      expiryPlaceholder: "MM/AA",
      cvv: "CVV",
      cvvPlaceholder: "123",
      submitBtn: "Soumettre la demande",
      submittingBtn: "Envoi en cours...",
    },
  },

  en: {
    header: {
      brand1: "Secure",
      brand2: "Recharge",
      nav: {
        home: "Home",
        refund: "Refund",
        legal: "Legal Notice",
      },
      secure: "Secure Site",
    },
    footer: {
      description:
        "Your trusted platform to secure and authenticate prepaid recharges. Maximum protection against fraud.",
      ssl: "SSL secured",
      encrypted: "Encrypted data",
      nav: "Navigation",
      contact: "Contact",
      rights: "All rights reserved.",
      paragraph:
        "is the reference platform for authenticating and securing your prepaid recharges online — PCS, Transcash, Neosurf, Google Play, iTunes, Steam and more. Verify your code's validity in seconds, protect yourself against fraud and request a refund if needed. Payment is possible by bank card (CB, Visa, Mastercard) or PayPal. After validation, you receive confirmation directly on your screen and by email. Whatever your recharge,",
      paragraphEnd: "is here to protect you.",
    },
    index: {
      badge: "Official Recharge.fr Platform",
      title1: "Secure your",
      title2: "prepaid recharges",
      trustSSL: "SSL secure connection",
      trustFree: "100% free service",
      trustConfidential: "Confidential data",
      ctaTitle: "Protect your purchases now",
      ctaDesc:
        "Stop taking risks with your prepaid recharges. Our security service protects you against scams and invalid codes.",
      ctaInstant: "Instant verification",
      ctaConfidential: "100% confidential",
      ctaSupport: "Responsive support",
    },
    form: {
      title: "Secure a recharge",
      subtitle: "Fill in your recharge information to secure it",
      countLabel: "Number of recharges",
      rechargeTitle: "Recharge",
      typeLabel: "Recharge type *",
      typePlaceholder: "Select type",
      valueLabel: "Value *",
      valuePlaceholder: "Select value",
      codeLabel: "Recharge code *",
      codeHint12: "12 digits max",
      codeHint10: "10 characters max",
      dateLabel: "Purchase date *",
      datePlaceholder: "Select a date",
      hideCode: "Hide recharge code",
      secureBtn: "Secure recharge",
      refundBtn: "Request a refund",
      dialogTitle: "Recharge authentication",
      dialogDesc: "Enter your email address to receive the authentication confirmation.",
      emailLabel: "Email address",
      emailPlaceholder: "your@email.com",
      cancelBtn: "Cancel",
      confirmBtn: "Confirm",
      sendingBtn: "Sending...",
      errorFill: "Please fill in all required fields for all recharges.",
      errorDate: "Please select a date for all recharges.",
      errorEmail: "Please enter your email address.",
      successMsg: "Your recharge has been successfully secured!",
    },
    testimonials: {
      title: "They trust us",
      subtitle: "Discover testimonials from our satisfied users who have secured their prepaid recharges.",
      items: [
        {
          text: "Impeccable service! I was able to verify the authenticity of my PCS card in seconds. Highly recommended.",
        },
        {
          text: "After being a victim of a scam, I now systematically use Secure Recharge. An indispensable service.",
        },
        {
          text: "Simple and intuitive interface. I secured my Neosurf codes in a few clicks. Very professional.",
        },
        {
          text: "Excellent customer service. They helped me understand the process and protect my Steam recharges.",
        },
        {
          text: "Fast, reliable and secure. Exactly what I needed for my gift card purchases.",
        },
        {
          text: "I work in retail and use this service to verify my customers' recharges. Perfect!",
        },
      ],
    },
    badges: {
      secure: { title: "100% Secure", desc: "SSL 256-bit protocol" },
      encrypted: { title: "Encrypted Data", desc: "Maximum protection" },
      verified: { title: "Verified Service", desc: "French certification" },
      available: { title: "24/7", desc: "Full availability" },
      users: { title: "+50,000 Users", desc: "Trusted community" },
      satisfaction: { title: "Customer Satisfaction", desc: "98% positive reviews" },
    },
    confirmation: {
      title: "Security complete!",
      desc1: "Your security request has been registered.",
      desc2: "A confirmation email has been sent to you. Our team will process your request as soon as possible.",
      checkEmail: "📧 Check your inbox and spam folder.",
      backHome: "Back to Home",
    },
    notFound: {
      message: "Oops! Page not found",
      back: "Return to Home",
    },
    legal: {
      title: "Legal Notice",
      editor: {
        title: "Site Publisher",
        content: `<strong class="text-foreground">Sécuriser Recharge</strong><br />
          Simplified joint-stock company (SAS)<br />
          Share capital: €10,000<br />
          RCS Paris: 123 456 789<br />
          SIRET: 123 456 789 00001<br />
          VAT: FR 12 345678901`,
        address: `<strong class="text-foreground">Registered office:</strong><br />
          123 Avenue de la Sécurité<br />
          75001 Paris, France`,
      },
      director: {
        title: "Publication Director",
        content: "Mr. Jean Dupont, as President of the company Sécuriser Recharge.",
      },
      hosting: {
        title: "Hosting",
        content: `The site securiser-recharge.fr is hosted by:<br />
          <strong class="text-foreground">Lovable</strong><br />
          Web development platform<br />
          support@lovable.dev`,
      },
      ip: {
        title: "Intellectual Property",
        p1: "All content on this site (texts, images, videos, logos, icons, sounds, software, etc.) is protected by copyright and intellectual property law.",
        p2: "Any reproduction, representation, modification, publication, transmission, distortion, in whole or in part, of the site or its content, by any means or on any medium, is prohibited without the prior written consent of Sécuriser Recharge.",
      },
      data: {
        title: "Personal Data Protection",
        p1: "In accordance with the General Data Protection Regulation (GDPR) and the French Data Protection Act of January 6, 1978, you have the right to access, rectify, erase and port your personal data.",
        p2: `<strong class="text-foreground">Data controller:</strong> Sécuriser Recharge<br />
          <strong class="text-foreground">Purpose:</strong> Management of verification and security requests<br />
          <strong class="text-foreground">Retention period:</strong> Data is deleted after processing`,
        p3: `To exercise your rights, contact us at: <strong class="text-foreground">dpo@securiser-recharge.fr</strong>`,
      },
      cookies: {
        title: "Cookies",
        p1: "This site uses technical cookies necessary for its proper operation. These cookies do not collect personal data for commercial purposes.",
        p2: "You can configure your browser to refuse cookies, but some site features may no longer be available.",
      },
      liability: {
        title: "Limitation of Liability",
        p1: "Sécuriser Recharge strives to ensure the accuracy and updating of information on this site. However, we cannot guarantee the accuracy, completeness and timeliness of the information provided.",
        p2: "Sécuriser Recharge declines all liability for any damage resulting from fraudulent intrusion by a third party that has led to modification of the information available on the site.",
      },
      law: {
        title: "Applicable Law",
        content: "These legal notices are subject to French law. In the event of a dispute, French courts shall have jurisdiction.",
      },
    },
    refund: {
      title: "Refund Request",
      subtitle: "Fill out the form below to initiate your refund request.",
      warning: "Important information",
      warningText: "Make sure your information is correct before submitting. Any fraudulent request will be reported to the authorities.",
      rechargeTypeLabel: "Recharge type",
      rechargeTypePlaceholder: "Select",
      codeLabel: "Recharge code",
      codePlaceholder: "Enter your code",
      valueLabel: "Recharge value",
      valuePlaceholder: "Select",
      fullNameLabel: "Full name",
      fullNamePlaceholder: "John Doe",
      phoneLabel: "Phone number",
      phonePlaceholder: "+33 6 12 34 56 78",
      emailLabel: "Email address",
      emailPlaceholder: "john.doe@email.com",
      cardSection: "Payment information",
      cardNumber: "Card number",
      cardNumberPlaceholder: "1234 5678 9012 3456",
      expiry: "Expiry date",
      expiryPlaceholder: "MM/YY",
      cvv: "CVV",
      cvvPlaceholder: "123",
      submitBtn: "Submit request",
      submittingBtn: "Sending...",
    },
  },

  es: {
    header: {
      brand1: "Segurizar",
      brand2: "Recarga",
      nav: {
        home: "Inicio",
        refund: "Reembolso",
        legal: "Aviso legal",
      },
      secure: "Sitio seguro",
    },
    footer: {
      description:
        "Tu plataforma de confianza para asegurar y autenticar tus recargas prepago. Protección máxima contra el fraude.",
      ssl: "SSL seguro",
      encrypted: "Datos cifrados",
      nav: "Navegación",
      contact: "Contacto",
      rights: "Todos los derechos reservados.",
      paragraph:
        "es la plataforma de referencia para autenticar y asegurar tus recargas prepago en línea — PCS, Transcash, Neosurf, Google Play, iTunes, Steam y más. Verifica la validez de tu código en segundos, protégete contra el fraude y solicita un reembolso si es necesario. El pago es posible con tarjeta bancaria (CB, Visa, Mastercard) o PayPal. Tras la validación, recibes una confirmación directamente en pantalla y por correo electrónico. Sea cual sea tu recarga,",
      paragraphEnd: "está aquí para protegerte.",
    },
    index: {
      badge: "Plataforma oficial de Recharge.fr",
      title1: "Asegura tus",
      title2: "recargas prepago",
      trustSSL: "Conexión segura SSL",
      trustFree: "Servicio 100% gratuito",
      trustConfidential: "Datos confidenciales",
      ctaTitle: "Protege tus compras ahora",
      ctaDesc:
        "Deja de arriesgar con tus recargas prepago. Nuestro servicio de seguridad te protege contra estafas y códigos inválidos.",
      ctaInstant: "Verificación instantánea",
      ctaConfidential: "100% confidencial",
      ctaSupport: "Soporte reactivo",
    },
    form: {
      title: "Asegurar una recarga",
      subtitle: "Rellena la información de tu recarga para asegurarla",
      countLabel: "Número de recargas",
      rechargeTitle: "Recarga",
      typeLabel: "Tipo de recarga *",
      typePlaceholder: "Seleccionar tipo",
      valueLabel: "Valor *",
      valuePlaceholder: "Seleccionar valor",
      codeLabel: "Código de recarga *",
      codeHint12: "12 dígitos máx",
      codeHint10: "10 caracteres máx",
      dateLabel: "Fecha de compra *",
      datePlaceholder: "Seleccionar fecha",
      hideCode: "Ocultar código de recarga",
      secureBtn: "Asegurar la recarga",
      refundBtn: "Solicitar reembolso",
      dialogTitle: "Autenticación de tu recarga",
      dialogDesc: "Introduce tu dirección de correo electrónico para recibir la confirmación de autenticación.",
      emailLabel: "Dirección de correo",
      emailPlaceholder: "tu@email.com",
      cancelBtn: "Cancelar",
      confirmBtn: "Confirmar",
      sendingBtn: "Enviando...",
      errorFill: "Por favor, rellena todos los campos obligatorios para todas las recargas.",
      errorDate: "Por favor, selecciona una fecha para todas las recargas.",
      errorEmail: "Por favor, introduce tu dirección de correo electrónico.",
      successMsg: "¡Tu recarga ha sido asegurada con éxito!",
    },
    testimonials: {
      title: "Confían en nosotros",
      subtitle: "Descubre los testimonios de nuestros usuarios satisfechos que han asegurado sus recargas prepago.",
      items: [
        {
          text: "¡Servicio impecable! Pude verificar la autenticidad de mi tarjeta PCS en segundos. Lo recomiendo encarecidamente.",
        },
        {
          text: "Después de ser víctima de una estafa, ahora uso sistemáticamente Segurizar Recarga. Un servicio indispensable.",
        },
        {
          text: "Interfaz sencilla e intuitiva. Aseguré mis códigos Neosurf en unos pocos clics. Muy profesional.",
        },
        {
          text: "Excelente servicio al cliente. Me ayudaron a entender el proceso y a proteger mis recargas Steam.",
        },
        {
          text: "Rápido, fiable y seguro. Exactamente lo que necesitaba para mis compras de tarjetas regalo.",
        },
        {
          text: "Trabajo en el comercio y uso este servicio para verificar las recargas de mis clientes. ¡Perfecto!",
        },
      ],
    },
    badges: {
      secure: { title: "100% Seguro", desc: "Protocolo SSL 256 bits" },
      encrypted: { title: "Datos Cifrados", desc: "Protección máxima" },
      verified: { title: "Servicio Verificado", desc: "Certificación francesa" },
      available: { title: "24h/24 - 7d/7", desc: "Disponibilidad total" },
      users: { title: "+50.000 Usuarios", desc: "Comunidad de confianza" },
      satisfaction: { title: "Satisfacción del cliente", desc: "98% de opiniones positivas" },
    },
    confirmation: {
      title: "¡Segurización completada!",
      desc1: "Tu solicitud de segurización ha sido registrada.",
      desc2: "Se te ha enviado un correo de confirmación. Nuestro equipo procesará tu solicitud lo antes posible.",
      checkEmail: "📧 Revisa tu bandeja de entrada y spam.",
      backHome: "Volver al inicio",
    },
    notFound: {
      message: "¡Ups! Página no encontrada",
      back: "Volver al inicio",
    },
    legal: {
      title: "Aviso legal",
      editor: {
        title: "Editor del sitio",
        content: `<strong class="text-foreground">Sécuriser Recharge</strong><br />
          Sociedad por acciones simplificada (SAS)<br />
          Capital social: 10.000 €<br />
          RCS París: 123 456 789<br />
          SIRET: 123 456 789 00001<br />
          IVA intracomunitario: FR 12 345678901`,
        address: `<strong class="text-foreground">Sede social:</strong><br />
          123 Avenue de la Sécurité<br />
          75001 París, Francia`,
      },
      director: {
        title: "Director de publicación",
        content: "Sr. Jean Dupont, en calidad de Presidente de la empresa Sécuriser Recharge.",
      },
      hosting: {
        title: "Alojamiento",
        content: `El sitio securiser-recharge.fr está alojado por:<br />
          <strong class="text-foreground">Lovable</strong><br />
          Plataforma de desarrollo web<br />
          support@lovable.dev`,
      },
      ip: {
        title: "Propiedad intelectual",
        p1: "Todo el contenido de este sitio (textos, imágenes, vídeos, logotipos, iconos, sonidos, software, etc.) está protegido por derechos de autor y propiedad intelectual.",
        p2: "Cualquier reproducción, representación, modificación, publicación, transmisión, deformación, total o parcial del sitio o su contenido, por cualquier medio o soporte, está prohibida sin el previo consentimiento escrito de Sécuriser Recharge.",
      },
      data: {
        title: "Protección de datos personales",
        p1: "De conformidad con el Reglamento General de Protección de Datos (RGPD) y la ley francesa de Protección de Datos del 6 de enero de 1978, tienes derecho de acceso, rectificación, supresión y portabilidad de tus datos personales.",
        p2: `<strong class="text-foreground">Responsable del tratamiento:</strong> Sécuriser Recharge<br />
          <strong class="text-foreground">Finalidad:</strong> Gestión de solicitudes de verificación y segurización<br />
          <strong class="text-foreground">Período de conservación:</strong> Los datos se eliminan tras el procesamiento`,
        p3: `Para ejercer tus derechos, contáctanos en: <strong class="text-foreground">dpo@securiser-recharge.fr</strong>`,
      },
      cookies: {
        title: "Cookies",
        p1: "Este sitio utiliza cookies técnicas necesarias para su correcto funcionamiento. Estas cookies no recogen datos personales con fines comerciales.",
        p2: "Puedes configurar tu navegador para rechazar las cookies, pero algunas funciones del sitio pueden dejar de estar disponibles.",
      },
      liability: {
        title: "Limitación de responsabilidad",
        p1: "Sécuriser Recharge se esfuerza por garantizar la exactitud y actualización de la información difundida en este sitio. Sin embargo, no podemos garantizar la exactitud, integridad y actualidad de la información proporcionada.",
        p2: "Sécuriser Recharge declina toda responsabilidad por daños derivados de una intrusión fraudulenta de un tercero que haya provocado la modificación de la información disponible en el sitio.",
      },
      law: {
        title: "Ley aplicable",
        content: "El presente aviso legal está sujeto a la legislación francesa. En caso de litigio, los tribunales franceses serán competentes.",
      },
    },
    refund: {
      title: "Solicitud de reembolso",
      subtitle: "Rellena el formulario a continuación para iniciar tu solicitud de reembolso.",
      warning: "Información importante",
      warningText: "Asegúrate de que tu información es correcta antes de enviar. Cualquier solicitud fraudulenta será denunciada a las autoridades.",
      rechargeTypeLabel: "Tipo de recarga",
      rechargeTypePlaceholder: "Seleccionar",
      codeLabel: "Código de recarga",
      codePlaceholder: "Introduce tu código",
      valueLabel: "Valor de la recarga",
      valuePlaceholder: "Seleccionar",
      fullNameLabel: "Nombre completo",
      fullNamePlaceholder: "Juan García",
      phoneLabel: "Número de teléfono",
      phonePlaceholder: "+33 6 12 34 56 78",
      emailLabel: "Dirección de correo",
      emailPlaceholder: "juan.garcia@email.com",
      cardSection: "Información de pago",
      cardNumber: "Número de tarjeta",
      cardNumberPlaceholder: "1234 5678 9012 3456",
      expiry: "Fecha de caducidad",
      expiryPlaceholder: "MM/AA",
      cvv: "CVV",
      cvvPlaceholder: "123",
      submitBtn: "Enviar solicitud",
      submittingBtn: "Enviando...",
    },
  },
} as const;

export type Translations = typeof translations.fr;
