"use client"; //temporaire (depuis longtemps)

import BgSection from "@/components/BgSection";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import ReviewCarousel from "@/components/ReviewCarousel";
import ScrollProgress from "@/components/ScrollProgress";
import Brand from "@/components/Brand";
import Checkmark from "@/components/checkmark";
import ContactForm from "@/components/form/form";
import Card from "@/components/Card";
import Garantie from "@/components/garantie";
import Steps from "@/components/steps";
import GoogleSticker from "@/components/googleSticker";
import fournisseursRenovation from "@/components/maps/fournisseursRenovation";
import Fournisseurs from "@/components/fournisseurs";
import Whatsapp from "@/components/whatsapp";

const Page = () => {
  const handleSubmit = () => {};
  const data = {
    source: "Page rénovation générale",
    campaign: "Rénovation villa Vaud | Août 2025",
  };
  return (
    <main className="w-screen">
      <ScrollProgress />
      <Brand />
      <BgSection
        poster="poster.webp"
        bg="hero.webm"
        overlayclassName="opacity-30 lg:opacity-60"
        type="video"
        preload="auto"
      >
        <h1>
          <span className="text-xl md:text-2xl lg:text-4xl">
            Réalisez tous vos projets de rénovation dans le
            <span className="text-[#25d366]"> canton de Vaud</span>
          </span>
        </h1>
        <h2>
          <span className="text-gray-500 lg:text-white italic font-light">
            Dans les délais et le budget convenus.
          </span>
        </h2>

        <GoogleSticker />

        <div
          className="
            backdrop bg-transparent rounded-[12px] px-8 py-8 md:w-[720px]
            shadow-[0_18px_36px_-18px_rgba(0,0,0,0.1),0_30px_45px_-30px_rgba(50,50,93,0.25),0_0px_1px_rgba(0,0,0,0.2)]
            lg:shadow-[0_18px_36px_-18px_rgba(0,0,0,0.4),0_30px_45px_-30px_rgba(50,50,93,0.25),0_0px_1px_rgba(255,255,255,0.4)]
          "
        >
          <h2>Je veux obtenir mon devis détaillé</h2>

          <ContactForm
            data={data}
            onSubmit={handleSubmit}
            redirectUrl={"/renovation/merci"}
          />
        </div>
        <div className=" backdrop bg-transparent rounded-[10px] px-8 py-2 md:w-[720px] shadow-[0_18px_36px_-18px_rgba(0,0,0,0.1),0_30px_45px_-30px_rgba(50,50,93,0.25),0_0px_1px_rgba(0,0,0,0.2)] lg:shadow-[0_18px_36px_-18px_rgba(0,0,0,0.4),0_30px_45px_-30px_rgba(50,50,93,0.25),0_0px_1px_rgba(255,255,255,0.4)] ">
          <Whatsapp
            number="41796589638"
            copy="Je veux mon devis rapidement sur "
            text="Bonjour, je souhaite discuter de mon devis offert."
          />
        </div>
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
          <h1>Ils équipent déjà des milliers de foyers</h1>
          <p>
            Nous sélectionnons des fournisseurs de premier plan, gage de qualité
            durable et de sérénité.
          </p>
          <Fournisseurs fournisseurs={fournisseursRenovation} />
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
            w-full lg:max-w-[50%]"
        >
          <h1>Nos rénovations les plus demandées</h1>
          <ul className="flex flex-col gap-4 font-medium text-lg">
            <li>
              <Checkmark /> Restructuration complète
            </li>
            <li>
              <Checkmark /> Rénovation énergétique
            </li>
            <li>
              <Checkmark /> Modification murs porteurs
            </li>
            <li>
              <Checkmark /> Démolition
            </li>
            <li>
              <Checkmark /> Construction d'annexes
            </li>
            <li>
              <Checkmark /> Création d'espace bien-être
            </li>
            <li>
              <Checkmark /> Surélévation
            </li>
          </ul>
        </div>
      </section>

      <section
        className="py-8 h-[350px] bg-cover bg-left md:bg-center"
        style={{ backgroundImage: "url('/visuel-renovation.png')" }}
      ></section>

      <Garantie />
      <Steps />

      <section className="py-24 w-full flex justify-center items-center mb-12 lg:mb-0">
        <div
          className="
      relative
      flex flex-col
      gap-4
      z-10
      h-auto
      p-8 pt-12 lg:px-24
      text-gray-500
      w-full
      lg:w-1/2
      mx-auto
    "
        >
          <ReviewCarousel />
        </div>
      </section>

      <section className="p-8  w-full h-screen flex flex-col justify-start lg:justify-center items-center">
        <div
          className="
            gap-4 p-8 pt-12 lg:px-24 lg:max-w-[940px] h-[640px] z-10 
            relative flex flex-col text-left justify-center
           bg-[#F6F9FC] py-24 px-4 rounded-[6px] w-full
            shadow-[0_18px_36px_-18px_rgba(0,0,0,0.1),0_30px_45px_-30px_rgba(50,50,93,0.25)]
            "
        >
          <h1>Je commence aujourd’hui !</h1>
          <p className="flex items-center gap-2 text-gray-600">
            {/* LIVE */}
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25d366] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#25d366]"></span>
            </span>
            Définissons vos besoins ensemble
          </p>

          <ContactForm
            data={data}
            onSubmit={handleSubmit}
            redirectUrl={"/renovation/merci"}
          />
        </div>
      </section>

      <BgSection
        id="consultation-offerte"
        bg="enter.webm"
        overlayclassName="opacity-15 lg:opacity-60"
        type="video"
        preload="none"
        delay={1000}
        className="bg-[#F6F9FC]"
      >
        <div
          className="
            backdrop bg-transparent rounded-[12px] px-8 py-8 md:w-[600px]
            shadow-[0_18px_36px_-18px_rgba(0,0,0,0.1),0_30px_45px_-30px_rgba(50,50,93,0.25),0_0px_1px_rgba(0,0,0,0.2)]
            lg:shadow-[0_18px_36px_-18px_rgba(0,0,0,0.4),0_30px_45px_-30px_rgba(50,50,93,0.25),0_0px_1px_rgba(255,255,255,0.4)]
  "
        >
          <h1>Posez-nous toutes vos questions</h1>
          <p className="font-light italic">
            Je contact mon interlocuteur en un clic
          </p>

          <Card
            src="/HH.png"
            href="mailto:hh.loumassine@labinno.ch?subject=R%C3%A9novation%20LABINNO&body=Bonjour%2C%0A%0AJe%20souhaite%20obtenir%20plus%20d'informations%20concernant%20mon%20projet%20de%20r%C3%A9novation.%0A%0APr%C3%A9nom%20%3A%0A%0AT%C3%A9l%C3%A9phone%20%3A%0A%0AMerci%20de%20me%20recontacter."
          />

          <div className="flex flex-col gap-2 md:flex-row">
            <CTA type="Appel" href="tel:0796589638">
              Appeler le 079 658 96 38
            </CTA>
          </div>
        </div>
      </BgSection>

      <Footer />
    </main>
  );
};

export default Page;
