import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { site } from "@/lib/site";
import SiteFooter from "@/components/SiteFooter";
import StickyCall from "@/components/StickyCall";
import WorkshopBar from "@/components/WorkshopBar";
import "./globals.css";
import StructuredData from "@/components/StructuredData";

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
      </head>
      <body>
        <StructuredData data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": `${site.url}/#organization`,
              name: site.name,
              alternateName: site.alternateName,
              url: site.url,
              email: site.email,
              telephone: site.phone,
              description: site.entity,
              address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "NZ" },
              areaServed: { "@type": "Country", name: "New Zealand" },
              knowsAbout: ["AI automation for trade businesses", "Simpro", "Fergus", "Xero"],
              ...(site.sameAs.length > 0 && { sameAs: site.sameAs }),
            },
            {
              "@type": ["LocalBusiness", "ProfessionalService"],
              "@id": `${site.url}/#localbusiness`,
              name: site.name,
              url: site.url,
              email: site.email,
              telephone: site.phone,
              description: site.entity,
              parentOrganization: { "@id": `${site.url}/#organization` },
              address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "NZ" },
              areaServed: [
                { "@type": "City", name: site.city },
                { "@type": "Country", name: "New Zealand" },
              ],
            },
          ],
        }} />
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
