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
        <p>
          Propriétaire de maison dans le canton de Vaud ?
          <img
            src="/vaud.svg"
            alt="écusson du canton de vaud"
            className="ml-2 inline w-12 h-auto"
          ></img>
        </p>
        <h1>
          Transformez votre salle de bains en un espace moderne et fonctionnel,
          dans les délais et le budget convenu, sans stress ni mauvaises
          surprises.
        </h1>
        <p>
          Obtenez votre devis précis et votre estimation en envoyant le
          formulaire en 30 secondes (réponse sous 72h).
        </p>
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
        <ContactForm
          data={data}
          onSubmit={handleSubmit}
          redirectUrl={"/renovation/merci"}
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
          <h1 className="mb-4">Ce que nous vous garantissons :</h1>
          <ul className="font-medium flex flex-col md:flex-row gap-12">
            <li className="flex flex-col items-start md:items-center gap-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="36"
                height="36"
                fill="currentColor"
                className="bi bi-currency-exchange"
                viewBox="0 0 16 16"
              >
                <path d="M0 5a5 5 0 0 0 4.027 4.905 6.5 6.5 0 0 1 .544-2.073C3.695 7.536 3.132 6.864 3 5.91h-.5v-.426h.466V5.05q-.001-.07.004-.135H2.5v-.427h.511C3.236 3.24 4.213 2.5 5.681 2.5c.316 0 .59.031.819.085v.733a3.5 3.5 0 0 0-.815-.082c-.919 0-1.538.466-1.734 1.252h1.917v.427h-1.98q-.004.07-.003.147v.422h1.983v.427H3.93c.118.602.468 1.03 1.005 1.229a6.5 6.5 0 0 1 4.97-3.113A5.002 5.002 0 0 0 0 5m16 5.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0m-7.75 1.322c.069.835.746 1.485 1.964 1.562V14h.54v-.62c1.259-.086 1.996-.74 1.996-1.69 0-.865-.563-1.31-1.57-1.54l-.426-.1V8.374c.54.06.884.347.966.745h.948c-.07-.804-.779-1.433-1.914-1.502V7h-.54v.629c-1.076.103-1.808.732-1.808 1.622 0 .787.544 1.288 1.45 1.493l.358.085v1.78c-.554-.08-.92-.376-1.003-.787zm1.96-1.895c-.532-.12-.82-.364-.82-.732 0-.41.311-.719.824-.809v1.54h-.005zm.622 1.044c.645.145.943.38.943.796 0 .474-.37.8-1.02.86v-1.674z" />
              </svg>{" "}
              Budget parfaitement maîtrisé
            </li>
            <li className="flex flex-col items-start md:items-center gap-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="36"
                height="36"
                fill="currentColor"
                className="bi bi-clock-history"
                viewBox="0 0 16 16"
              >
                <path d="M8.515 1.019A7 7 0 0 0 8 1V0a8 8 0 0 1 .589.022zm2.004.45a7 7 0 0 0-.985-.299l.219-.976q.576.129 1.126.342zm1.37.71a7 7 0 0 0-.439-.27l.493-.87a8 8 0 0 1 .979.654l-.615.789a7 7 0 0 0-.418-.302zm1.834 1.79a7 7 0 0 0-.653-.796l.724-.69q.406.429.747.91zm.744 1.352a7 7 0 0 0-.214-.468l.893-.45a8 8 0 0 1 .45 1.088l-.95.313a7 7 0 0 0-.179-.483m.53 2.507a7 7 0 0 0-.1-1.025l.985-.17q.1.58.116 1.17zm-.131 1.538q.05-.254.081-.51l.993.123a8 8 0 0 1-.23 1.155l-.964-.267q.069-.247.12-.501m-.952 2.379q.276-.436.486-.908l.914.405q-.24.54-.555 1.038zm-.964 1.205q.183-.183.35-.378l.758.653a8 8 0 0 1-.401.432z" />
                <path d="M8 1a7 7 0 1 0 4.95 11.95l.707.707A8.001 8.001 0 1 1 8 0z" />
                <path d="M7.5 3a.5.5 0 0 1 .5.5v5.21l3.248 1.856a.5.5 0 0 1-.496.868l-3.5-2A.5.5 0 0 1 7 9V3.5a.5.5 0 0 1 .5-.5" />
              </svg>{" "}
              Délais parfaitement respectés
            </li>
            <li className="flex flex-col items-start md:items-center gap-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="36"
                height="36"
                fill="currentColor"
                className="bi bi-person-raised-hand"
                viewBox="0 0 16 16"
              >
                <path d="M6 6.207v9.043a.75.75 0 0 0 1.5 0V10.5a.5.5 0 0 1 1 0v4.75a.75.75 0 0 0 1.5 0v-8.5a.25.25 0 1 1 .5 0v2.5a.75.75 0 0 0 1.5 0V6.5a3 3 0 0 0-3-3H6.236a1 1 0 0 1-.447-.106l-.33-.165A.83.83 0 0 1 5 2.488V.75a.75.75 0 0 0-1.5 0v2.083c0 .715.404 1.37 1.044 1.689L5.5 5c.32.32.5.754.5 1.207" />
                <path d="M8 3a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3" />
              </svg>{" "}
              Interlocuteur unique, de A à Z
            </li>
            <li className="flex flex-col items-start md:items-center gap-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="36"
                height="36"
                fill="currentColor"
                className="bi bi-leaf-fill"
                viewBox="0 0 16 16"
              >
                <path d="M1.4 1.7c.217.289.65.84 1.725 1.274 1.093.44 2.885.774 5.834.528 2.02-.168 3.431.51 4.326 1.556C14.161 6.082 14.5 7.41 14.5 8.5q0 .344-.027.734C13.387 8.252 11.877 7.76 10.39 7.5c-2.016-.288-4.188-.445-5.59-2.045-.142-.162-.402-.102-.379.112.108.985 1.104 1.82 1.844 2.308 2.37 1.566 5.772-.118 7.6 3.071.505.8 1.374 2.7 1.75 4.292.07.298-.066.611-.354.715a.7.7 0 0 1-.161.042 1 1 0 0 1-1.08-.794c-.13-.97-.396-1.913-.868-2.77C12.173 13.386 10.565 14 8 14c-1.854 0-3.32-.544-4.45-1.435-1.124-.887-1.889-2.095-2.39-3.383-1-2.562-1-5.536-.65-7.28L.73.806z" />
              </svg>{" "}
              Rénovation durable et écologique
            </li>
            <li className="flex flex-col items-start md:items-center gap-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="36"
                height="36"
                fill="currentColor"
                className="bi bi-patch-check-fill"
                viewBox="0 0 16 16"
              >
                <path d="M10.067.87a2.89 2.89 0 0 0-4.134 0l-.622.638-.89-.011a2.89 2.89 0 0 0-2.924 2.924l.01.89-.636.622a2.89 2.89 0 0 0 0 4.134l.637.622-.011.89a2.89 2.89 0 0 0 2.924 2.924l.89-.01.622.636a2.89 2.89 0 0 0 4.134 0l.622-.637.89.011a2.89 2.89 0 0 0 2.924-2.924l-.01-.89.636-.622a2.89 2.89 0 0 0 0-4.134l-.637-.622.011-.89a2.89 2.89 0 0 0-2.924-2.924l-.89.01zm.287 5.984-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 1 1 .708-.708L7 8.793l2.646-2.647a.5.5 0 0 1 .708.708" />
              </svg>{" "}
              Partenaires certifiés
            </li>
            <li className="flex flex-col items-start md:items-center gap-4">
              <svg
                width={36}
                height={36}
                viewBox="0 0 32 32"
                xmlns="http://www.w3.org/2000/svg"
                className=""
              >
                <path d="m0 0h32v32h-32z" fill="#f00" />
                <path d="m13 6h6v7h7v6h-7v7h-6v-7h-7v-6h7z" fill="#fff" />
              </svg>
              Qualité Suisse
            </li>
          </ul>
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
          <h1 id="nous-appeler">Pas encore le moment pour un devis ?</h1>
          <h2>Posez-nous toutes vos questions.</h2>
          <Card src="/HH.png" />
          <ReviewCarousel />
        </div>
      </section>

      <section className="h-auto min-h-screen w-screen flex flex-col lg:flex-row py-8 pt-0 md:p-8 md:pt-12 lg:px-24">
        <img
          className="lg:w-1/2 h-auto object-cover"
          src="/sdb-avant.png"
        ></img>
        <img
          className="lg:w-1/2 h-auto object-cover"
          src="/sdb-après.png"
        ></img>
      </section>

      <Footer />
    </main>
  );
};

export default Page;
