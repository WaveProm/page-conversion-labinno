import BgSection from "@/components/BgSection";
import CTA from "@/components/CTA";
import CAL from "@/components/CAL";
import Footer from "@/components/Footer";
import ReviewCarousel from "@/components/ReviewCarousel";
import ScrollProgress from "@/components/ScrollProgress";
import Brand from "@/components/Brand";
import IOClient from "@/components/IOClient";

export default function Main() {
  return (
    <>
      <IOClient />
      <ScrollProgress />
      <Brand />
      <main className="w-screen">
        <BgSection
          poster="poster.webp"
          bg="hero.webm"
          overlayclassName="opacity-30 lg:opacity-60"
          type="video"
          preload="auto"
        >
          <p className="mb-2">
            Futur propriétaire de villa en Suisse romande ?
          </p>
          <h1>
            Construisez votre villa d’exception sans imprévu, sans dépassement
            de budget et sans compromis.
          </h1>
          <p className="mt-4">
            Obtenez votre étude de conception et votre estimation budgétaire en
            réservant votre consultation offerte en 30 secondes.
          </p>
          <div className="flex flex-col md:flex-row gap-2 my-6">
            <CTA type="Réservation">Je réserve ma consultation offerte</CTA>
            <CTA type="Appel" href="tel:0796589638">
              Appeler le 079 658 96 38
            </CTA>
          </div>
          <small className="-translate-y-5 block">
            *Rapide et sans engagement
          </small>
          <h2>
            + 10 ans d’expérience | Ingénieurs, architectes et direction de
            travaux
          </h2>
        </BgSection>

        <BgSection
          bg="lake-geneva.webm"
          overlayclassName="opacity-30 lg:opacity-60"
          type="video"
          preload="none"
          delay={300}
        >
          <h1>Spécialistes de l'arc lémanique</h1>
          <p className="mt-4 lg:text-white">
            Nous possédons une expertise approfondie des normes de construction
            locales spécifiques aux cantons de Genève et Vaud.
          </p>
          <h1 className="mt-4">Une expertise complète</h1>
          <p className="mt-4 text-gray-500 lg:text-white">
            <span className="text-[#d2ba86]">&mdash; </span>Architecture &
            Ingénierie civile
          </p>
          <p className="mt-4 text-gray-500 lg:text-white">
            <span className="text-[#d2ba86]">&mdash; </span> Direction de
            travaux & Entreprise générale
          </p>
          <p className="mt-4 text-gray-500 lg:text-white">
            <span className="text-[#d2ba86]">&mdash; </span> Assistance à la
            maîtrise d’ouvrage
          </p>
        </BgSection>

        <BgSection>
          <h1>Ces situations vous parlent ?</h1>
          <p className="mt-4 text-gray-500">
            <span className="text-[#d2ba86]">&mdash;</span> Vous avez une idée
            de projet en tête, mais vous ne savez pas par où commencer.
          </p>
          <p className="mt-4 text-gray-500">
            <span className="text-[#d2ba86]">&mdash;</span> Vous ne savez pas à
            qui faire confiance pour un projet aussi important.
          </p>
          <p className="mt-4 text-gray-500">
            <span className="text-[#d2ba86]">&mdash;</span> Vous voulez faire
            les bons choix et valider votre projet avec un expert.
          </p>
        </BgSection>

        <BgSection
          id="notre-methode"
          bg="HH.webp"
          overlayclassName="opacity-30 lg:opacity-50"
          type="image"
          objectFit="contain"
          preload="none"
          alt="Hanane Loumassine"
        >
          <h1>Une méthode née du terrain… Et d’une prise de conscience</h1>
          <p className="mt-4 text-gray-500 lg:text-white">
            Forte de 10 ans à piloter des projets complexes en Suisse et à
            l’international dans les plus grandes entreprises de construction,
            Hanane Loumassine a acquis une expertise technique rare.
          </p>
          <p className="mt-4 text-gray-500 lg:text-white">
            Mais au fil des années, un constat s’est imposé :
          </p>
          <p className="mt-4 text-gray-500 lg:text-white">
            Les problèmes sur les chantiers viennent très rarement de la
            technique, mais presque toujours de l’humain.
          </p>
          <p className="mt-4 text-gray-500 lg:text-white">
            Que ça soit avec les clients ou les prestataires, le manque
            d’écoute, la mauvaise coordination et les décisions floues sont des
            éléments qui créent du stress, des imprévus, et parfois des regrets.
          </p>
          <p className="mt-4 text-gray-500 lg:text-white">
            C’est pour offrir une autre façon de construire, précise, fluide et
            humaine que Hanane a fondé LABINNO :
          </p>
          <p className="pl-4 border-l-2 border-[#d2ba86] italic text-gray-500 lg:text-white my-10">
            Une entreprise alliant ingénierie de précision et technologies de
            pointe à un accompagnement humain haut de gamme pour offrir une
            tranquillité d’esprit totale à ses clients.
          </p>

          <div className="flex flex-col gap-2 my-4 text-center md:flex-row lg:flex-row">
            <CTA type="Réservation">Je réserve ma consultation offerte</CTA>

            <CTA type="Appel" label="section-autorité" href="tel:0796589638">
              Appeler le 079 658 96 38
            </CTA>
          </div>
        </BgSection>

        <BgSection>
          <h1>Pourquoi LABINNO ?</h1>
          <p className="text-gray-500 pl-4 border-l-2 border-[#d2ba86] my-10">
            1. Budget parfaitement maîtrisé
          </p>
          <p className="text-gray-500 mt-4">
            Nous optimisons vos coûts et anticipons les risques financiers avec
            une étude budgétaire claire et réaliste qui inclut une marge de
            sécurité.
          </p>
          <p className="text-gray-500 pl-4 border-l-2 border-[#d2ba86] my-10">
            2. Un seul expert à vos côtés, du début à la fin
          </p>
          <p className="text-gray-500 mt-4">
            Fini le stress des échanges dispersés, grâce à votre expert dédié
            qui gère l’intégralité de votre chantier.
            <br />
            <br />
            Coordination des prestataires, respect des délais, contrôle de la
            qualité, tout est centralisé et maîtrisé pour un chantier fluide et
            une transparence totale.
          </p>
          <p className="text-gray-500 pl-4 border-l-2 border-[#d2ba86] my-10">
            3. Accompagnement sur mesure
          </p>
          <p className="text-gray-500 mt-4">
            De la conception à la remise des clefs, vous êtes pleinement acteur
            des décisions, mais jamais seul pour les prendre.
            <br />
            <br />
            Nous vous accompagnons pour faire les meilleurs choix et obtenir un
            résultat qui vous correspond à 100%, des premières idées jusqu’aux
            finitions.
          </p>

          <div className="flex flex-col md:flex-row gap-2 my-6">
            <CTA type="Réservation">Je réserve ma consultation offerte</CTA>

            <CTA type="Appel" href="tel:0796589638">
              Appeler le 079 658 96 38
            </CTA>
          </div>
        </BgSection>

        <BgSection
          bg="birds.webm"
          overlayclassName="opacity-30 lg:opacity-60"
          type="video"
          objectFit="cover"
          preload="none"
          delay={1000}
        >
          <h1 className="font-bold">
            Quelles sont les étapes jusqu’à votre villa d’exception ?
          </h1>
          <p className="mt-4 text-gray-500 lg:text-white">
            Vous avez l’idée, nous avons la méthode : voici comment nous
            transformons vos rêves en réalité.
          </p>
          <p className="pl-4 border-l-2 border-[#d2ba86] my-10 text-gray-500 lg:text-white">
            1. Réservez votre consultation offerte
          </p>
          <p className="mt-4 text-gray-500 lg:text-white">
            Nous échangeons sur vos idées, vos envies et vos attentes pour
            établir des fondations solides à votre projet.
          </p>
          <p className="pl-4 border-l-2 border-[#d2ba86] my-10  text-gray-500 lg:text-white">
            2. Nous établissons un plan clair
          </p>
          <p className="mt-4 text-gray-500 lg:text-white">
            Nous planifions la construction de votre villa dans les moindres
            détails avec un plan financier précis pour éviter toute mauvaise
            surprise.
          </p>
          <p className="pl-4 border-l-2 border-[#d2ba86] my-10 text-gray-500 lg:text-white">
            3. Affinez et validez
          </p>
          <p className=" mt-4 text-gray-500 lg:text-white">
            Nous ajustons vos derniers choix ensemble pour s’assurer que tout
            est parfaitement aligné à vos attentes avant le lancement de votre
            chantier.
          </p>
          <p className="pl-4 border-l-2 border-[#d2ba86] my-10 text-gray-500 lg:text-white">
            4. Nous assurons la gestion de votre chantier
          </p>
          <p className="mt-4 text-gray-500 lg:text-white">
            Nous coordonnons les prestataires, contrôlons la qualité, le budget,
            les délais et vous tenons informé de chaque étape.
          </p>
          <p className="pl-4 border-l-2 border-[#d2ba86] my-10  text-gray-500 lg:text-white">
            5. Emménagez dans votre villa d’exception
          </p>
          <p className=" mt-4 text-gray-500 lg:text-white">
            Vous emménagez dans votre villa avec une tranquillité d’esprit
            totale après un chantier mené sans stress et sans imprévu.
          </p>

          <div className="flex flex-col md:flex-row gap-2 my-6 ">
            <CTA type="Réservation">Je réserve ma consultation offerte</CTA>

            <CTA type="Appel" href="tel:0796589638">
              Appeler le 079 658 96 38
            </CTA>
          </div>
        </BgSection>
        <div className="px-8 lg:px-24 overflow-x-hidden mb-8">
          <h1 className="mt-12 transform translate-y-8 lg:tranform lg:translate-y-0">
            Ce qu'ils en disent
          </h1>
          <ReviewCarousel />
        </div>
        <BgSection
          id="consultation-offerte"
          bg="enter.webm"
          overlayclassName="opacity-30 lg:opacity-60"
          type="video"
          preload="none"
          delay={1200}
        >
          <h1>Concrétisez votre projet avec votre consultation offerte</h1>
          <small className="-translate-y-5 block">
            *Rapide et sans engagement
          </small>
          <h2>Et si votre villa d’exception commençait aujourd’hui ?</h2>

          <p className="mt-4 text-gray-500 lg:text-white ">
            Recevez des conseils concrets adaptés à vos besoins et repartez avec
            des solutions actionnables pour donner vie à votre projet.
          </p>
          <p className="pl-4 border-l-2 border-[#d2ba86] my-10 text-gray-500 lg:text-white">
            1. Expliquez-nous vos besoins et vos attentes
          </p>
          <p className="pl-4 border-l-2 border-[#d2ba86] my-10 text-gray-500 lg:text-white">
            2. Obtenez des recommandations personnalisées
          </p>
          <p className="pl-4 border-l-2 border-[#d2ba86] my-10 text-gray-500 lg:text-white">
            3. Bénéficiez d’une étude de conception et financière
          </p>
          <p className="text-gray-500 mt-4 lg:text-white">
            Places limitées chaque mois pour garantir un accompagnement de
            qualité.
          </p>
          <p className="text-gray-500 mt-4  lg:text-white">
            Choisissez une date qui vous arrange et réservez en un clic pour
            démarrer votre projet de villa dès maintenant.
          </p>
        </BgSection>

        <CAL />

        <BgSection>
          <h1 id="nous-appeler">
            Pas encore le moment pour votre consultation ?
          </h1>
          <h2>Si vous avez des questions, parlons-en tout de suite.</h2>
          <p className="pl-4 border-l-2 border-[#d2ba86] my-10 text-gray-500">
            1. Échangez sur votre projet avec un expert
          </p>
          <p className="pl-4 border-l-2 border-[#d2ba86] my-10 text-gray-500">
            2. Obtenez des réponses claires à vos questions
          </p>
          <p className="pl-4 border-l-2 border-[#d2ba86] my-10 text-gray-500">
            3. Recevez des conseils sur les prochaines étapes
          </p>
          <p className="text-gray-500 mt-4">
            Pas besoin de tout avoir défini : Une envie, une idée, ou une simple
            question suffisent.
          </p>
          <p className="text-gray-500 mt-4italic">
            Appelez-nous dès maintenant pour y voir plus clair en un instant.
          </p>
          <div className="flex flex-col gap-2 my-6 text-center md:flex-row lg:flex-row">
            <CTA type="Appel" label="section-last-chance" href="tel:0796589638">
              Appeler le 079 658 96 38
            </CTA>
          </div>
        </BgSection>
        <Footer />
      </main>
    </>
  );
}
