import BgSection from "@/components/BgSection";
import CTA from "@/components/CTA";
import CTAContainer from "@/components/CTA.container";
import CAL from "@/components/CAL";
import Footer from "@/components/Footer";
import ReviewCarousel from "@/components/ReviewCarousel";
import ScrollProgress from "@/components/ScrollProgress";
import Brand from "@/components/Brand";
import IOClient from "@/components/IO.client";
import GetURLParamsWrapper from "@/lib/getURLParamsWrapper";

const Page = () => {
  return (
    <main className="w-screen">
      <GetURLParamsWrapper />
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
        <p>Futur propriétaire de villa dans le canton de Vaud ?</p>
        <h1>
          Votre votre villa d'exception sans imprévu, sans dépassement de budget
          et sans compromis.
        </h1>
        <p>
          Obtenez votre étude de conception et votre estimation budgétaire en
          réservant votre consultation offerte en 30 secondes.
        </p>
        <CTAContainer />
        <small className="-translate-y-2.5">*Rapide et sans engagement</small>
        <h2>
          + 10 ans d’expérience | Ingénieurs, architectes et direction de
          travaux
        </h2>
      </BgSection>

      <BgSection
        id="specialiste-villa-vaud"
        bg="lake-geneva.webm"
        overlayclassName="opacity-30 lg:opacity-60"
        type="video"
        preload="none"
        delay={300}
      >
        <h1>Experts en villas</h1>
        <p>
          Que vous souhaitiez une villa moderne à l’architecture épurée ou
          traditionnelle avec ossature bois, nous la concevons sur mesure.
        </p>
        <br />
        <h1>Spécialistes de l'arc lémanique</h1>
        <p>
          Nous possédons une expertise approfondie des normes de construction
          locales spécifiques au canton de Vaud.
        </p>
        <br />
        <h1>Une expertise complète</h1>
        <p>
          <span className="text-[#d2ba86]">&mdash; </span>Architecture &
          Ingénierie civile
        </p>
        <p>
          <span className="text-[#d2ba86]">&mdash; </span> Direction de travaux
          & Entreprise générale
        </p>
        <p>
          <span className="text-[#d2ba86]">&mdash; </span> Assistance maîtrise
          d’ouvrage
        </p>
      </BgSection>

      {/**
 *  <BgSection>
        <h1>
          Une rénovation ambitieuse, sans effort de votre part, un résultat
          mieux que vous l’aviez imaginé.
        </h1>
        <p className="golden-b-l">
          <span className="font-medium">
            Transformation complète de votre villa
          </span>
        </p>
        <p>
          Démolition, modification des murs porteurs, reprise de structure ?
          <br />
          <br />
          Nous redistribution complètement vos espaces et nous créons pour vous
          des pieces spacieuses, modernes et lumineuses.
        </p>
        <p className="golden-b-l">
          <span className="font-medium">
            Votre maison, + économique, + confortable et + intelligente
          </span>
        </p>
        <p>
          Isolation complète, fenêtres, chauffage, panneaux solaires ?
          <br />
          <br />
          Nous mettons en place contrôle intelligent et mises aux normes
          énergétiques.
        </p>
        <p className="golden-b-l">
          <span className="font-medium">
            Création de nouveaux espaces, intérieurs et extérieurs
          </span>
        </p>
        <p>
          Une véranda, une extension, une annexe ?
          <br />
          <br />
          On agrandit votre maison, dedans comme dehors, avec cohérence et
          élégance.
        </p>
        <p className="golden-b-l">
          <span className="font-medium"> Votre espace bien-être privé</span>
        </p>
        <p>
          Spa, sauna, salle de sport…
          <br />
          <br />
          Nous créons chez vous un lieu de détente haut de gamme, pensé pour
          votre quotidien.
        </p>
        <CTAContainer />
      </BgSection>
 */}

      <BgSection
        id="notre-methode"
        bg="HH.webp"
        overlayclassName="opacity-30 lg:opacity-60"
        type="image"
        delay={300}
        objectFit="contain"
        preload="none"
        alt="Hanane Loumassine"
      >
        <h1>Une méthode née du terrain… Et d’une prise de conscience</h1>
        <p>
          Forte de 10 ans à piloter des projets complexes en Suisse et à
          l’international dans les plus grandes entreprises de construction,
          Hanane Loumassine a acquis une expertise technique rare.
        </p>
        <p>Mais au fil des années, un constat s’est imposé :</p>
        <p>
          Les problèmes sur les chantiers viennent très rarement de la
          technique, mais presque toujours de l’humain.
        </p>
        <p>
          Que ça soit avec les clients ou les prestataires, le manque d’écoute,
          la mauvaise coordination et les décisions floues sont des éléments qui
          créent du stress, des imprévus, et parfois des regrets.
        </p>
        <p>
          C’est pour offrir une autre façon de construire, précise, fluide et
          humaine que Hanane a fondé LABINNO :
        </p>
        <p className="golden-b-l italic">
          Une entreprise alliant ingénierie de précision et technologies de
          pointe à un accompagnement humain haut de gamme pour offrir une
          tranquillité d’esprit totale à ses clients.
        </p>
        <CTAContainer />
      </BgSection>

      <BgSection id="pourquoi-labinno">
        <h1>Pourquoi LABINNO ?</h1>

        <p className="golden-b-l">
          <span className="font-medium">1. Budget parfaitement maîtrisé</span>
        </p>
        <p>
          Nous optimisons vos coûts et anticipons les risques financiers avec
          une étude budgétaire claire et réaliste qui inclut une marge de
          sécurité.
        </p>
        <p className="golden-b-l">
          <span className="font-medium">
            2. Un seul expert à vos côtés, du début à la fin
          </span>
        </p>
        <p>
          Fini le stress des échanges dispersés, grâce à votre expert dédié qui
          gère l’intégralité de votre chantier.
          <br />
          <br />
          Coordination des prestataires, respect des délais, contrôle de la
          qualité, tout est centralisé et maîtrisé pour un chantier fluide et
          une transparence totale.
        </p>
        <p className="golden-b-l">
          <span className="font-medium">3. Accompagnement sur mesure</span>
        </p>
        <p>
          De la conception à la remise des clefs, vous êtes pleinement acteur
          des décisions, mais jamais seul pour les prendre.
          <br />
          <br />
          Nous vous accompagnons pour faire les meilleurs choix et obtenir un
          résultat qui vous correspond à 100%, des premières idées jusqu’aux
          finitions.
        </p>

        <CTAContainer />
      </BgSection>

      <BgSection
        bg="birds.webm"
        overlayclassName="opacity-30 lg:opacity-60"
        type="video"
        objectFit="cover"
        preload="none"
        delay={1000}
      >
        <h1>Les étapes jusqu’à votre villa d’exception</h1>
        <p>
          Vous avez l’idée, nous avons la méthode : voici comment nous
          transformons vos rêves en réalité.
        </p>
        <p className="golden-b-l">
          <span className="font-medium">
            1. Réservez votre consultation offerte
          </span>
        </p>
        <p>
          Nous échangeons sur vos idées, vos envies et vos attentes pour établir
          des fondations solides à votre projet.
        </p>
        <p className="golden-b-l">
          <span className="font-medium">2. Nous établissons un plan clair</span>
        </p>
        <p>
          Nous planifions la construction de votre villa dans les
          moindres détails avec un plan financier précis pour éviter toute
          mauvaise surprise.
        </p>
        <p className="golden-b-l">
          <span className="font-medium">3. Affinez et validez</span>
        </p>
        <p>
          Nous ajustons vos derniers choix ensemble pour s’assurer que tout est
          parfaitement aligné à vos attentes avant le lancement de votre
          chantier.
        </p>
        <p className="golden-b-l">
          <span className="font-medium">
            4. Nous assurons la gestion de votre chantier
          </span>
        </p>
        <p>
          Nous coordonnons les prestataires, contrôlons la qualité, le budget,
          les délais et vous tenons informé de chaque étape.
        </p>
        <p className="golden-b-l">
          <span className="font-medium">
            5. Emménagez dans votre villa d’exception
          </span>
        </p>
        <p>
          Vous emménagez dans votre villa avec une tranquillité d’esprit totale
          après un chantier mené sans stress et sans imprévu.
        </p>

        <CTAContainer />
      </BgSection>

      <div className="px-8 pb-8 lg:px-24 overflow-x-hidden">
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
        <small className="-translate-y-3 block">
          *Rapide et sans engagement
        </small>

        <h2>Et si votre villa d’exception commençait aujourd’hui ?</h2>
        <p>
          Recevez des conseils concrets adaptés à vos besoins et repartez avec
          des solutions actionnables pour donner vie à votre projet.
        </p>
        <p className="golden-b-l">
          <span className="font-medium">
            1. Expliquez-nous vos besoins et vos attentes
          </span>
        </p>
        <p className="golden-b-l">
          <span className="font-medium">
            2. Obtenez des recommandations personnalisées
          </span>
        </p>
        <p className="golden-b-l">
          <span className="font-medium">
            3. Bénéficiez d’une étude de conception et financière
          </span>
        </p>
        <p>
          Places limitées chaque mois pour garantir un accompagnement de
          qualité.
        </p>
        <p>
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
        <p className="golden-b-l">
          <span className="font-medium">
            1. Échangez sur votre projet avec un expert
          </span>
        </p>
        <p className="golden-b-l">
          <span className="font-medium">
            2. Obtenez des réponses claires à vos questions
          </span>
        </p>
        <p className="golden-b-l">
          <span className="font-medium">
            3. Recevez des conseils sur les prochaines étapes
          </span>
        </p>
        <p>
          Pas besoin de tout avoir défini : Une envie, une idée, ou une simple
          question suffisent.
        </p>
        <p className="italic">
          Appelez-nous dès maintenant pour y voir plus clair en un instant.
        </p>

        <div className="flex flex-col gap-2 md:flex-row">
          <CTA type="Appel" href="tel:0796589638">
            Appeler le 079 658 96 38
          </CTA>
        </div>
      </BgSection>
      <Footer />
    </main>
  );
};

export default Page;
