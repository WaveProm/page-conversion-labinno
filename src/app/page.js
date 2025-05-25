"use client";

import BgSection from "../components/BgSection";
import CTA from "../components/CTA";
import CAL from "../components/CAL";
import Lenis from "lenis";
import { useEffect } from "react";

export default function Main() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
      smoothTouch: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);
  return (
    <main className="w-screen">
      <BgSection
        bg="labinno-hero.mp4"
        overlayOpacity={0.66}
        type="video"
        className="text-white"
      >
        <div>
          <h1 className="font-bold text-4xl">
            Il y a des instants que l’on ne partage pas.
          </h1>
          <h1 className="font-bold text-4xl">
            Des projets que l’on ne raconte qu’à voix basse.
          </h1>
          <p className="mt-4 text-xl max-w-xl">
            Si vous êtes ici, peut-être que ce moment vous est arrivé.
          </p>
          <div className="flex flex-row gap-2 my-4">
            <CTA>Entrer en relation confidentielle</CTA>
          </div>
          <small>*Sans engagement, à votre rythme</small>
        </div>
      </BgSection>

      <BgSection
        bg="lake-geneva.mp4"
        overlayOpacity={0.66}
        type="video"
        className="text-white"
      >
        <div>
          <h1 className="font-bold text-3xl">
            Ce que vous ressentez est juste
          </h1>
          <p className="mt-4 max-w-xl">
            L’excitation. Le doute. L’envie de ne pas se tromper. Vous êtes à ce
            moment rare où l’intuition rencontre la décision.
          </p>
          <p className="mt-2">
            Ce que vous allez créer ne servira pas qu’à vivre. Il portera votre
            empreinte.
          </p>
          <p className="mt-2 italic">
            &mdash; Il deviendra une part de votre héritage.
          </p>
        </div>
      </BgSection>

      <BgSection
        bg="HH.png"
        overlayOpacity={0.55}
        type="image"
        objectFit="contain"
        className="text-white"
      >
        <div>
          <h1 className="font-bold text-3xl">
            Une expertise bien au-delà de la construction
          </h1>
          <p className="mt-4">
            Nous limitons volontairement le nombre de projets.
          </p>
          <p>Car ici, il n’est pas question de rapidité. Ni de standard.</p>
          <p>Mais d’une œuvre privée, pensée pour durer.</p>
          <p
            className="pl-4 border-l-4 border-[#d2ba86]
 text-sm italic lg:text-white/90 my-10"
          >
            Ce que vous entreprenez n’est pas un chantier. C’est une décision
            intime. Un passage. Un instant où l’on ne fait pas que bâtir des
            murs — on dessine un avenir.
          </p>
          <div className="flex flex-row gap-2 my-4">
            <CTA>Obtenez un devis offert</CTA>
            <CTA>Appelez directement</CTA>
          </div>
        </div>
      </BgSection>

      <BgSection
        overlayOpacity={0}
        type="image"
        objectFit="contain"
        className="text-black"
      >
        <div>
          <h1 className="font-bold text-3xl">Ce lieu n’existe pas encore</h1>
          <p className="text-gray-400 mt-4 max-w-xl">
            Mais vous en portez déjà la forme. Un espace pour vous. Pour aimer.
            Pour accueillir. Pour laisser une trace.
          </p>
          <p className=" text-gray-400 mt-2">
            Ce que vous entreprenez aujourd’hui n’est pas un projet. C’est une
            œuvre personnelle. Un ancrage. Peut-être même un héritage.
          </p>
          <div className="flex flex-row gap-2 my-4">
            <CTA>Obtenez un devis offert</CTA>
            <CTA>Appelez directement</CTA>
          </div>
        </div>
      </BgSection>

      <BgSection
        bg="birds.mp4"
        overlayOpacity={0.55}
        type="video"
        objectFit="cover"
        className="text-white"
      >
        <div>
          <h1 className="font-bold text-3xl">
            Une rencontre. Rien de plus. Rien de moins.
          </h1>
          <p className="mt-4 max-w-xl">
            Si ces mots résonnent, alors la suite se fera naturellement.
          </p>
          <p className="mt-2">
            Une voix. Un regard. Un moment vrai, sans engagement.
          </p>
          <div className="flex flex-row gap-2 my-4">
            <CTA>Entrer en relation confidentielle</CTA>
          </div>
        </div>
      </BgSection>

      <CAL />
    </main>
  );
}
