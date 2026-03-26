import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "WAUW Nieuwbouw | Freelance Makelaar Nieuwbouw Montfoort",
  description: "WAUW Nieuwbouw: jouw onafhankelijke nieuwbouw makelaar in Montfoort en regio Utrecht. Deskundig advies voor nieuwbouwwoningen en projecten.",
  keywords: "nieuwbouw makelaar Montfoort, freelance makelaar nieuwbouw Utrecht, nieuwbouwwoning kopen Montfoort, onafhankelijk makelaar nieuwbouw, nieuwbouwproject begeleiding, makelaar nieuwbouw regio Utrecht",
  authors: [{ name: "WAUW Nieuwbouw" }],
  creator: "WAUW Nieuwbouw",
  openGraph: {
    type: "website",
    locale: "nl_NL",
    url: "https://wauw-nieuwbouw-freelance-makelaar-nieuwbouw.abn.company",
    siteName: "WAUW Nieuwbouw | Freelance Makelaar Nieuwbouw",
    title: "WAUW Nieuwbouw | Freelance Makelaar Nieuwbouw Montfoort",
    description: "WAUW Nieuwbouw: jouw onafhankelijke nieuwbouw makelaar in Montfoort en regio Utrecht.",
    images: [
      {
        url: "/images/og-image-4.jpg",
        width: 1200,
        height: 630,
        alt: "WAUW Nieuwbouw | Freelance Makelaar Nieuwbouw",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WAUW Nieuwbouw | Freelance Makelaar Nieuwbouw Montfoort",
    description: "WAUW Nieuwbouw: jouw onafhankelijke nieuwbouw makelaar in Montfoort en regio Utrecht.",
    images: ["/images/og-image-4.jpg"],
  },
  alternates: { canonical: "https://wauw-nieuwbouw-freelance-makelaar-nieuwbouw.abn.company" },
};

function Navigation() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-primary/10 to-accent/10">
              <img
                src="/images/og-image-4.jpg"
                alt="WAUW Nieuwbouw | Freelance Makelaar Nieuwbouw"
                className="h-10 w-auto"
                width={40}
                height={40}
              />
            </div>
            <span className="hidden sm:inline font-heading text-sm font-bold text-primary">WAUW Nieuwbouw</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-text hover:text-primary transition-colors text-sm font-body">Home</Link>
            <Link href="/over-ons" className="text-text hover:text-primary transition-colors text-sm font-body">Over Ons</Link>
            <Link href="/diensten" className="text-text hover:text-primary transition-colors text-sm font-body">Diensten</Link>
            <Link href="/werkgebied" className="text-text hover:text-primary transition-colors text-sm font-body">Werkgebied</Link>
            <Link href="/contact" className="text-text hover:text-primary transition-colors text-sm font-body">Contact</Link>
            <Link href="/contact" className="px-6 py-2 bg-secondary text-on-secondary rounded-lg hover:bg-secondary/90 transition-all duration-300 text-sm font-heading font-bold">
              Neem Contact Op
            </Link>
          </div>

          <details className="md:hidden group">
            <summary className="cursor-pointer text-primary hover:text-primary/80 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </summary>
            <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-lg border border-primary/10">
              <div className="flex flex-col p-4 gap-4">
                <Link href="/" className="text-text hover:text-primary transition-colors text-sm font-body">Home</Link>
                <Link href="/over-ons" className="text-text hover:text-primary transition-colors text-sm font-body">Over Ons</Link>
                <Link href="/diensten" className="text-text hover:text-primary transition-colors text-sm font-body">Diensten</Link>
                <Link href="/werkgebied" className="text-text hover:text-primary transition-colors text-sm font-body">Werkgebied</Link>
                <Link href="/contact" className="text-text hover:text-primary transition-colors text-sm font-body">Contact</Link>
                <Link href="/contact" className="px-4 py-2 bg-secondary text-on-secondary rounded-lg hover:bg-secondary/90 transition-all duration-300 text-sm font-heading font-bold text-center">
                  Neem Contact Op
                </Link>
              </div>
            </div>
          </details>
        </div>
      </nav>
    </header>
  );
}

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-on-primary pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="relative overflow-hidden rounded-lg bg-white/10">
                <img
                  src="/images/og-image-4.jpg"
                  alt="WAUW Nieuwbouw | Freelance Makelaar Nieuwbouw"
                  className="h-8 w-auto"
                  width={32}
                  height={32}
                />
              </div>
              <span className="font-heading font-bold text-sm">WAUW Nieuwbouw</span>
            </div>
            <p className="text-on-primary/80 text-sm font-body mb-4">Jouw onafhankelijke nieuwbouw makelaar in Montfoort en regio Utrecht.</p>
            <p className="text-on-primary/60 text-xs font-body">Johan de Ridderlaan 1k, Montfoort</p>
          </div>

          <div>
            <h3 className="font-heading font-bold text-sm mb-4">Diensten</h3>
            <ul className="space-y-2">
              <li><Link href="/diensten" className="text-on-primary/80 hover:text-on-primary transition-colors text-sm font-body">Makelaarsdiensten</Link></li>
              <li><Link href="/diensten" className="text-on-primary/80 hover:text-on-primary transition-colors text-sm font-body">Nieuwbouwbegeleiding</Link></li>
              <li><Link href="/diensten" className="text-on-primary/80 hover:text-on-primary transition-colors text-sm font-body">Projectadvies</Link></li>
              <li><Link href="/diensten" className="text-on-primary/80 hover:text-on-primary transition-colors text-sm font-body">Financieringsadvies</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-bold text-sm mb-4">Werkgebied</h3>
            <ul className="space-y-2">
              <li><Link href="/werkgebied" className="text-on-primary/80 hover:text-on-primary transition-colors text-sm font-body">Montfoort</Link></li>
              <li><Link href="/werkgebied" className="text-on-primary/80 hover:text-on-primary transition-colors text-sm font-body">Woerden</Link></li>
              <li><Link href="/werkgebied" className="text-on-primary/80 hover:text-on-primary transition-colors text-sm font-body">IJsselstein</Link></li>
              <li><Link href="/werkgebied" className="text-on-primary/80 hover:text-on-primary transition-colors text-sm font-body">Lopik</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-bold text-sm mb-4">Contact</h3>
            <ul className="space-y-2">
              <li>
                <a href="tel:0615072125" className="text-on-primary/80 hover:text-on-primary transition-colors text-sm font-body">
                  0615072125
                </a>
              </li>
              <li>
                <a href="mailto:karin@wauwnieuwbouw.nl" className="text-on-primary/80 hover:text-on-primary transition-colors text-sm font-body">
                  karin@wauwnieuwbouw.nl
                </a>
              </li>
              <li><Link href="/contact" className="text-on-primary/80 hover:text-on-primary transition-colors text-sm font-body">Contact formulier</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-on-primary/20 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-on-primary/60 text-xs font-body">© {currentYear} WAUW Nieuwbouw | Freelance Makelaar Nieuwbouw</p>
          <div className="flex gap-4">
            <a
              href="https://www.facebook.com/wauwnieuwbouw.nl/?ref=page_internal"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-on-primary/60 hover:text-on-primary transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/wauw_nieuwbouw/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-on-primary/60 hover:text-on-primary transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0m0 2.16c5.42 0 9.84 4.42 9.84 9.84S17.42 21.84 12 21.84 2.16 17.42 2.16 12 6.58 2.16 12 2.16m0 1.512c-4.575 0-8.328 3.753-8.328 8.328s3.753 8.328 8.328 8.328 8.328-3.753 8.328-8.328-3.753-8.328-8.328-8.328m0 1.368c3.861 0 6.96 3.099 6.96 6.96s-3.099 6.96-6.96 6.96-6.96-3.099-6.96-6.96 3.099-6.96 6.96-6.96m4.32-0.576c-0.576 0-1.008-0.432-1.008-1.008s0.432-1.008 1.008-1.008 1.008 0.432 1.008 1.008-0.432 1.008-1.008 1.008" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="nl">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "LocalBusiness",
                  "name": "WAUW Nieuwbouw | Freelance Makelaar Nieuwbouw",
                  "description": "WAUW Nieuwbouw: jouw onafhankelijke nieuwbouw makelaar in Montfoort en regio Utrecht. Deskundig advies voor nieuwbouwwoningen en projecten.",
                  "url": "https://wauw-nieuwbouw-freelance-makelaar-nieuwbouw.abn.company",
                  "telephone": "0615072125",
                  "email": "karin@wauwnieuwbouw.nl",
                  "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "Johan de Ridderlaan 1k",
                    "addressLocality": "Montfoort",
                    "postalCode": "3417",
                    "addressCountry": "NL"
                  },
                  "areaServed": [
                    "Montfoort",
                    "Woerden",
                    "IJsselstein",
                    "Lopik",
                    "Utrecht"
                  ],
                  "priceRange": "€€€",
                  "sameAs": [
                    "https://www.facebook.com/wauwnieuwbouw.nl/?ref=page_internal",
                    "https://www.instagram.com/wauw_nieuwbouw/"
                  ]
                },
                {
                  "@type": "WebSite",
                  "name": "WAUW Nieuwbouw | Freelance Makelaar Nieuwbouw",
                  "url": "https://wauw-nieuwbouw-freelance-makelaar-nieuwbouw.abn.company",
                  "potentialAction": {
                    "@type": "SearchAction",
                    "target": "https://wauw-nieuwbouw-freelance-makelaar-nieuwbouw.abn.company/?s={search_term_string}",
                    "query-input": "required name=search_term_string"
                  }
                },
                {
                  "@type": "BreadcrumbList",
                  "itemListElement": [
                    {
                      "@type": "ListItem",
                      "position": 1,
                      "name": "Home",
                      "item": "https://wauw-nieuwbouw-freelance-makelaar-nieuwbouw.abn.company/"
                    },
                    {
                      "@type": "ListItem",
                      "position": 2,
                      "name": "Over Ons",
                      "item": "https://wauw-nieuwbouw-freelance-makelaar-nieuwbouw.abn.company/over-ons"
                    },
                    {
                      "@type": "ListItem",
                      "position": 3,
                      "name": "Diensten",
                      "item": "https://wauw-nieuwbouw-freelance-makelaar-nieuwbouw.abn.company/diensten"
                    },
                    {
                      "@type": "ListItem",
                      "position": 4,
                      "name": "Werkgebied",
                      "item": "https://wauw-nieuwbouw-freelance-makelaar-nieuwbouw.abn.company/werkgebied"
                    },
                    {
                      "@type": "ListItem",
                      "position": 5,
                      "name": "Contact",
                      "item": "https://wauw-nieuwbouw-freelance-makelaar-nieuwbouw.abn.company/contact"
                    }
                  ]
                }
              ]
            })
          }}
        />
      </head>
      <body className="bg-background text-text font-body">
        <Navigation />
        <main className="pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}