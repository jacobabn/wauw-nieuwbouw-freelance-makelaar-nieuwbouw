import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Over Ons | WAUW Nieuwbouw | Freelance Makelaar Nieuwbouw Montfoort",
  description: "Ontdek het verhaal van WAUW Nieuwbouw — uw onafhankelijke freelance makelaar nieuwbouw in Montfoort en regio Utrecht. Persoonlijke begeleiding, lokale expertise, volledige onafhankelijkheid.",
  openGraph: {
    title: "Over Ons | WAUW Nieuwbouw",
    description: "Freelance makelaar nieuwbouw Montfoort — onafhankelijk, persoonlijk, lokaal.",
    url: "https://wauwnieuwbouw.nl/over-ons",
    type: "website",
  },
};

export default function OverOnsPage() {
  return (
    <div className="bg-background text-text font-body">
      <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <ol itemScope itemType="https://schema.org/BreadcrumbList" className="flex items-center space-x-2 text-sm text-primary/60">
          <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <Link href="/" itemProp="item" className="hover:text-primary transition-colors"><span itemProp="name">Home</span></Link>
            <meta itemProp="position" content="1" />
          </li>
          <li><span>/</span></li>
          <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <span itemProp="name" className="text-primary font-medium">Over Ons</span>
            <meta itemProp="position" content="2" />
          </li>
        </ol>
      </nav>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg">
            <img 
              src="/images/projects-2-27.avif" 
              alt="Karin — freelance makelaar nieuwbouw Montfoort" 
              width={500}
              height={600}
              className="w-full h-96 md:h-full object-cover rounded-lg" 
              loading="lazy"
              decoding="async"
            />
          </div>
          
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary">
              Over Karin
            </h1>
            <h2 className="text-2xl md:text-3xl font-heading text-accent">
              De Makelaar Achter WAUW Nieuwbouw
            </h2>
            
            <div className="prose prose-lg max-w-none space-y-4 text-text leading-relaxed">
              <p>
                WAUW Nieuwbouw is geboeid uit de passie voor nieuwbouwprojecten en de wens om als onafhankelijk makelaar nieuwbouw echt het verschil te maken voor mijn klanten. Als freelance makelaar nieuwbouw in Montfoort en de regio Utrecht werk ik uitsluitend voor jouw belangen — zonder de bureaucratie van een grote makelaarskantoor.
              </p>
              
              <p>
                Mijn roots liggen diep in Montfoort en omgeving. Ik ken de nieuwbouwprojecten, de ontwikkelaars, de markt en vooral de mensen die hier wonen. Die lokale kennis, gecombineerd met mijn expertise als aankopend makelaar nieuwbouw, maakt dat ik jou echt begeleidt bij het vinden en kopen van jouw droomwoning.
              </p>
              
              <p>
                Wat me drijft? Het moment waarop een klant de sleutel in handen krijgt en zijn nieuwe huis betreedt. Die blijdschap, die erkenning — dat maakt het werk betekenisvol. En dat kan ik alleen bereiken door eerlijk, integer en voluit voor jou in te zetten.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-12 text-center">
            Mijn Werkfilosofie
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-8 hover-lift shadow-md transition-all duration-300">
              <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-secondary" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M13 7H7v6h6V7z" />
                  <path fillRule="evenodd" d="M7 2a1 1 0 012 0v1h2V2a1 1 0 112 0v1h2V2a1 1 0 112 0v1a2 2 0 012 2v2h1a1 1 0 110 2h-1v2h1a1 1 0 110 2h-1v2a2 2 0 01-2 2v1a1 1 0 11-2 0v-1h-2v1a1 1 0 11-2 0v-1a2 2 0 01-2-2v-2H4a1 1 0 110-2h1V9H4a1 1 0 110-2h1V5a2 2 0 012-2v-1a1 1 0 012 0v1h2V2z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-heading font-bold text-primary mb-3">
                Onafhankelijkheid
              </h3>
              <p className="text-text/80 leading-relaxed">
                Als freelance makelaar nieuwbouw werk ik volledig onafhankelijk. Geen grote organisatie, geen verplichtingen naar projectontwikkelaars — alleen jouw belangen voorop.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 hover-lift shadow-md transition-all duration-300">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-accent" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                </svg>
              </div>
              <h3 className="text-xl font-heading font-bold text-primary mb-3">
                Persoonlijke Begeleiding
              </h3>
              <p className="text-text/80 leading-relaxed">
                Je spreekt direct met mij. Geen doorschuiven naar assistenten. Ik begeleid je persoonlijk bij elke stap van jouw nieuwbouw aankoop — van eerste bezichtiging tot sleuteloverhandiging.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 hover-lift shadow-md transition-all duration-300">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-heading font-bold text-primary mb-3">
                Lokale Expertise
              </h3>
              <p className="text-text/80 leading-relaxed">
                Ik ben thuis in Montfoort en de regio Utrecht. Ik ken de nieuwbouwprojecten, ontwikkelaars, buurtschappen en de markt van binnenuit — die kennis deel ik graag met jou.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 order-2 md:order-1">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary">
              Mijn Aanpak
            </h2>
            
            <div className="space-y-4 text-text leading-relaxed">
              <p>
                Elk nieuwbouwtraject is uniek. Daarom werk ik niet volgens een stijf sjabloon, maar volg ik jouw wensen, vragen en bezorgdheden. Of je nu op zoek bent naar je eerste woning, een upgrade zoekt of als belegger een nieuwbouwproject wilt verkennen — ik ben er om je deskundig en eerlijk te adviseren.
              </p>
              
              <p>
                Als makelaar nieuwbouw regio Utrecht help ik je niet alleen bij het vinden van het juiste project. Ik begeleid je ook bij onderhandelen, financiering, aansluitprocedures en alles wat daarbij komt. Jij kunt je ontspannen, ik zorg voor de details.
              </p>
            </div>
          </div>
          
          <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg order-1 md:order-2">
            <img 
              src="/images/ex-8-vogelvlucht-2048x1536-jpg-25.avif" 
              alt="Nieuwbouwproject vogelvlucht — makelaar nieuwbouw Montfoort" 
              width={600}
              height={450}
              className="w-full h-96 object-cover rounded-lg" 
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      <section className="bg-primary text-on-primary py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-heading font-bold mb-2">
                100%
              </div>
              <p className="text-on-primary/90">
                Onafhankelijk — jouw belangen voorop
              </p>
            </div>
            
            <div>
              <div className="text-4xl md:text-5xl font-heading font-bold mb-2">
                10+
              </div>
              <p className="text-on-primary/90">
                Jaar ervaring in nieuwbouwbegeleiding
              </p>
            </div>
            
            <div>
              <div className="text-4xl md:text-5xl font-heading font-bold mb-2">
                150+
              </div>
              <p className="text-on-primary/90">
                Tevreden klanten in Montfoort en Utrecht
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg">
            <img 
              src="/images/nieuwbouw-heerhugowaard-vaanpark-binnent-20.avif" 
              alt="Nieuwbouwwoning — aankopend makelaar nieuwbouw" 
              width={600}
              height={450}
              className="w-full h-96 object-cover rounded-lg" 
              loading="lazy"
              decoding="async"
            />
          </div>
          
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary">
              Waarom WAUW Nieuwbouw Kiezen?
            </h2>
            
            <ul className="space-y-4 text-text leading-relaxed">
              <li className="flex items-start gap-4">
                <span className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="w-2 h-2 bg-accent rounded-full"></span>
                </span>
                <span><strong>Direct contact:</strong> Je spreekt altijd met Karin, niet met een doorverbinding of assistent.</span>
              </li>
              
              <li className="flex items-start gap-4">
                <span className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="w-2 h-2 bg-accent rounded-full"></span>
                </span>
                <span><strong>Lokale kennis:</strong> Als woonachtige in de regio ken ik elk project, elke buurt, elke ontwikkelaar persoonlijk.</span>
              </li>
              
              <li className="flex items-start gap-4">
                <span className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-1">
<span className="w-2 h-2 bg-accent rounded-full"></span>
                </span>
                <span><strong>Transparant:</strong> Geen verborgen kosten of verrassingen. Je weet altijd waar je aan toe bent.</span>
              </li>

              <li className="flex items-start gap-4">
                <span className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="w-2 h-2 bg-accent rounded-full"></span>
                </span>
                <span><strong>Van A tot Z:</strong> Van het eerste gesprek tot de sleuteloverdracht sta ik naast je.</span>
              </li>

              <li className="flex items-start gap-4">
                <span className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="w-2 h-2 bg-accent rounded-full"></span>
                </span>
                <span><strong>Geen gedoe:</strong> Ik neem het papierwerk, de onderhandelingen en de communicatie met de ontwikkelaar volledig uit handen.</span>
              </li>
            </ul>

            <div className="pt-4">
              <a
                href="/contact"
                className="inline-block bg-accent hover:bg-accent/90 text-white font-semibold px-8 py-4 rounded-lg transition-colors duration-200"
              >
                Neem contact op
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}