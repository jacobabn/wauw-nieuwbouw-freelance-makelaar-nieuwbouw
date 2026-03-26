import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | WAUW Nieuwbouw | Freelance Makelaar Nieuwbouw",
  description: "Neem contact op met WAUW Nieuwbouw. Jouw onafhankelijke nieuwbouw makelaar in Montfoort en regio Utrecht. Bel of mail direct voor vrijblijvend advies.",
  keywords: "contact nieuwbouw makelaar Montfoort, WAUW Nieuwbouw contact, nieuwbouw advies Utrecht",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <ol itemScope itemType="https://schema.org/BreadcrumbList" className="flex items-center space-x-2 text-sm text-primary/60">
          <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <Link href="/" itemProp="item" className="hover:text-primary transition-colors">
              <span itemProp="name">Home</span>
            </Link>
            <meta itemProp="position" content="1" />
          </li>
          <li className="text-primary/40">/</li>
          <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <span itemProp="name" className="text-primary font-heading font-semibold">Contact</span>
            <meta itemProp="position" content="2" />
          </li>
        </ol>
      </nav>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="text-center mb-12 sm:mb-16">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-primary mb-4">
            Neem contact op
          </h1>
          <p className="text-lg text-text/80 font-body max-w-2xl mx-auto">
            Heb je vragen over nieuwbouwprojecten in de regio Utrecht? Ik help je graag. Neem vrijblijvend contact op of vul het contactformulier in.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
          <div className="bg-white rounded-lg shadow-sm p-8 sm:p-10">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-primary mb-8">
              Stuur me een bericht
            </h2>
            <form className="space-y-6" method="POST" action="#">
              <div>
                <label htmlFor="name" className="block text-sm font-heading font-semibold text-text mb-2">
                  Naam <span className="text-accent">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 border border-primary/20 rounded-lg font-body text-text placeholder-text/50 focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary transition-all"
                  placeholder="Jouw naam"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-heading font-semibold text-text mb-2">
                  E-mailadres <span className="text-accent">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 border border-primary/20 rounded-lg font-body text-text placeholder-text/50 focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary transition-all"
                  placeholder="jouw@email.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-heading font-semibold text-text mb-2">
                  Telefoonnummer
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  className="w-full px-4 py-3 border border-primary/20 rounded-lg font-body text-text placeholder-text/50 focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary transition-all"
                  placeholder="06 12 34 56 78"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-heading font-semibold text-text mb-2">
                  Waar gaat je vraag over? <span className="text-accent">*</span>
                </label>
                <select
                  id="subject"
                  name="subject"
                  required
                  className="w-full px-4 py-3 border border-primary/20 rounded-lg font-body text-text focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary transition-all bg-white"
                >
                  <option value="">Selecteer een onderwerp</option>
                  <option value="nieuwbouwproject">Informatie over een nieuwbouwproject</option>
                  <option value="begeleiding">Begeleiding bij aankoop</option>
                  <option value="financiering">Financieringsadvies</option>
                  <option value="andere">Overig</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-heading font-semibold text-text mb-2">
                  Bericht <span className="text-accent">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-primary/20 rounded-lg font-body text-text placeholder-text/50 focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary transition-all resize-none"
                  placeholder="Vertel meer over je vraag of situatie..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-secondary text-on-secondary font-heading font-semibold py-3 rounded-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-lg active:scale-95"
              >
                Bericht verzenden
              </button>
            </form>
          </div>

          <div className="space-y-6">
            <div itemScope itemType="https://schema.org/ContactPage" className="bg-white rounded-lg shadow-sm p-8 sm:p-10">
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-primary mb-8">
                Rechtstreeks contact
              </h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-heading font-semibold text-primary/60 uppercase tracking-wider mb-2">
                    Telefoonnummer
                  </h3>
                  <a
                    href="tel:0615072125"
                    className="text-xl font-body font-semibold text-secondary hover:text-accent transition-colors"
                  >
                    06 - 1507 2125
                  </a>
                  <p className="text-sm text-text/70 font-body mt-2">
                    Bel direct voor een vrijblijvend gesprek
                  </p>
                </div>

                <div className="border-t border-primary/10 pt-6">
                  <h3 className="text-sm font-heading font-semibold text-primary/60 uppercase tracking-wider mb-2">
                    E-mailadres
                  </h3>
                  <a
                    href="mailto:karin@wauwnieuwbouw.nl"
                    className="text-lg font-body font-semibold text-secondary hover:text-accent transition-colors"
                  >
                    karin@wauwnieuwbouw.nl
                  </a>
                  <p className="text-sm text-text/70 font-body mt-2">
                    Ik antwoord binnen 24 uur op je e-mail
                  </p>
                </div>

                <div className="border-t border-primary/10 pt-6">
                  <h3 className="text-sm font-heading font-semibold text-primary/60 uppercase tracking-wider mb-2">
                    Adres
                  </h3>
                  <p className="text-base font-body text-text">
                    Johan de Ridderlaan 1k<br />
                    3671 PL Montfoort<br />
                    Nederland
                  </p>
                </div>

                <div className="border-t border-primary/10 pt-6">
                  <h3 className="text-sm font-heading font-semibold text-primary/60 uppercase tracking-wider mb-2">
                    Openingsuren
                  </h3>
                  <p className="text-base font-body text-text">
                    Maandag – Vrijdag:<br />
                    09:00 – 17:00 uur
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg p-8 sm:p-10 border border-primary/20">
              <h3 className="text-lg font-heading font-bold text-primary mb-4">
                Even niet bereikbaar?
              </h3>
              <p className="text-base font-body text-text/80 mb-4">
                Stuur me een e-mail of gebruik het contactformulier. Ik bel je graag terug op een moment dat beter uitkomt.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-8 sm:p-10 lg:p-12 mb-12">
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-primary mb-8">
            Kaart van Montfoort en regio
          </h2>
          <div className="w-full h-96 rounded-lg overflow-hidden shadow-sm border border-primary/10">
            <iframe
              src="https://maps.google.com/maps?q=Johan%20de%20Ridderlaan%201k%2C%20Montfoort&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="WAUW Nieuwbouw locatie kaart Montfoort"
            />
          </div>
        </div>

        <div className="bg-primary rounded-lg p-8 sm:p-10 lg:p-12">
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-on-primary mb-8">
            Veelgestelde vragen
          </h2>

          <div itemScope itemType="https://schema.org/FAQPage" className="space-y-6">
            <details className="group bg-white/10 rounded-lg p-6 cursor-pointer transition-all duration-300 hover:bg-white/15">
              <summary className="flex items-start justify-between font-heading font-bold text-on-primary text-lg list-none">
                <span>Hoe snel krijg ik reactie op mijn vraag?</span>
                <span className="transition-transform duration-300 group-open:rotate-180">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </span>
              </summary>
              <div itemProp="mainEntity" itemScope itemType="https://schema.org/Question" className="hidden">
                <meta itemProp="name" content="Hoe snel krijg ik reactie op mijn vraag?" />
              </div>
              <div itemProp="acceptedAnswer" itemScope itemType="https://schema.org/Answer" className="pt-4 text-on-primary/90 font-body">
                <p itemProp="text">
                  Ik antwoord op alle vragen binnen 24 uur. Voor spoedeisende zaken kun je me bellen op 06 - 1507 2125.
                </p>
              </div>
            </details>

            <details className="group bg-white/10 rounded-lg p-6 cursor-pointer transition-all duration-300 hover:bg-white/15">
              <summary className="flex items-start justify-between font-heading font-bold text-on-primary text-lg list-none">
                <span>Wat kost het advies van een makelaar?</span>
                <span className="transition-transform duration-300 group-open:rotate-180">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </span>
              </summary>
              <div itemProp="mainEntity" itemScope itemType="https://schema.org/Question" className="hidden">
                <meta itemProp="name" content="Wat kost het advies van een makelaar?" />
              </div>
              <div itemProp="acceptedAnswer" itemScope itemType="https://schema.org/Answer" className="pt-4 text-on-primary/90 font-body">
                <p itemProp="text">
                  Mijn eerste adviesgesprek is volledig vrijblijvend en kosteloos. We bespreken wat jouw wensen zijn en hoe ik je kan helpen.
                </p>
              </div>
            </details>

            <details className="group bg-white/10 rounded-lg p-6 cursor-pointer transition-all duration-300 hover:bg-white/15">
              <summary className="flex items-start justify-between font-heading font-bold text-on-primary text-lg list-none">
                <span>Werkje ook buiten Montfoort?</span>
                <span className="transition-transform duration-300 group-open:rotate-180">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </span>
              </summary>
              <div itemProp="mainEntity" itemScope itemType="https://schema.org/Question" className="hidden">
<meta itemProp="name" content="Werk je ook buiten Montfoort?" />
              </div>
              <div itemProp="acceptedAnswer" itemScope itemType="https://schema.org/Answer" className="pt-4 text-on-primary/90 font-body">
                <p itemProp="text">
                  Ja, ik werk ook in de omliggende regio's zoals Oudewater, IJsselstein, Woerden en Utrecht. Neem gerust contact op om te bespreken of ik ook in jouw regio actief ben.
                </p>
              </div>
            </details>

          </div>
        </div>
      </section>
    </div>
  );
}