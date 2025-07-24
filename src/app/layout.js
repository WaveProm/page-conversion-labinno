import "./globals.css";
import Script from "next/script";
import Ruban from "@/components/Ruban";

export const metadata = {
  openGraph: {
    title: "LABINNO Rénovation Villa | Vaud",
    description:
      "Rénovation de villas Vaud. Transformation complète | Normes énergétiques | Intérieurs/Extérieurs | Espace bien-être privé",
    url: "https://www.labinno-construction.ch",
    siteName: "LABINNO Rénovation",
    locale: "fr_CH",
    type: "website",
  },

  title: "LABINNO Rénovation Villa | Vaud",
  description:
    "LABINNO Villas propose des services de construction et rénovation haut de gamme pour villas dans le canton de Vaud. Avec plus de 10 ans d’expérience, l’entreprise offre une expertise complète en architecture, ingénierie et direction de travaux, garantissant un budget maîtrisé et un accompagnement personnalisé. LABINNO met l’accent sur la tranquillité d’esprit du client, avec un seul expert dédié pour gérer l’intégralité du projet, de la conception à la remise des clés.",

  keywords: [
    "renovation villa vaud",
    "entreprise renovation villa",
    "renovation complete villa",
    "faire renover villa",
    "renovateur villa",
    "constructeur villa",
    "constructeur villa clé en main",
    "constructeur villa sur mesure",
    "constructeur villa haut de gamme",
    "entreprise construction villa",
    "entreprise construction villa clé en main",
    "entreprise construction villa sur mesure",
    "entreprise construction villa haut de gamme",
    "entreprise générale construction villa",
    "faire construire villa",
    "constructeur villa vaud",
    "entreprise construction villa vaud",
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
        <Script
          id="gtm"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src="https://umai.labinno-construction.ch/eldvxhfmx.js?"+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','9g=aWQ9R1RNLTVOUU5aTEJW&page=1');
            `,
          }}
        />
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
