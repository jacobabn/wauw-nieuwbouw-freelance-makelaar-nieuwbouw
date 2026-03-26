# WAUW Nieuwbouw | Freelance Makelaar Nieuwbouw — Project Identity

## Company
- **Name**: WAUW Nieuwbouw | Freelance Makelaar Nieuwbouw
- **City**: Montfoort
- **Original Website**: https://www.wauwnieuwbouw.nl/
- **Phone**: 0615072125
- **Email**: karin@wauwnieuwbouw.nl
- **Address**: Johan de Ridderlaan 1k, Montfoort
- **Tagline**: 

## Design System
- **Color Scheme**: Classic elegant (burgundy-ivory)
  - Primary: #6b1d2a — nav, headings, buttons, dark sections
  - Secondary: #92700c — accents, highlights, CTAs
  - Accent: #8b3a1e — links, icons, hover states
  - Background: #fefcf6
  - Text: #3d1c20 (body text on background)
  - On-Primary: #ffffff (text on primary bg)
  - On-Secondary: #ffffff (text on secondary bg)
- **Layout**: card-grid — Masonry-style cards, floating elements, interactive hover states
- **Typography**: Geometric editorial
  - Headings: Manrope (font-heading)
  - Body: Crimson Pro (font-body)

## Color Accessibility (WCAG 2.1 AA)
- Body text (text-text) on background: contrast ≥ 4.5:1 ✓
- Buttons: text-on-primary on bg-primary (white on dark) ✓
- Hero text: text-white on bg-primary/80 overlay ✓
- Links: text-primary underlined on bg-background ✓
- Footer: text-on-primary on bg-primary ✓

## Pages
| Route | Page |
|-------|------|
| / | Home |
| /over-ons | Over Ons |
| /diensten | Diensten |
| /werkgebied | Werkgebied |
| /contact | Contact |

## SEO
- **Title Format**: {Paginanaam} | WAUW Nieuwbouw — Freelance Makelaar Nieuwbouw Montfoort
- **Primary Keywords**: nieuwbouw makelaar Montfoort, freelance makelaar nieuwbouw Utrecht, nieuwbouwwoning kopen Montfoort, onafhankelijk makelaar nieuwbouw, nieuwbouwproject begeleiding, nieuwbouw aankopend makelaar
- **Local Keywords**: makelaar nieuwbouw regio Utrecht, nieuwbouw begeleiding Woerden, nieuwbouw makelaar IJsselstein, makelaar nieuwbouw Lopik, nieuwbouw kopen regio Het Groene Hart, nieuwbouwmakelaar Montfoort en omgeving
- **Schema.org**: LocalBusiness + WebSite + BreadcrumbList in layout.tsx

## Build Concept
A refined, burgundy-and-ivory editorial showcase that positions Karin as the go-to independent new-build specialist in the Utrecht region — using masonry card grids, subtle floating micro-animations, and rich local content to transform a near-invisible Wix site into an SEO powerhouse.

## Images
- 20 photos + 18 icons downloaded from original site
- All stored in /public/images/
- Use src="/images/filename" paths — never external URLs

## Development
npm install
npm run dev    # http://localhost:3000
npm run build  # Production build

## Deployment
- **GitHub**: https://github.com/jacobabn/wauw-nieuwbouw-freelance-makelaar-nieuwbouw
- **Live**: https://wauw-nieuwbouw-freelance-makelaar-nieuwbouw.abn.company
- **Built by**: A Brand New Company (ABN)
- **Built at**: 2026-03-26T01:49:14.431Z

## Rules
1. NEVER change the color scheme — use only the colors defined above
2. NEVER change the typography — use only font-heading and font-body
3. ALL text must meet WCAG 2.1 AA contrast (4.5:1 for normal, 3:1 for large)
4. ALL internal links must go to one of the 5 defined routes
5. ALL images use local /images/ paths — never external URLs
6. Layout.tsx provides header + footer — page files must NOT duplicate them
7. Every inner page starts with a breadcrumb navigation
