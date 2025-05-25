import BgSection from "../components/BgSection";
import CTA from "../components/CTA";
import CAL from "../components/CAL";

export default function Main() {
  return (
    <main className="w-screen">
      <BgSection
        bg="labinno-hero.mp4"
        overlayOpacity={0.66}
        type="video"
        className="text-white"
      >
        <div>
          <h1 className="text-4xl font-bold">Élevez vos standards</h1>
          <p className="mt-4">
            Une rénovation pensée pour durer, pilotée avec précision.
          </p>
          <p>
            Contrary to popular belief, Lorem Ipsum is not simply random text.
            It has roots in a piece of classical Latin literature from 45 BC,
            making it over 2000 years old. Richard McClintock, a Latin professor
            at Hampden-Sydney College in Virginia, looked up one of the more
            obscure Latin words, consectetur, from a Lorem Ipsum passage, and
            going through the cites of the word in classical literature,
            discovered the undoubtable source. Lorem Ipsum comes from sections
            1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes
            of Good and Evil) by Cicero, written in 45 BC. This book is a
            treatise on the theory of ethics, very popular during the
            Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit
            amet..", comes from a line in section 1.10.32. The standard chunk of
            Lorem Ipsum used since the 1500s is reproduced below for those
            interested. Sections 1.10.32 and 1.10.33 from "de Finibus Bonorum et
            Malorum" by Cicero are also reproduced in their exact original form,
            accompanied by English versions from the 1914 translation by H.
            Rackham.
          </p>
          <div className="flex flex-row gap-2 my-4">
            <CTA>Obtenez un devis offert</CTA>
            <CTA>Appelez directement</CTA>
          </div>
        </div>
      </BgSection>
      <BgSection
        bg="lake-geneva.mp4"
        overlayOpacity={0.66}
        type="video"
        className="text-white"
      >
        <div>
          <h1 className="text-4xl font-bold">Élevez vos standards</h1>
          <p className="mt-4">
            Une rénovation pensée pour durer, pilotée avec précision.
          </p>
          <p>
            Contrary to popular belief, Lorem Ipsum is not simply random text.
            It has roots in a piece of classical Latin literature from 45 BC,
            making it over 2000 years old. Richard McClintock, a Latin professor
            at Hampden-Sydney College in Virginia, looked up one of the more
            obscure Latin words, consectetur, from a Lorem Ipsum passage, and
            going through the cites of the word in classical literature,
            discovered the undoubtable source. Lorem Ipsum comes from sections
            1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes
            of Good and Evil) by Cicero, written in 45 BC. This book is a
            treatise on the theory of ethics, very popular during the
            Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit
            amet..", comes from a line in section 1.10.32. The standard chunk of
            Lorem Ipsum used since the 1500s is reproduced below for those
            interested. Sections 1.10.32 and 1.10.33 from "de Finibus Bonorum et
            Malorum" by Cicero are also reproduced in their exact original form,
            accompanied by English versions from the 1914 translation by H.
            Rackham.
          </p>
          <div className="flex flex-row gap-2 my-4">
            <CTA>Obtenez un devis offert</CTA>
            <CTA>Appelez directement</CTA>
          </div>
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
          <h1 className="text-4xl font-bold">Élevez vos standards</h1>

          <p className="pl-4 border-l-4 border-[#b7985d] text-sm italic lg:text-white/90 mt-4">
            Contrary to popular belief, Lorem Ipsum is not simply random text.
            It has roots in a piece of classical Latin literature from 45 BC,
            making it over 2000 years old. Richard McClintock, a Latin professor
            at Hampden-Sydney College in Virginia, looked up one of the more...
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
        className="text-white"
      >
        <div>
          <h1 className="text-4xl font-bold">Élevez vos standards</h1>

          <p className="text-black mt-4">
            Contrary to popular belief, Lorem Ipsum is not simply random text.
            It has roots in a piece of classical Latin literature from 45 BC,
            making it over 2000 years old. Richard McClintock, a Latin professor
            at Hampden-Sydney College in Virginia, looked up one of the more...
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
          <h1 className="text-4xl font-bold">Passez à l'action. Aujourd'hui ou demain.</h1>

          <p>
            Contrary to popular belief, Lorem Ipsum is not simply random text.
            It has roots in a piece of classical Latin literature from 45 BC,
            making it over 2000 years old. Richard McClintock, a Latin professor
            at Hampden-Sydney College in Virginia, looked up one of the more...
          </p>

          <div className="flex flex-row gap-2 my-4">
            <CTA>Obtenez un devis offert</CTA>
            <CTA>Appelez directement</CTA>
          </div>
        </div>
      </BgSection>
      <CAL />
    </main>
  );
}
