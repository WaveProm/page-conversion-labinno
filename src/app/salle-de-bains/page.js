"use client"; //temporaire

import BgSection from "@/components/BgSection";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import ReviewCarousel from "@/components/ReviewCarousel";
import ScrollProgress from "@/components/ScrollProgress";
import Brand from "@/components/Brand";
import IOClient from "@/components/IO.client";
import Checkmark from "@/components/checkmark";
import ContactForm from "@/components/form/form";
import Card from "@/components/Card";
import Garantie from "@/components/garantie";
import Steps from "@/components/steps";
import GoogleSticker from "@/components/googleSticker";
import Disclaimer from "@/components/disclaimer";

const Page = () => {
  const handleSubmit = () => {};
  const data = {
    source: "Page rénovation salle de bains",
    campaign: "Rénovation villa Vaud | Août 2025",
  };
  return (
    <main className="w-screen">
      <IOClient />
      <ScrollProgress />
      <Brand />
      <BgSection
        poster=""
        bg="sdb-dark.webm"
        overlayclassName="opacity-30 lg:opacity-60"
        type="video"
        preload="auto"
      >
        <p className="font-medium">
          <img
            src="/vaud.svg"
            alt="écusson du canton de vaud"
            className="mr-2 inline w-12 h-auto"
          ></img>
          Propriétaire de maison dans le canton de Vaud ?
        </p>
        <h1>
          <span className="text-4xl">
            Faites transformer votre salle de bains en un espace moderne et
            fonctionnel
          </span>
        </h1>

        <h2>
          Dans les délais et le budget convenu, sans stress ni mauvaises
          surprises.
        </h2>

        <p className="italic font-extralight">
          Ingénieurs | Architectes | Direction de travaux
        </p>

        <GoogleSticker />

        <h2>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="21"
            height="21"
            fill="oklch(72.3% 0.219 149.579)"
            className="bi bi-info-circle-fill inline mr-1.5 mb-1.5"
            viewBox="0 0 16 16"
          >
            <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m.93-9.412-1 4.705c-.07.34.029.533.304.533.194 0 .487-.07.686-.246l-.088.416c-.287.346-.92.598-1.465.598-.703 0-1.002-.422-.808-1.319l.738-3.468c.064-.293.006-.399-.287-.47l-.451-.081.082-.381 2.29-.287zM8 5.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2" />
          </svg>
          Recevez votre devis
        </h2>

        <ContactForm
          data={data}
          onSubmit={handleSubmit}
          redirectUrl={"/renovation/merci"}
        />
        <div className="flex flex-col gap-2 md:flex-row">
          <CTA type="Appel" href="tel:0796589638">
            Appeler le 079 658 96 38
          </CTA>
        </div>
        <Disclaimer
          className="text-green-500"
          disclaimer={"*Disponible 24/7"}
        />
      </BgSection>

      <section className="w-full h-auto flex flex-col justify-start lg:justify-center lg:h-1/2 lg:min-h-1/2 lg:mb-0 mb-12">
        <div
          className="
            relative
            flex flex-col
            gap-4
            z-10
            h-auto 
            p-8 pt-12 lg:px-24
          text-gray-500
            w-full lg:max-w-[50%]"
        >
          <h1>Nos rénovations les plus demandées</h1>
          <ul className="flex flex-col gap-4 font-medium text-lg">
            <li>
              <Checkmark /> Rénovation complète
            </li>
            <li>
              <Checkmark /> Douche à l’italienne
            </li>
            <li>
              <Checkmark /> Béton ciré
            </li>
            <li>
              <Checkmark /> Baignoire indépendante
            </li>
            <li>
              <Checkmark /> Aménagement sur mesure
            </li>
            <li>
              <Checkmark /> Transformation fonctionnelle
            </li>
            <li>
              <Checkmark /> Matériaux nobles
            </li>
          </ul>
        </div>
      </section>
      <section className="h-auto w-screen md:min-h-2/3 flex flex-col md:pt-12 lg:flex-row lg:px-24">
        <img
          className="lg:w-1/2 h-auto object-cover"
          src="/sdb-avant.png"
          alt="Salle de bain avant"
        />
        <img
          className="lg:w-1/2 h-auto object-cover"
          src="/sdb-après.png"
          alt="Salle de bain après"
        />
      </section>

      <Garantie />
      <Steps />

      <section className="my-24 w-full h-auto flex flex-col justify-start lg:justify-center lg:h-1/2 lg:min-h-1/2 lg:mb-0 mb-12">
        <div
          className="
            relative
            flex flex-col
            gap-4
            z-10
            h-auto 
            p-8 pt-12 lg:px-24
          text-gray-500
            w-full"
        >
          <ReviewCarousel />
        </div>
      </section>

      <BgSection
        id="consultation-offerte"
        bg="sdb-light.mp4"
        overlayclassName="opacity-15 lg:opacity-60"
        type="video"
        preload="none"
        delay={1000}
      >
        <h1>Posez-nous toutes vos questions</h1>
        <Card
          src="/HH.png"
          href="mailto:hh.loumassine@labinno.ch?subject=R%C3%A9novation%20salle%20de%20bain%20LABINNO&body=Bonjour%2C%0A%0AJe%20souhaite%20obtenir%20plus%20d'informations%20concernant%20la%20r%C3%A9novation%20de%20ma%20salle%20de%20bain.%0A%0APr%C3%A9nom%20%3A%0A%0AT%C3%A9l%C3%A9phone%20%3A%0A%0AMerci%20de%20me%20recontacter."
        />
      </BgSection>

      <section className="w-full h-auto flex flex-col justify-start lg:justify-center lg:h-1/2 lg:min-h-1/2 lg:mb-0 mb-12">
        <div
          className="
                  relative
                  flex flex-col
                  gap-4
                  z-10
                  h-auto 
                  p-8 pt-12 lg:px-24
                text-gray-500
                  w-full"
        >
          <h1>Et si tout commençait aujourd’hui ?</h1>
          <p>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="oklch(72.3% 0.219 149.579)"
              className="bi bi-asterisk inline mb-1"
              viewBox="0 0 16 16"
            >
              <path d="M8 0a1 1 0 0 1 1 1v5.268l4.562-2.634a1 1 0 1 1 1 1.732L10 8l4.562 2.634a1 1 0 1 1-1 1.732L9 9.732V15a1 1 0 1 1-2 0V9.732l-4.562 2.634a1 1 0 1 1-1-1.732L6 8 1.438 5.366a1 1 0 0 1 1-1.732L7 6.268V1a1 1 0 0 1 1-1" />
            </svg>{" "}
            Décrivez votre projet et recevez votre devis offert
          </p>
          <ContactForm />
        </div>
      </section>

      <section className="w-full h-auto flex flex-col justify-start lg:justify-center lg:h-1/2 lg:min-h-1/2 lg:mb-0 mb-12">
        <div
          className="
            relative
            flex flex-col
            gap-4
            z-10
            h-auto 
            p-8 pt-12 lg:px-24
          text-gray-500
            w-full"
        >
          <h1>Vous êtres aux prémices de votre réflexion ?</h1>
          <p>
            Pas de problème, appelez-nous en un clic et obtenez des réponse
            claires et nettes à toutes vos questions
          </p>
          <div className="flex flex-col gap-2 md:flex-row">
            <CTA type="Appel" href="tel:0796589638">
              Appeler le 079 658 96 38
            </CTA>
          </div>
          <Disclaimer
            className="text-green-500"
            disclaimer={"*Disponible 24/7"}
          />
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Page;
