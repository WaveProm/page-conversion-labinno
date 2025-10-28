import "./globals.css";
import Script from "next/script";
import Ruban from "@/components/Ruban";

export const metadata = {
  title: "LABINNO Rénovation maison | Vaud",
  description:
    "Rénovez votre maison | Vaud | Transformation complète | Normes énergétiques | Intérieurs/Extérieurs | Espaces bien-être privés",

  openGraph: {
    title: "LABINNO Rénovation Maison | Vaud",
    description:
      "LABINNO maisons propose : Construction et rénovation haut de gamme de maisons dans le canton de Vaud. Avec + de 10 ans d’expérience, l’entreprise offre une expertise complète en architecture, ingénierie et direction de travaux",
    url: "https://www.labinno-construction.ch",
    siteName: "LABINNO Rénovation",
    locale: "fr_CH",
    siteName: "LABINNO Rénovation Vaud",
    type: "website",
  },
  keywords: [
    "renovation maison vaud",
    "entreprise renovation maison",
    "renovation complete maison",
    "faire renover maison",
    "renovateur maison",
    "constructeur maison",
    "constructeur maison clé en main",
    "constructeur maison sur mesure",
    "constructeur maison haut de gamme",
    "entreprise construction maison",
    "entreprise construction maison clé en main",
    "entreprise construction maison sur mesure",
    "entreprise construction maison haut de gamme",
    "entreprise générale construction maison",
    "faire construire maison",
    "constructeur maison vaud",
    "entreprise construction maison vaud",
  ],
  category: "renovation construction",
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
    },
  },
};

const RootLayout = ({ children }) => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    serviceArea: {
      "@type": "AdministrativeArea",
      name: "Vaud",
    },
    name: "LABINNO Sàrl",
    telephone: "+41 79 658 96 38",
    url: "https://www.labinno-construction.ch",
  };

  return (
    <html lang="fr">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/** 
         *         <Script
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
        */}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />

        {/**
         *         <script
          id="gtm"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src="https://umai.labinno-construction.ch/eldvxhfmx.js?"+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','9g=aWQ9R1RNLTVOUU5aTEJW&page=1');
            `,
          }}
        />
         */}
      </head>
      <body className="overflow-x-hidden">
        <Ruban />
        {children}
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
      </body>
    </html>
  );
};

export default RootLayout;
