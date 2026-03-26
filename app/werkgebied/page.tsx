import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Werkgebied | WAUW Nieuwbouw — Freelance Makelaar Nieuwbouw",
  description: "Ontdek onze werkgebieden in Montfoort, Woerden, IJsselstein, Lopik en de regio Utrecht. WAUW Nieuwbouw begeleidt u bij het kopen van een nieuwbouwwoning.",
  keywords: "nieuwbouw makelaar Montfoort, freelance makelaar nieuwbouw Utrecht, nieuwbouwwoning kopen Montfoort, makelaar nieuwbouw regio Utrecht, nieuwbouw begeleiding Woerden",
  openGraph: {
    title: "Werkgebied | WAUW Nieuwbouw",
    description: "Specialist in nieuwbouw huizen in Montfoort, Woerden, IJsselstein, Lopik en Utrecht-regio.",
    type: "website",
  },
};

export default function WerkgebiedPage() {
  return (
    <div className="bg-background">
      <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <ol itemScope itemType="https://schema.org/BreadcrumbList" className="flex items-center space-x-2 text-sm text-primary/60">
          <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <Link href="/" itemProp="item" className="hover:text-primary transition-colors"><span itemProp="name">Home</span></Link>
            <meta itemProp="position" content="1" />
          </li>
          <li className="text-primary/40">/</li>
          <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <span itemProp="name" className="text-primary font-medium">Werkgebied</span>
            <meta itemProp="position" content="2" />
          </li>
        </ol>
      </nav>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <h1 className="text-4xl md:text-5xl font-heading text-primary mb-4">Werkgebied</h1>
        <p className="text-lg text-text/80 font-body max-w-2xl">
          Als onafhankelijk makelaar nieuwbouw ben ik actief in Montfoort en de regio Utrecht. Ik begeleiding u vakkundig en onpartijdig bij het vinden en kopen van uw droomwoning.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 p-8 border border-primary/20 hover-lift transition-all duration-300">
          <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full -mr-16 -mt-16"></div>
          <h2 className="text-3xl font-heading text-primary mb-4 relative z-10">Montfoort</h2>
          <p className="text-text font-body mb-4 relative z-10">
            Montfoort is het hart van ons werkgebied. Deze gezellige gemeente aan de Netlanden biedt de perfecte balans tussen dorpse rust en stedelijke voorzieningen. In Montfoort zijn verschillende nieuwbouwprojecten gerealiseerd en in ontwikkeling, van moderne appartementen tot vrijstaande gezinswoningen.
          </p>
          <p className="text-text font-body mb-6 relative z-10">
            Als lokale makelaar nieuwbouw ken ik de marktontwikkelingen, beschikbare projecten en de karakteristieke buurten van Montfoort uit mijn hoofd. Ik help u graag bij het vinden van uw ideale nieuwbouwwoning in Montfoort.
          </p>
          <Link href="/contact" className="inline-block bg-secondary hover:bg-secondary/90 text-on-secondary px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg relative z-10">
            Neem contact op
          </Link>
        </div>

        <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-accent/10 to-secondary/10 p-8 border border-accent/20 hover-lift transition-all duration-300">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -mr-16 -mt-16"></div>
          <h2 className="text-3xl font-heading text-primary mb-4 relative z-10">Woerden</h2>
          <p className="text-text font-body mb-4 relative z-10">
            Woerden is een groeiende gemeente met veel potentie voor nieuwbouwontwikkeling. De ligging dicht bij Utrecht en goede bereikbaarheid via de A12 maakt Woerden aantrekkelijk voor gezinnen en starters. Het centrum biedt winkels, restaurants en culturele voorzieningen.
          </p>
          <p className="text-text font-body mb-6 relative z-10">
            Als ervarener nieuwbouwmakelaar in de regio UTC begeleiding ik u graag bij de aankoop van een nieuwbouwwoning in Woerden. Ik heb inzicht in alle lopende projecten en toekomstige bouwplannen.
          </p>
          <Link href="/contact" className="inline-block bg-secondary hover:bg-secondary/90 text-on-secondary px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg relative z-10">
            Neem contact op
          </Link>
        </div>

        <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-secondary/10 to-primary/10 p-8 border border-secondary/20 hover-lift transition-all duration-300">
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full -mr-16 -mt-16"></div>
          <h2 className="text-3xl font-heading text-primary mb-4 relative z-10">IJsselstein</h2>
          <p className="text-text font-body mb-4 relative z-10">
            IJsselstein is een historische gemeente met een modern gezicht. Dankzij de spoorverbinding naar Utrecht is het een populaire plek voor forensen. Het centrum van IJsselstein heeft veel charme, en er zijn diverse nieuwbouwprojecten in en rond de stad.
          </p>
          <p className="text-text font-body mb-6 relative z-10">
            Als onafhankelijk makelaar nieuwbouw IJsselstein ben ik vertrouwd met de lokale markt en beschikbare appartementen en woningen. Laat mij u helpen uw perfecte woning te vinden in IJsselstein.
          </p>
          <Link href="/contact" className="inline-block bg-secondary hover:bg-secondary/90 text-on-secondary px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg relative z-10">
            Neem contact op
          </Link>
        </div>

        <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10 p-8 border border-primary/20 hover-lift transition-all duration-300">
          <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full -mr-16 -mt-16"></div>
          <h2 className="text-3xl font-heading text-primary mb-4 relative z-10">Lopik</h2>
          <p className="text-text font-body mb-4 relative z-10">
            Lopik ligt in Het Groene Hart van Utrecht, een gebied bekend om zijn natuurschoon en landelijke rust. Tegelijk groeit het aantal nieuwbouwprojecten: appartementen in het centrum en vrijstaande woningen in groene buurten.
          </p>
          <p className="text-text font-body mb-6 relative z-10">
            Met ervaring als freelance makelaar nieuwbouw in Lopik help ik u bij het vinden van uw droomwoning in deze groene oase. Ik heb actuele inzicht in alle beschikbare projecten en bouwplannen.
          </p>
          <Link href="/contact" className="inline-block bg-secondary hover:bg-secondary/90 text-on-secondary px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg relative z-10">
            Neem contact op
          </Link>
        </div>
      </section>

      <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-12 md:py-16 my-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-heading text-primary mb-8">Regio Utrecht — Het Groene Hart</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <p className="text-text font-body mb-4">
                De regio Utrecht biedt een unieke combinatie van landelijke rust en stedelijke voorzieningen. Van Het Groene Hart (Lopik, Woerden) tot aan de drukke universiteitsstad — er is altijd een plek die bij u past.
              </p>
              <p className="text-text font-body mb-4">
                De woningmarkt in de regio Utrecht is dynamisch en diverse. Zowel als koper als verkoper heeft u keuze uit verschillende segmenten en soorten projecten. Als onafhankelijk nieuwbouwmakelaar Utrecht heb ik een uitgebreid netwerk en diepgaande kennis van alle deeImarkten.
              </p>
              <p className="text-text font-body">
                Nieuwbouw in de regio Utrecht betekent toekomst: energiezuinige huizen, moderne voorzieningen, veilige buurten en duurzame neighborhoods. Ik begeleiding u stap voor stap naar uw ideale woning.
              </p>
            </div>
            <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 h-64 md:h-auto">
              <img 
                src="/images/forteneiland-vooraanzicht-jpg-36.avif" 
                alt="Moderne nieuwbouwwoningen in regio Utrecht" 
                width={600} 
                height={400} 
                className="w-full h-full object-cover relative z-10 rounded-lg"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <h2 className="text-3xl md:text-4xl font-heading text-primary mb-8">Waarom WAUW Nieuwbouw?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-white rounded-lg border border-primary/10 hover-lift transition-all duration-300">
            <div className="w-12 h-12 bg-secondary/20 rounded-lg mb-4 flex items-center justify-center">
              <span className="text-2xl text-secondary">🏡</span>
            </div>
            <h3 className="text-xl font-heading text-primary mb-2">Lokaal Expertise</h3>
            <p className="text-text font-body text-sm">
              Ik ken Montfoort en omgeving door en door. Mijn lokale netwerk zorgt voor toegang tot alle nieuwbouwprojecten in de regio.
            </p>
          </div>

          <div className="p-6 bg-white rounded-lg border border-primary/10 hover-lift transition-all duration-300">
            <div className="w-12 h-12 bg-secondary/20 rounded-lg mb-4 flex items-center justify-center">
              <span className="text-2xl text-secondary">🤝</span>
            </div>
            <h3 className="text-xl font-heading text-primary mb-2">Onafhankelijk Advies</h3>
            <p className="text-text font-body text-sm">
              Als freelance makelaar ben ik niet gebonden aan één makelaarskantoor. U krijgt zuiver advies, zonder verborgen belangen.
            </p>
          </div>

          <div className="p-6 bg-white rounded-lg border border-primary/10 hover-lift transition-all duration-300">
            <div className="w-12 h-12 bg-secondary/20 rounded-lg mb-4 flex items-center justify-center">
              <span className="text-2xl text-secondary">⚡</span>
            </div>
            <h3 className="text-xl font-heading text-primary mb-2">Snelle Begeleiding</h3>
            <p className="text-text font-body text-sm">
              Volledig persoonlijke aandacht en snelle reacties. U bent geen dossiernummer, maar onze prioriteit.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <h2 className="text-3xl md:text-4xl font-heading text-primary mb-6">Onze Werkgebieden Samengevat</h2>
        <div className="bg-white rounded-lg p-8 border border-primary/10">
          <ul className="space-y-4 text-text font-body">
            <li className="flex items-start">
              <span className="text-secondary font-bold mr-4 mt-1">✓</span>
              <span><strong>Montfoort</strong> — Ons thuisthuis: gezellige dorpsgemeente met groeiende nieuwbouwmarkt</span>
            </li>
            <li className="flex items-start">
              <span className="text-secondary font-bold mr-4 mt-1">✓</span>
              <span><strong>Woerden</strong> — Groeiende gemeente met uitstekende bereikbaarheid en nieuwbouwpotentie</span>
            </li>
            <li className="flex items-start">
              <span className="text-secondary font-bold mr-4 mt-1">✓</span>
              <span><strong>IJsselstein</strong> — Historisch centrum met moderne nieuwbouwprojecten en spoortreinen naar Utrecht</span>
            </li>
            <li className="flex items-start">
<span className="text-secondary font-bold mr-4 mt-1">✓</span>
              <span><strong>Lopik</strong> — Landelijke gemeente met karakteristieke woningen en rustige woonsfeer</span>
            </li>
            <li className="flex items-start">
              <span className="text-secondary font-bold mr-4 mt-1">✓</span>
              <span><strong>Oudewater</strong> — Historische stad met charmante panden en groeiende woningmarkt</span>
            </li>
            <li className="flex items-start">
              <span className="text-secondary font-bold mr-4 mt-1">✓</span>
              <span><strong>Utrecht (regio)</strong> — Actief in de randgemeenten en omliggende wijken van de Domstad</span>
            </li>
          </ul>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="bg-primary rounded-lg p-8 md:p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-heading text-white mb-4">Klaar om te starten?</h2>
          <p className="text-white/80 font-body mb-8 max-w-2xl mx-auto">
            Neem vandaag nog contact op voor een vrijblijvend kennismakingsgesprek. Wij helpen u graag verder in uw zoektocht naar de perfecte woning.
          </p>
          <a
            href="/contact"
            className="inline-block bg-secondary text-white font-heading px-8 py-4 rounded-lg hover:bg-secondary/90 transition-colors duration-300"
          >
            Neem Contact Op
          </a>
        </div>
      </section>
    </div>
  );
}