"use client";

import BgSection from "../components/BgSection";
import CTA from "../components/CTA";
import CAL from "../components/CAL";
import Footer from "../components/Footer";
import ReviewCarousel from "@/components/ReviewCarousel";
import { useIntersectionObserver } from "@/components/hooks/useIO";
import { tracker } from "@/lib/tracker";
import { useEffect } from "react";

export default function Main() {
  useEffect(() => {
    const key = "view:landing";
    if (!sessionStorage.getItem(key)) {
      const url = `${window.location.origin}${window.location.pathname}`;
      tracker.signare("vue de contenu", { page: url });
      sessionStorage.setItem(key, "1");
    }
  }, []);
  const scrollToCal = () => {
    const el = document.getElementById("calendrier");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };
  useIntersectionObserver();
  return (
    <main className="w-screen">
      <BgSection bg="labinno-new-hero.mp4" overlayOpacity={0.66} type="video">
        <h1 data-reveal="letters">+ 15 ans d’expérience</h1>
        <p data-reveal="letters" className="font-bold mb-2">
          Futur propriétaire de villa en Suisse romande ?
        </p>
        <h1 data-reveal="letters">
          Construisez votre villa d’exception sans imprévus, sans dépassement de
          budget et sans compromis.
        </h1>
        <p className="mt-4 " data-reveal="letters">
          Obtenez votre étude de conception et votre estimation budgétaire en
          réservant votre consultation offerte en 30 secondes.
        </p>
        <div className="flex flex-col gap-2 my-6 text-center md:flex-row lg:flex-row">
          <CTA
            type="Réservation"
            label="section-hero"
            onClick={() => {
              scrollToCal();
            }}
          >
            Je réserve ma consultation offerte
          </CTA>
        </div>
        <small>*Rapide et sans engagement</small>
        <ReviewCarousel />
      </BgSection>

      <BgSection bg="lake-geneva.mp4" overlayOpacity={0.66} type="video">
        <h1 data-reveal="letters">Ces situations vous parlent ?</h1>
        <p data-reveal="letters" className="mt-4">
          <span className="text-[#d2ba86]">&mdash;</span> Vous avez une idée de
          projet en tête, mais vous ne savez pas par où commencer.
        </p>
        <p className="mt-4 " data-reveal="letters">
          <span className="text-[#d2ba86]">&mdash;</span> Vous ne savez pas à
          qui faire confiance pour un projet aussi important.
        </p>
        <p className="mt-4" data-reveal="letters">
          <span className="text-[#d2ba86]">&mdash;</span> Vous voulez faire les
          bons choix et valider votre projet avec un expert.
        </p>
      </BgSection>

      <BgSection
        bg="HH.png"
        overlayOpacity={0.55}
        type="image"
        objectFit="contain"
      >
        <h1 data-reveal="letters">
          Une méthode née du terrain… Et d’une prise de conscience
        </h1>
        <p className="mt-4" data-reveal="letters">
          Forte de 15 ans à piloter des projets complexes en Suisse et à
          l’international, dans les plus grandes entreprises de construction,
          Hanane Loumassine a acquis une expertise technique rare.
        </p>
        <p className="mt-4" data-reveal="letters">
          Mais au fil des années, un constat s’est imposé :
        </p>
        <p className="mt-4" data-reveal="letters">
          Les problèmes sur les chantiers viennent très rarement de la
          technique, mais presque toujours de l’humain.
        </p>
        <p className="mt-4" data-reveal="letters">
          Que ça soit avec les clients ou les prestataires, le manque d’écoute,
          la mauvaise coordination et les décisions floues sont des éléments qui
          créent du stress, des imprévus, et parfois des regrets.
        </p>
        <p className="mt-4" data-reveal="letters">
          C’est pour offrir une autre façon de construire, précise, fluide et
          humaine que Hanane a fondé LABINNO :
        </p>
        <p
          className="pl-4 border-l-2 border-[#d2ba86] text-sm italic lg:text-white my-10"
          data-reveal="letters"
        >
          Une entreprise alliant ingénierie de précision et technologies de
          pointe à un accompagnement humain haut de gamme pour offrir une
          tranquillité d’esprit totale à ses clients.
        </p>
        <div
          className="flex flex-col gap-2 my-4 text-center md:flex-row lg:flex-row"
          data-reveal="letters"
        >
          <CTA
            type="Réservation"
            label="section-autorité"
            onClick={() => {
              scrollToCal();
            }}
          >
            Je réserve ma consultation offerte
          </CTA>

          <CTA type="Appel" label="section-autorité" href="tel:+41766359652">
            Appelez le [076 123 45 67]
          </CTA>
        </div>
      </BgSection>

      <BgSection>
        <h1 data-reveal="letters">Pourquoi LABINNO ?</h1>
        <p
          className="pl-4 border-l-2 border-[#d2ba86] my-10 text-gray-400"
          data-reveal="letters"
        >
          1. Budget parfaitement maîtrisé
        </p>
        <p className="text-gray-400 mt-4 max-w-xl" data-reveal="letters">
          Nous optimisons vos coûts et anticipons les risques financiers avec
          une étude budgétaire claire et réaliste qui inclut une marge de
          sécurité.
        </p>
        <p
          className="pl-4 border-l-2 border-[#d2ba86] my-10 text-gray-400"
          data-reveal="letters"
        >
          2. Un seul expert à vos côtés, du début à la fin
        </p>
        <p className="text-gray-400 mt-4 max-w-xl " data-reveal="letters">
          Fini le stress des échanges dispersés, grâce à votre expert dédié qui
          gère l’intégralité de votre chantier.
          <br />
          <br />
          Coordination des prestataires, respect des délais, contrôle de la
          qualité, tout est centralisé et maîtrisé pour un chantier fluide et
          une transparence totale.
        </p>
        <p
          className="pl-4 border-l-2 border-[#d2ba86] my-10 text-gray-400"
          data-reveal="letters"
        >
          3. Accompagnement sur mesure
        </p>
        <p className="text-gray-400 mt-4 max-w-xl" data-reveal="letters">
          De la conception à la remise des clefs, vous êtes pleinement acteur
          des décisions, mais jamais seul pour les prendre.
          <br />
          <br />
          Nous vous accompagnons pour faire les meilleurs choix et obtenir un
          résultat qui vous correspond à 100%, des premières idées jusqu’aux
          finitions.
        </p>
        <div className="flex flex-col gap-2 my-6 text-center md:flex-row lg:flex-row">
          <CTA
            type="Réservation"
            label="section-valeur"
            onClick={() => {
              scrollToCal();
            }}
          >
            Je réserve ma consultation offerte
          </CTA>

          <CTA type="Appel" label="section-valeur" href="tel:+41766359652">
            Appelez le [076 123 45 67]
          </CTA>
        </div>
      </BgSection>

      <BgSection
        bg="birds.mp4"
        overlayOpacity={0.55}
        type="video"
        objectFit="cover"
      >
        <h1 className="font-bold" data-reveal="letters">
          Quelles sont les étapes jusqu’à votre villa d’exception ?
        </h1>
        <p className="mt-4 text-gray-400 lg:text-white" data-reveal="letters">
          Vous avez l’idée, nous avons la méthode : voici comment nous
          transformons vos rêves en réalité.
        </p>
        <p
          className="pl-4 border-l-2 border-[#d2ba86] my-10 text-gray-400 lg:text-white"
          data-reveal="letters"
        >
          1. Définir le projet
        </p>
        <p
          className="mt-4 max-w-xl  text-gray-400 lg:text-white"
          data-reveal="letters"
        >
          Choisir un terrain : S’il n’est pas encore acquis, nous pouvons aussi
          vous aider à l’évaluer. <br /> <br />
          Déterminer vos besoins : Surface, nombre de pièces, style
          architectural, orientation, budget.
        </p>
        <p
          className="pl-4 border-l-2 border-[#d2ba86] my-10  text-gray-400 lg:text-white"
          data-reveal="letters"
        >
          2. Établissez un plan clair
        </p>
        <p
          className="mt-4 max-w-xl  text-gray-400 lg:text-white"
          data-reveal="letters"
        >
          Fixer un budget global et un délais et les valider avec un engagement
          : Incluant construction, honoraires, taxes, aménagements extérieurs.
        </p>
        <p
          className="pl-4 border-l-2 border-[#d2ba86] my-10 text-gray-400 lg:text-white"
          data-reveal="letters"
        >
          3. Affinez et validez
        </p>
        <p
          className=" mt-4 max-w-xl  text-gray-400 lg:text-white"
          data-reveal="letters"
        >
          Études préliminaires (esquisse, avant projets) : Dépôt et obtention du
          permis de construire ainsi que l'établissement du dossier consultation
          des entreprises.
        </p>
        <p
          className="pl-4 border-l-2 border-[#d2ba86] my-10 text-gray-400 lg:text-white"
          data-reveal="letters"
        >
          4. Nous assurons la gestion de votre chantier
        </p>
        <p
          className="mt-4 max-w-xl  text-gray-400 lg:text-white"
          data-reveal="letters"
        >
          Nous coordonnons les prestataires, contrôlons la qualité, le budget,
          les délais et vous tenons informé de chaque étape.
        </p>
        <p
          className="pl-4 border-l-2 border-[#d2ba86] my-10  text-gray-400 lg:text-white"
          data-reveal="letters"
        >
          5. Emménagez dans votre villa d’exception
        </p>
        <p
          className=" mt-4 max-w-xl  text-gray-400 lg:text-white"
          data-reveal="letters"
        >
          Vous emménagez dans votre villa avec une tranquillité d’esprit totale
          après un chantier mené sans stress et sans imprévu.
        </p>
        <div className="flex flex-col gap-2 my-6 text-center md:flex-row lg:flex-row">
          <CTA
            type="Réservation"
            label="section-fonctionnement"
            onClick={() => {
              scrollToCal();
            }}
          >
            Je réserve ma consultation offerte
          </CTA>

          <CTA
            type="Appel"
            label="section-fonctionnement"
            href="tel:+41766359652"
          >
            Appelez le [076 123 45 67]
          </CTA>
        </div>
      </BgSection>

      <BgSection>
        <h1 data-reveal="letters">
          Et si votre villa d’exception commençait aujourd’hui ?
        </h1>
        <h2 data-reveal="letters">
          Concrétisez votre projet avec votre consultation offerte
        </h2>
        <small>*Offert, rapide et sans engagement</small>

        <p className="text-gray-400 mt-4" data-reveal="letters">
          Recevez des conseils concrets adaptés à vos besoins et repartez avec
          des solutions actionnables pour donner vie à votre projet.
        </p>
        <p
          className="pl-4 border-l-2 border-[#d2ba86] my-10 text-gray-400"
          data-reveal="letters"
        >
          1. Expliquez-nous vos besoins et vos attentes
        </p>
        <p
          className="pl-4 border-l-2 border-[#d2ba86] my-10 text-gray-400"
          data-reveal="letters"
        >
          2. Obtenez des recommandations personnalisées
        </p>
        <p
          className="pl-4 border-l-2 border-[#d2ba86] my-10 text-gray-400"
          data-reveal="letters"
        >
          3. Bénéficiez d’une étude de conception et financière
        </p>
        <p className="text-gray-400 mt-4 max-w-xl" data-reveal="letters">
          Places limitées chaque mois pour garantir un accompagnement de
          qualité.
        </p>
        <p className="text-gray-400 mt-4 max-w-xl" data-reveal="letters">
          Choisissez une date qui vous arrange et réservez en un clic pour
          démarrer votre projet de villa dès maintenant.
        </p>
      </BgSection>

      <CAL />

      <BgSection>
        <div id="contact">
          <h1 data-reveal="letters">
            Pas encore le moment pour votre consultation ?
          </h1>
          <h2 data-reveal="letters">
            Si vous avez des questions, parlons-en tout de suite.
          </h2>
          <p
            className="pl-4 border-l-2 border-[#d2ba86] my-10 text-gray-400"
            data-reveal="letters"
          >
            1. Échangez sur votre projet avec un expert
          </p>
          <p
            className="pl-4 border-l-2 border-[#d2ba86] my-10 text-gray-400"
            data-reveal="letters"
          >
            2. Obtenez des réponses claires à vos questions
          </p>
          <p
            className="pl-4 border-l-2 border-[#d2ba86] my-10 text-gray-400"
            data-reveal="letters"
          >
            3. Recevez des conseils sur les prochaines étapes
          </p>
          <p className="text-gray-400 mt-4 max-w-xl" data-reveal="letters">
            Pas besoin de tout avoir défini : Une envie, une idée, ou une simple
            question suffisent.
          </p>
          <p
            className="text-gray-400 mt-4 max-w-xl italic"
            data-reveal="letters"
          >
            Appelez-nous dès maintenant pour y voir plus clair en un instant.
          </p>
          <div className="flex flex-col gap-2 my-6 text-center md:flex-row lg:flex-row">
            <CTA
              type="Appel"
              label="section-last-chance"
              href="tel:+41766359652"
            >
              Appelez le [076 123 45 67]
            </CTA>
          </div>
        </div>
      </BgSection>
      <Footer />
    </main>
  );
}
