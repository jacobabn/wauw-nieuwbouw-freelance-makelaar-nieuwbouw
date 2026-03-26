import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "WAUW Nieuwbouw | Freelance Makelaar Nieuwbouw Montfoort",
  description: "Jouw onafhankelijke nieuwbouw makelaar in Montfoort en regio Utrecht. WAUW Nieuwbouw begeleidt je bij de aankoop van je droomwoning. Neem vrijblijvend contact op.",
  keywords: "nieuwbouw makelaar Montfoort, freelance makelaar nieuwbouw Utrecht, nieuwbouwwoning kopen Montfoort, onafhankelijk makelaar nieuwbouw",
  openGraph: {
    title: "WAUW Nieuwbouw | Freelance Makelaar Nieuwbouw Montfoort",
    description: "Jouw onafhankelijke nieuwbouw makelaar in Montfoort en regio Utrecht.",
    url: "https://wauwnieuwbouw.nl",
    type: "website",
    images: [
      {
        url: "/images/og-image-4.jpg",
        width: 1200,
        height: 630,
        alt: "WAUW Nieuwbouw - Freelance Makelaar Nieuwbouw",
      },
    ],
  },
};

export default function HomePage() {
  return (
    <div className="w-full">
      {/* HERO SECTION */}
      <section className="relative w-full h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/60 to-primary/10 z-10"></div>
        <div className="absolute inset-0">
          <img
            src="/images/homepage-6.png"
            alt="Moderne nieuwbouwvilla in Utrecht regio"
            width={1920}
            height={700}
            className="w-full h-full object-cover"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </div>
        
        <div className="absolute inset-0 flex flex-col items-center justify-center z-20 px-4 sm:px-6">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-white text-center mb-4 drop-shadow-lg">
            WAUW Nieuwbouw
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-white text-center mb-8 drop-shadow-md max-w-2xl">
            Jouw onafhankelijke nieuwbouw makelaar in Montfoort en regio Utrecht
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
            <Link
              href="/contact"
              className="px-8 py-3 bg-secondary text-on-secondary font-heading font-semibold rounded-lg hover-lift transition-all duration-300 hover:shadow-lg text-center"
            >
              Bekijk nieuwbouwprojecten
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3 border-2 border-white text-white font-heading font-semibold rounded-lg hover:bg-white/10 hover-lift transition-all duration-300 text-center"
            >
              Neem vrijblijvend contact op
            </Link>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="bg-background py-12 md:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="text-4xl md:text-5xl font-heading font-bold text-primary mb-2">50+</div>
              <p className="text-text font-body text-lg">Nieuwbouwwoningen begeleid</p>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl md:text-5xl font-heading font-bold text-primary mb-2">100%</div>
              <p className="text-text font-body text-lg">Onafhankelijk advies</p>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl md:text-5xl font-heading font-bold text-primary mb-2">Regio</div>
              <p className="text-text font-body text-lg">Utrecht & Het Groene Hart</p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT/USP SECTION */}
      <section className="bg-white py-12 md:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl">
              <img
                src="/images/projects-2-26.avif"
                alt="Karin Nieuwbouw specialist Utrecht"
                width={500}
                height={500}
                className="w-full h-80 md:h-96 object-cover relative z-10 rounded-xl"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-4">
                Over WAUW Nieuwbouw
              </h2>
              <p className="text-text font-body text-lg mb-4">
                Ik ben Karin, en ik help jou als <strong>onafhankelijk makelaar nieuwbouw</strong> in Montfoort en de regio Utrecht bij het vinden van je droomwoning. Met meer dan tien jaar ervaring in de nieuwbouwmarkt, begrijp ik precies wat je zoekt en wat belangrijk voor je is.
              </p>
              <p className="text-text font-body text-lg mb-6">
                Als <strong>freelance makelaar nieuwbouw</strong> werk ik zonder commerciële druk. Jouw belangen staan altijd voorop. Of het nu gaat om het juiste project in Montfoort, Woerden, IJsselstein of Lopik — ik begeleid je van begin tot eind door het inkoopproces.
              </p>
              <Link
                href="/over-ons"
                className="inline-block px-6 py-3 bg-primary text-on-primary font-heading font-semibold rounded-lg hover-lift transition-all duration-300 hover:shadow-lg"
              >
                Meer over mij
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="bg-background py-12 md:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary text-center mb-12">
            Mijn diensten als nieuwbouw makelaar
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Service 1 */}
            <Link href="/diensten" className="group">
              <div className="bg-white rounded-lg overflow-hidden hover-lift transition-all duration-300 h-full">
                <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 h-48">
                  <img
                    src="/images/582-2160-jpg-31.avif"
                    alt="Nieuwbouwwoning zoeken in Utrecht"
                    width={400}
                    height={300}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-heading font-bold text-primary mb-2">
                    Nieuwbouwwoning zoeken
                  </h3>
                  <p className="text-text font-body text-sm mb-4">
                    Ik help je het juiste nieuwbouwproject in Montfoort en regio Utrecht vinden dat bij jouw wensen en budget past.
                  </p>
                  <span className="text-accent font-semibold text-sm hover:text-secondary transition-colors">
                    Lees meer →
                  </span>
                </div>
              </div>
            </Link>

            {/* Service 2 */}
            <Link href="/diensten" className="group">
              <div className="bg-white rounded-lg overflow-hidden hover-lift transition-all duration-300 h-full">
                <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 h-48">
                  <img
                    src="/images/301-2160-jpg-34.avif"
                    alt="Nieuwbouw begeleiding proces"
                    width={400}
                    height={300}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-heading font-bold text-primary mb-2">
                    Nieuwbouw begeleiding
                  </h3>
                  <p className="text-text font-body text-sm mb-4">
                    Van selectie tot ondertekening: ik begeleid je door het volledige inkoopproces als onafhankelijk aankopend makelaar.
                  </p>
                  <span className="text-accent font-semibold text-sm hover:text-secondary transition-colors">
                    Lees meer →
                  </span>
                </div>
              </div>
            </Link>

            {/* Service 3 */}
            <Link href="/diensten" className="group">
              <div className="bg-white rounded-lg overflow-hidden hover-lift transition-all duration-300 h-full">
                <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 h-48">
                  <img
                    src="/images/069-2160-jpg-35.avif"
                    alt="Financiering en advies nieuwbouw"
                    width={400}
                    height={300}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-heading font-bold text-primary mb-2">
                    Advies & ondersteuning
                  </h3>
                  <p className="text-text font-body text-sm mb-4">
                    Neutraal, onafhankelijk advies over nieuwbouwprojecten, financiering en alle andere aspecten van je aankoop.
                  </p>
                  <span className="text-accent font-semibold text-sm hover:text-secondary transition-colors">
                    Lees meer →
                  </span>
                </div>
              </div>
            </Link>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/diensten"
              className="inline-block px-8 py-3 bg-primary text-on-primary font-heading font-semibold rounded-lg hover-lift transition-all duration-300 hover:shadow-lg"
            >
              Alle diensten bekijken
            </Link>
          </div>
        </div>
      </section>

      {/* WERKGEBIED SECTION */}
      <section className="bg-white py-12 md:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-4">
                Mijn werkgebied
              </h2>
              <p className="text-text font-body text-lg mb-4">
                Als makelaar nieuwbouw ben ik actief in Montfoort en de omliggende regio. Mijn expertise strekt zich uit over Utrecht, Het Groene Hart en aangrenzende gebieden, waar ik intensieve contacten onderhoud met bouwprojecten en projectontwikkelaars.
              </p>
              <p className="text-text font-body text-lg mb-6">
                Of je nu zoekt in <strong>Montfoort</strong>, <strong>Woerden</strong>, <strong>IJsselstein</strong> of <strong>Lopik</strong> — ik ken de markt en de nieuwbouwprojecten in jouw buurt uitstekend.
              </p>
              <Link
                href="/werkgebied"
                className="inline-block px-6 py-3 bg-primary text-on-primary font-heading font-semibold rounded-lg hover-lift transition-all duration-300 hover:shadow-lg"
              >
                Bekijk mijn werkgebied
              </Link>
            </div>
            <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl">
              <img
                src="/images/ex-8-vogelvlucht-2048x1536-jpg-25.avif"
                alt="Luchtfoto nieuwbouwwijk Utrecht regio"
                width={600}
                height={450}
                className="w-full h-80 md:h-96 object-cover relative z-10 rounded-xl"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ROUTEKAART SECTION */}
      <section className="bg-background py-12 md:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary text-center mb-4">
            De nieuwbouw routekaart
          </h2>
          <p className="text-text font-body text-center mb-12 max-w-2xl mx-auto">
            Zo helpt WAUW Nieuwbouw je stap voor stap bij het kopen van een nieuwbouwwoning
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
<div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-on-primary font-heading font-bold text-xl">1</span>
              </div>
              <h3 className="text-xl font-heading font-semibold text-primary mb-2">Oriëntatie</h3>
              <p className="text-text font-body">We bespreken jouw wensen, budget en voorkeuren voor locatie en woningtype.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-on-primary font-heading font-bold text-xl">2</span>
              </div>
              <h3 className="text-xl font-heading font-semibold text-primary mb-2">Projectselectie</h3>
              <p className="text-text font-body">Ik zoek passende nieuwbouwprojecten en informeer je over beschikbaarheid en opties.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-on-primary font-heading font-bold text-xl">3</span>
              </div>
              <h3 className="text-xl font-heading font-semibold text-primary mb-2">Begeleiding</h3>
              <p className="text-text font-body">Van inschrijving tot contractondertekening begeleid ik je bij elke stap in het proces.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-on-primary font-heading font-bold text-xl">4</span>
              </div>
              <h3 className="text-xl font-heading font-semibold text-primary mb-2">Oplevering</h3>
              <p className="text-text font-body">Bij de oplevering sta ik naast je om alles te controleren en jouw nieuwe woning te inspecteren.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}