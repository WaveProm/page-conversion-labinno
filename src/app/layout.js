import "./globals.css";
import { ConsentProvider } from "@/lib/CMP/ui.consent.context";
import { OverlaysProvider } from "@/lib/CMP/ui.cmp.overlaysCtx";
import CmpPortals from "@/lib/CMP/ui.cmp.portals";
import Script from "next/script";

export const metadata = {
  title: "LABINNO Villas – Construction et rénovation haut de gamme",
  description:
    "Construction de villas sur-mesure en Suisse Romande. LABINNO vous accompagne de la conception à la réalisation, avec une direction de travaux rigoureuse et des résultats sans compromis.",
};

const RootLayout = ({ children }) => {
  return (
    <html lang="fr">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Script
          id="consent-default"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('consent', 'default', {
        'ad_storage': 'denied',
        'ad_user_data': 'denied',
        'ad_personalization': 'denied',
        'analytics_storage': 'denied'
      });
    `,
          }}
        />
        {/**
         *  <Script
          id="gtm"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src="https://umai.labinno-construction.ch/eldvxhfmx.js?"+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','9g=aWQ9R1RNLTVOUU5aTEJW&page=1');
            `,
          }}
        />
         * 
         */}
      </head>
      <body className="overflow-x-hidden">
        <ConsentProvider>
          <OverlaysProvider>
            <CmpPortals />
            {children}
          </OverlaysProvider>
        </ConsentProvider>
        {/**
         noscript>
          <iframe
            src="https://umai.labinno-construction.ch/ns.html?id=GTM-5NQNZLBV"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
         */}

        {children}
      </body>
    </html>
  );
};

export default RootLayout;
