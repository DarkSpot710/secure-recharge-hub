import transcashLogo from "@/assets/partners/transcash.png";
import neosurfLogo from "@/assets/partners/neosurf.png";
import pcsLogo from "@/assets/partners/pcs.png";
import paysafecardLogo from "@/assets/partners/paysafecard.png";

const PartnersBanner = () => {
  const partners = [
    { name: "Transcash", logo: transcashLogo },
    { name: "Neosurf", logo: neosurfLogo },
    { name: "PCS", logo: pcsLogo },
    { name: "Paysafecard", logo: paysafecardLogo },
  ];

  return (
    <section className="py-12 bg-muted/30">
      <div className="container">
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-center text-navy mb-8">
          Nos partenaires
        </h2>
        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="bg-card rounded-xl p-4 shadow-card hover:shadow-lg transition-shadow"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="h-16 md:h-20 w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersBanner;
