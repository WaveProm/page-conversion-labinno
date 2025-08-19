"use client";

import BgSection from "@/components/BgSection";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import Brand from "@/components/Brand";
import IOClient from "@/components/IO.client";
import Link from "next/link";

const Page = () => {
  return (
    <main>
      <IOClient />
      <ScrollProgress />
      <Brand />
      <BgSection
        poster="poster.webp"
        bg="hero.webm"
        overlayclassName="opacity-30 lg:opacity-60"
        type="video"
        preload="auto"
      >
        <img
          src="/vaud.svg"
          alt="écusson du canton de vaud"
          className="ml-2 inline w-12 h-auto"
        ></img>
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
      <section className="w-screen h-screen">
        <div className="flex flex-col md:flex-row h-full gap-2 p-8">
          <Link
            href="/salle-de-bains"
            className="relative flex-1 md:h-[75%] md:w-1/2 group"
          >
            <img
              src="sdb.png"
              className="w-full h-full object-cover"
              alt="Salle de bains"
            />
            <div className="absolute inset-0 bg-black/75 group-hover:bg-black/50 transition-all duration-500 ease-in-out"></div>
            <h2 className="absolute inset-0 flex items-center justify-center">
              Salle de bains
            </h2>
          </Link>

          <Link
            href="/renovation"
            className="relative flex-1 md:h-[75%] md:w-1/2 group"
          >
            <img
              src="visuel-renovation.png"
              className="w-full h-full object-cover"
              alt="Rénovation"
            />

            <div className="absolute inset-0 bg-black/75 group-hover:bg-black/50 transition-all duration-500 ease-in-out"></div>

            <h2 className="absolute inset-0 flex items-center justify-center">
              Rénovation Totale
            </h2>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Page;
