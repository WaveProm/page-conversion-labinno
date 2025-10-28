"use client";

import BgSection from "@/components/BgSection";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import Brand from "@/components/Brand";
import StickyShowcase from "@/components/StickyShowcase";
import GoogleSticker from "@/components/googleSticker";
import GuaranteesTable from "@/components/GuaranteesTable";

const Page = () => {
  const items = [
    {
      id: "reno",
      title: "Rénovation Totale",
      description: `
      Pensée de bout en bout, 
      direction de travaux qui assure délais et budget maîtrisés, sans stress ni imprévus. 
      Transparence et accompagnement de A à Z font partie de notre engagement.
    `,
      href: "/renovation",
      imageSrc: "/visuel-renovation.png",
      visualSrc: "/visuel-renovation.png",
      imageAlt: "Rénovation",
      reviewIdx: 0,
    },
    {
      id: "sdb",
      title: "Rénovation Salle de Bains",
      description: `
      Offrez-vous une salle de bains où confort et esthétique ne font qu’un. 
      Nous simplifions votre projet en prenant tout en main, pour que vous n’ayez à vous concentrer que sur le plaisir d’un nouvel espace.
    `,
      href: "/salle-de-bains",
      imageSrc: "/sdb.png",
      visualSrc: "/sdb.png",
      imageAlt: "Salle de bains",
      reviewIdx: 5,
    },
    {
      id: "Ouvrage",
      title: "Assistance Maîtrise d'Ouvrage",
      description: `
      Offrez-vous une salle de bains où confort et esthétique ne font qu’un. 
      Nous simplifions votre projet en prenant tout en main, pour que vous n’ayez à vous concentrer que sur le plaisir d’un nouvel espace.
    `,
      href: "/renovation",
      imageSrc: "/ouvrage.png",
      visualSrc: "/ouvrage.png",
      imageAlt: "Assistance maîtrise ouvrage",
      reviewIdx: 2,
    },
    {
      id: "guaranteed",
      title: "Notre Garantie",
      description: "",
      rightComponent: <GuaranteesTable />,
    },
  ];

  return (
    <main>
      <ScrollProgress />
      <Brand />
      <BgSection
        poster="poster.webp"
        bg="hero.webm"
        overlayclassName="opacity-30 lg:opacity-60"
        type="video"
        preload="auto"
      >
        <GoogleSticker />
        <h1>
          Entreprise générale de rénovation et de direction de travaux |
          Spécialistes du Canton de Vaud
        </h1>
        <div className="flex flex-col gap-2 md:flex-row">
          <CTA type="Appel" href="tel:0796589638">
            Appeler le 079 658 96 38
          </CTA>
        </div>
        <small className="-translate-y-2.5">*Rapide et sans engagement</small>
        <h2>
          + 10 ans d’expérience | Ingénieurs, architectes et direction de
          travaux
        </h2>
      </BgSection>

      <StickyShowcase items={items} />

      <Footer />
    </main>
  );
};

export default Page;
