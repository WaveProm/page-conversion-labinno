import "./globals.css";

export const metadata = {
  title: "LABINNO Villas – Construction et rénovation haut de gamme",
  description:
    "Construction de villas sur-mesure en Suisse Romande. LABINNO vous accompagne de la conception à la réalisation, avec une direction de travaux rigoureuse et des résultats sans compromis.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>{children}</body>
    </html>
  );
}
