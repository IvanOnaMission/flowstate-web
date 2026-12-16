import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ivanLinkedIn, site } from "@/lib/site";
import SiteFooter from "@/components/SiteFooter";
import StickyCall from "@/components/StickyCall";
import WorkshopBar from "@/components/WorkshopBar";
import "./globals.css";
import StructuredData from "@/components/StructuredData";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

/**
 * next/font downloads and self-hosts at build time, so there is no request to
 * Google at runtime and no flash of fallback text. Works with `output: export`.
 */
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  verification: { other: { "msvalidate.01": "A54314F7256E7BFBC7446A0D056C0FE8" } },
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description:
    "Flow State builds AI automation for New Zealand trade businesses. It finds the repetitive steps AI could take on, builds around your processes and information, and keeps your judgement where it matters.",
  openGraph: {
    type: "website",
    locale: "en_NZ",
    url: site.url,
    siteName: site.name,
    images: ["/assets/hero/workshop-hook.jpg"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NZ" className={jakarta.variable}>
      <head>
        {/*
          Runs before first paint and arms the scroll-reveal CSS. Without it
          the reveal styles never apply, so the page renders fully visible.
          That is the intended failure mode — never a blank hero.
        */}
        <script
          dangerouslySetInnerHTML={{
            // Also sets the visit tier (D64, frequency of use): first visit
            // gets the full entrance, visits 2-4 fades only, 5+ no entrances.
            // Counted once per browser session. Storage blocked -> "calm".
            // The hero entrance plays once per page load: data-hero-done lands
            // when it ends, on the first tap, key, click or history step, or after
            // 1.2 s, whichever is
            // first, so navigating back never replays it.
            __html:
              "(function(d){d.classList.add('js');var t='calm';try{var s=sessionStorage,l=localStorage,n=+(l.getItem('fs-visits')||0);if(!s.getItem('fs-counted')){n++;l.setItem('fs-visits',n);s.setItem('fs-counted','1')}t=n<=1?'first':n<=4?'calm':'still'}catch(e){}d.setAttribute('data-tier',t);function h(){d.setAttribute('data-hero-done','')}addEventListener('animationend',function(e){var c=e.target.classList;if(c&&c.contains('hero-in--cta'))h()});['pointerdown','keydown','click','popstate'].forEach(function(n){addEventListener(n,h,{once:true,capture:true})});setTimeout(h,1200)})(document.documentElement)",
          }}
        />
        {/* Visitor analytics. Skips team browsers and every non-production host; see the file. */}
        <script src="/assets/site-analytics.js?v=1" defer />
      </head>
      <body>
        <StructuredData data={{
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          "@id": `${site.url}/#organization`,
          name: site.name,
          legalName: "Barnett Digital Limited",
          alternateName: site.alternateName,
          url: site.url,
          telephone: "+64 27 200 6121",
          email: site.email,
          description: "Flow State is an Auckland AI consultancy for New Zealand trades businesses.",
          disambiguatingDescription: "Flow State (flowstate.net.nz) is an Auckland AI consultancy for New Zealand trades businesses and is not related to flowstate.nz or other Flow-named products.",
          identifier: { "@type": "PropertyValue", name: "NZBN", value: "9429053542113" },
          logo: { "@type": "ImageObject", url: `${site.url}/assets/live/flowstate-logo-light.svg` },
          image: `${site.url}/assets/hero/workshop-hook.jpg`,
          address: {
            "@type": "PostalAddress",
            streetAddress: "8A Rowe Street",
            addressLocality: "Onehunga",
            addressRegion: "Auckland",
            postalCode: "1061",
            addressCountry: "NZ",
          },
          openingHours: "Mo-Su 00:00-23:59",
          areaServed: [
            { "@type": "Country", name: "New Zealand" },
            { "@type": "City", name: "Auckland" },
          ],
          founder: [
            {
              "@type": "Person",
              "@id": `${site.url}/about/#ivan`,
              name: "Ivan Barnett",
              jobTitle: "Co-founder",
              description: "Co-founder of Flow State. Spent four years in the trades, most recently as an electrical apprentice.",
              sameAs: [ivanLinkedIn],
            },
            {
              "@type": "Person",
              "@id": `${site.url}/jordan-statham/#person`,
              name: "Jordan Statham",
              jobTitle: "Co-founder",
              description: "Co-founder of Flow State. Registered electrician and electrical inspector who runs his own Auckland electrical business.",
              url: `${site.url}/jordan-statham/`,
            },
          ],
          knowsAbout: ["Fergus", "Simpro", "AroFlo", "ServiceM8", "Tradify", "Xero", "Claude", "ChatGPT", "AI automation for trades"],
          makesOffer: {
            "@type": "Offer",
            name: "Business Essentials",
            url: `${site.url}/services/#business-essentials`,
            description: "Business Essentials, the starting build, is priced by the size of the business and the scope. A monthly retainer after that is optional.",
          },
          ...(site.sameAs.length > 0 && { sameAs: site.sameAs }),
        }} />
        <BreadcrumbJsonLd />
        {/* Keyboard users land here first. Hidden until focused. */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-atlantic focus:px-5 focus:py-3 focus:text-white"
        >
          Skip to content
        </a>
        <WorkshopBar />
        {children}
        <SiteFooter />
        <StickyCall />
      </body>
    </html>
  );
}
