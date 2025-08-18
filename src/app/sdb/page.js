"use client";

import BgSection from "@/components/BgSection";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import ReviewCarousel from "@/components/ReviewCarousel";
import ScrollProgress from "@/components/ScrollProgress";
import Brand from "@/components/Brand";
import IOClient from "@/components/IO.client";
import GetURLParamsWrapper from "@/lib/getURLParamsWrapper";
import ContactForm from "@/components/form/form";

const Page = () => {
  const data = {
    source: "Page rénovation salle de bains",
    campaign: "Rénovation villa Vaud | Août 2025",
    //utm, slug, abVariant, clientId, etc.
  };

  // const handleSubmit = (payload) => {
  //console.log("FORM PAYLOAD", payload);
  // };

  const handleSubmit = () => {};
  return (
    <main className="w-screen">
      <GetURLParamsWrapper />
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
        <h1>
          Transformez votre salle de bains en un espace moderne et fonctionnel,
          dans les délais et le budget convenus, sans stress ni mauvaises
          surprises.
        </h1>
        <p>
          Nous garantissons un devis précis et adapté à votre projet sous 72
          heures
        </p>
        <small className="-translate-y-2.5">*Rapide et sans engagement</small>
        <h2>
          + 10 ans d’expérience | Ingénieurs, architectes et direction de
          travaux
        </h2>
        <ContactForm data={data} onSubmit={handleSubmit} />
      </BgSection>

      <BgSection
        id="renovations-phares"
        bg="sdb-light.mp4"
        overlayclassName="opacity-30 lg:opacity-80"
        type="video"
        preload="none"
        delay={300}
      >
        <h1>
          Nos transformations <span className="italic">phares</span>
        </h1>
        <p className="golden-b-l">
          <span className="font-medium">1. Rénovation complète</span>
        </p>
        <p>
          Démontage, nouvelle plomberie, carrelage et installation de douche ou
          baignoire
        </p>
        <p className="golden-b-l">
          <span className="font-medium">
            2. Création de douches à l’italienne
          </span>
        </p>
        <p>Accessibles, modernes et faciles à entretenir</p>
        <p className="golden-b-l">
          <span className="font-medium">3. Béton ciré</span>
        </p>
        <p>Pour un style contemporain et une surface facile d’entretien</p>

        <p className="golden-b-l">
          <span className="font-medium">
            4. Installation de baignoires indépendantes
          </span>
        </p>
        <p>Pour une ambiance unique</p>
        <p className="golden-b-l">
          <span className="font-medium">
            5. Aménagement de vanités sur mesure
          </span>
        </p>
        <p>Éclairage intégré, miroirs architecturaux et rangements discrets</p>
        <p className="golden-b-l">
          <span className="font-medium">6. Matériaux nobles</span>
        </p>
        <p>Pour donner une nouvelle vie à l'ancien</p>
        <p className="golden-b-l">
          <span className="font-medium">7. Transformation fonctionnelle</span>
        </p>
        <p>Espaces optimisés pour l’ergonomie et la circulation</p>
        <div className="flex flex-col gap-2 md:flex-row">
          <CTA type="Appel" href="tel:0796589638">
            Appeler le 079 658 96 38
          </CTA>
        </div>
      </BgSection>

      <BgSection id="experts-sdb">
        <h1>Experts en rénovation de salle de bains</h1>
        <p>
          Que vous souhaitiez une salle de bains moderne et épurée ou
          traditionnelle avec boiseries, nous la concevons sur mesure.
        </p>
        <br />
        <h1>Spécialistes de l'arc lémanique</h1>
        <p>Lausanne, Vevey, Rolle, Morges ...</p>
        <p>
          Nous possédons une expertise approfondie des normes de rénovation
          locales spécifiques au canton de Vaud.
        </p>
        <br />
        <h1>Une expertise complète et des prestataires certifiés</h1>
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

      <BgSection
        id="notre-methode"
        bg="HH.webp"
        overlayclassName="opacity-30 lg:opacity-60"
        type="image"
        delay={400}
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
        <div className="flex flex-col gap-2 md:flex-row">
          <CTA type="Appel" href="tel:0796589638">
            Appeler le 079 658 96 38
          </CTA>
        </div>
      </BgSection>

      <div className="px-8 pb-8 lg:px-24 overflow-x-hidden">
        <h1 className="mt-12 transform translate-y-8 lg:tranform lg:translate-y-0">
          Ce qu'ils en disent
        </h1>
        <ReviewCarousel />
      </div>

      <BgSection>
        <h1 id="devis">Décrivez nous votre projet</h1>
        <ContactForm data={data} onSubmit={handleSubmit} />
      </BgSection>

      <BgSection>
        <h1 id="nous-appeler">Pas encore le moment pour un devis ?</h1>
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
