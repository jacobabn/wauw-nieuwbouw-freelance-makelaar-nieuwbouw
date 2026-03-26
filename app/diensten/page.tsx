import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Diensten | WAUW Nieuwbouw | Freelance Makelaar Nieuwbouw Montfoort",
  description: "Uitgebreide diensten van WAUW Nieuwbouw: aankopend makelaar nieuwbouw, projectbegeleiding, bouwkundige oplevering & contractcontrole. Freelance makelaar in Montfoort en regio Utrecht.",
};

export default function DienstenPage() {
  return (
    <div className="bg-background">
      <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <ol itemScope itemType="https://schema.org/BreadcrumbList" className="flex items-center space-x-2 text-sm text-primary/60">
          <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <Link href="/" itemProp="item" className="hover:text-primary transition-colors duration-300">
              <span itemProp="name">Home</span>
            </Link>
            <meta itemProp="position" content="1" />
          </li>
          <li className="text-primary/40">/</li>
          <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <span itemProp="name" className="text-primary font-heading font-semibold">Diensten</span>
            <meta itemProp="position" content="2" />
          </li>
        </ol>
      </nav>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-6">
            Nieuwbouw Diensten & Begeleiding
          </h1>
          <p className="text-lg text-text font-body max-w-3xl mb-4">
            Als onafhankelijk makelaar in nieuwbouw bieden wij een compleet scala aan diensten om uw nieuwbouwaankoop in Montfoort en de regio Utrecht soepel en veilig te laten verlopen. Van eerste kennismaking tot sleutelsoverdracht: wij staan aan uw zijde.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          <div itemScope itemType="https://schema.org/Service" className="group bg-white rounded-lg overflow-hidden shadow-md hover-lift transition-all duration-300">
            <div className="relative overflow-hidden h-48 md:h-56 bg-gradient-to-br from-primary/10 to-accent/10">
              <img
                src="/images/582-2160-jpg-31.avif"
                alt="Aankopend makelaar nieuwbouw begeleiding in Montfoort"
                width={800}
                height={450}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
            <div className="p-6">
              <h2 itemProp="name" className="text-2xl font-heading font-bold text-primary mb-3">
                Aankopend Makelaar Nieuwbouw
              </h2>
              <p itemProp="description" className="text-text font-body mb-4">
                Volledige begeleiding bij uw nieuwbouwaankoop. Wij helpen u bij het selecteren van het juiste project, onderhandelingen met projectontwikkelaars, en begeleiding door het gehele proces tot sleutelsoverdracht.
              </p>
              <ul className="space-y-2 text-sm text-text/80 font-body">
                <li className="flex items-start gap-2">
                  <span className="text-secondary font-bold mt-1">•</span>
                  <span>Projectselectie en advies</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary font-bold mt-1">•</span>
                  <span>Onderhandelingen makelaar</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary font-bold mt-1">•</span>
                  <span>Financieringsadvies</span>
                </li>
              </ul>
            </div>
          </div>

          <div itemScope itemType="https://schema.org/Service" className="group bg-white rounded-lg overflow-hidden shadow-md hover-lift transition-all duration-300">
            <div className="relative overflow-hidden h-48 md:h-56 bg-gradient-to-br from-primary/10 to-accent/10">
              <img
                src="/images/301-2160-jpg-34.avif"
                alt="Nieuwbouwproject begeleiding door onafhankelijk makelaar"
                width={800}
                height={450}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
            <div className="p-6">
              <h2 itemProp="name" className="text-2xl font-heading font-bold text-primary mb-3">
                Nieuwbouwproject Begeleiding
              </h2>
              <p itemProp="description" className="text-text font-body mb-4">
                Intensieve begeleiding gedurende de gehele bouwfase. Van eerste kennismaking bij de verkoper tot aan sleutelsoverdracht: wij monitoren alle mijlpalen en zorgen dat u goed geïnformeerd blijft.
              </p>
              <ul className="space-y-2 text-sm text-text/80 font-body">
                <li className="flex items-start gap-2">
                  <span className="text-secondary font-bold mt-1">•</span>
                  <span>Voortgangsmonitoring bouw</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary font-bold mt-1">•</span>
                  <span>Communicatie met bouwbedrijf</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary font-bold mt-1">•</span>
                  <span>Meldingenbeheer</span>
                </li>
              </ul>
            </div>
          </div>

          <div itemScope itemType="https://schema.org/Service" className="group bg-white rounded-lg overflow-hidden shadow-md hover-lift transition-all duration-300">
            <div className="relative overflow-hidden h-48 md:h-56 bg-gradient-to-br from-primary/10 to-accent/10">
              <img
                src="/images/069-2160-jpg-35.avif"
                alt="Bouwkundige oplevering nieuwbouwwoning"
                width={800}
                height={450}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
            <div className="p-6">
              <h2 itemProp="name" className="text-2xl font-heading font-bold text-primary mb-3">
                Bouwkundige Oplevering
              </h2>
              <p itemProp="description" className="text-text font-body mb-4">
                Professionele controle van uw nieuwbouwwoning voordat u de sleutels ontvangt. Onze experts inspecteer elke hoek en controleren alle installaties en afwerkingen.
              </p>
              <ul className="space-y-2 text-sm text-text/80 font-body">
                <li className="flex items-start gap-2">
                  <span className="text-secondary font-bold mt-1">•</span>
                  <span>Uitgebreide bouwkundige inspectie</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary font-bold mt-1">•</span>
                  <span>Gereedschapslijst opstellen</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary font-bold mt-1">•</span>
                  <span>Afwerkingen controleren</span>
                </li>
              </ul>
            </div>
          </div>

          <div itemScope itemType="https://schema.org/Service" className="group bg-white rounded-lg overflow-hidden shadow-md hover-lift transition-all duration-300">
            <div className="relative overflow-hidden h-48 md:h-56 bg-gradient-to-br from-primary/10 to-accent/10">
              <img
                src="/images/parijsch-2-e1562055833716-jpg-33.avif"
                alt="Contractcontrole en juridisch advies nieuwbouw"
                width={800}
                height={450}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
            <div className="p-6">
              <h2 itemProp="name" className="text-2xl font-heading font-bold text-primary mb-3">
                Contractcontrole & Juridisch Advies
              </h2>
              <p itemProp="description" className="text-text font-body mb-4">
                Wij controleren alle contracten en juridische documenten voordat u deze ondertekent. Ons netwerk van juridische adviseurs staat klaar om u te beschermen.
              </p>
              <ul className="space-y-2 text-sm text-text/80 font-body">
                <li className="flex items-start gap-2">
                  <span className="text-secondary font-bold mt-1">•</span>
                  <span>Contract analyse en advies</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary font-bold mt-1">•</span>
                  <span>Juridische bescherming</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary font-bold mt-1">•</span>
                  <span>Notariële begeleiding</span>
                </li>
              </ul>
            </div>
          </div>

          <div itemScope itemType="https://schema.org/Service" className="group bg-white rounded-lg overflow-hidden shadow-md hover-lift transition-all duration-300">
            <div className="relative overflow-hidden h-48 md:h-56 bg-gradient-to-br from-primary/10 to-accent/10">
              <img
                src="/images/179-2160-jpg-32.avif"
                alt="Meer- en minderwerk begeleiding nieuwbouwkoop"
                width={800}
                height={450}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
            <div className="p-6">
              <h2 itemProp="name" className="text-2xl font-heading font-bold text-primary mb-3">
                Meer- en Minderwerkbegeleiding
              </h2>
              <p itemProp="description" className="text-text font-body mb-4">
                Begeleiding bij meer- en minderwerk tijdens de bouw. Wij zorgen ervoor dat alle extra werkzaamheden correct worden gedocumenteerd en afgerekend volgens de overeenkomsten.
              </p>
              <ul className="space-y-2 text-sm text-text/80 font-body">
                <li className="flex items-start gap-2">
                  <span className="text-secondary font-bold mt-1">•</span>
                  <span>Begeleiding extra werkzaamheden</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary font-bold mt-1">•</span>
                  <span>Kostencontrole en facturering</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary font-bold mt-1">•</span>
                  <span>Contractafwikkelingen</span>
                </li>
              </ul>
            </div>
          </div>

          <div itemScope itemType="https://schema.org/Service" className="group bg-white rounded-lg overflow-hidden shadow-md hover-lift transition-all duration-300">
            <div className="relative overflow-hidden h-48 md:h-56 bg-gradient-to-br from-primary/10 to-accent/10">
              <img
                src="/images/projects-2-21.avif"
                alt="Nabegeleidings service makelaar nieuwbouw"
                width={800}
                height={450}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
            <div className="p-6">
              <h2 itemProp="name" className="text-2xl font-heading font-bold text-primary mb-3">
                Nabegeleiding & Garantiebeheer
              </h2>
              <p itemProp="description" className="text-text font-body mb-4">
                Ook na de sleutelsoverdracht blijven we betrokken. Wij helpen u met garantievragen en ondersteuning in de eerste periode in uw nieuwe nieuwbouwwoning.
              </p>
              <ul className="space-y-2 text-sm text-text/80 font-body">
                <li className="flex items-start gap-2">
                  <span className="text-secondary font-bold mt-1">•</span>
                  <span>Garantieafhandeling</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary font-bold mt-1">•</span>
                  <span>Nabegeleidings ondersteuning</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary font-bold mt-1">•</span>
                  <span>Vervolgadvisering</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <section className="bg-white rounded-lg shadow-md p-8 md:p-12 mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-8">
            Waarom een onafhankelijk makelaar bij nieuwbouw?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-heading font-semibold text-primary mb-4">
                Een veel gemaakte misvatting
              </h3>
              <p className="text-text font-body mb-4">
                Veel mensen denken dat ze bij nieuwbouw geen makelaar nodig hebben. De projectontwikkelaar heeft immers al een verkoopmakelaar. Maar deze makelaar behartigt de belangen van de verkoper, niet die van u als koper.
              </p>
              <p className="text-text font-body">
                Een onafhankelijk aankoopmakelaar staat volledig aan uw kant en zorgt ervoor dat u de beste deal krijgt, dat het contract klopt en dat u niet voor verrassingen komt te staan.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-heading font-semibold text-primary mb-4">
                Wat levert het u op?
              </h3>
              <ul className="space-y-3 text-text font-body">
                <li className="flex items-start gap-2">
                  <span className="text-secondary font-bold mt-1">✓</span>
                  <span>Onafhankelijk advies zonder verborgen belangen</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary font-bold mt-1">✓</span>
                  <span>Juridische controle van alle documenten</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary font-bold mt-1">✓</span>
                  <span>Onderhandelingsresultaat dat u geld bespaart</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary font-bold mt-1">✓</span>
                  <span>Begeleiding van begin tot eind</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary font-bold mt-1">✓</span>
                  <span>Rust en zekerheid tijdens het hele proces</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-accent/10 rounded-lg p-6">
            <h3 className="text-xl font-heading font-semibold text-primary mb-3">
              Wij kennen de nieuwbouwmarkt
            </h3>
            <p className="text-text font-body">
              Met jarenlange ervaring in de nieuwbouwmarkt weten wij precies waar u op moet letten, welke vragen u moet stellen en hoe u het beste uit uw nieuwbouwproject haalt. Van eerste oriëntatie tot oplevering en nabegeleiding — wij zijn er voor u.
            </p>
          </div>
        </section>

        <section className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-4">
            Klaar om te starten met uw nieuwbouwwoning?
          </h2>
          <p className="text-text font-body text-lg mb-8 max-w-2xl mx-auto">
            Neem vandaag nog contact met ons op voor een vrijblijvend gesprek over uw nieuwbouwplannen. Wij helpen u graag verder.
          </p>
          <a
            href="/contact"
            className="inline-block bg-secondary text-white font-heading font-semibold px-8 py-4 rounded-lg hover:bg-secondary/90 transition-colors duration-300 text-lg"
          >
            Neem contact op
          </a>
        </section>
      </section>
    </div>
  );
}