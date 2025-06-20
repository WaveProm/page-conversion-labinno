"use client";

import BgSection from "@/components/BgSection";
import { useIntersectionObserver } from "@/components/hooks/useIO";
import { useEffect } from "react";
import { tracker } from "@/lib/tracker";

export default function Merci() {
  useIntersectionObserver();

  useEffect(() => {
    if (tracker) {
      const url = `${window.location.origin}${window.location.pathname}`;
      tracker.signare("rendez-vous booké", { page: url });
    }
  }, []);

  return (
    <main>
      <BgSection
        bg="/lake-city.mp4"
        type="video"
        overlayOpacityLg={0.6}
        overlayOpacitySm={0.3}
        className="mb-0"
      >
        <h1 className="mb-8">Merci, vous avez presque terminé.</h1>

        <div className="space-y-10">
          <div>
            <h2 className="mb-2">Première étape :</h2>
            <p>
              Répondez "OK" au mail de confirmation que vous allez recevoir. (Si
              vous ne le trouvez pas, regardez dans le dossier courrier
              indésirable/spam de votre boîte e-mail.)
            </p>
          </div>

          <div>
            <h2 className="mb-2">Deuxième étape :</h2>
            <p>
              Ajoutez votre rendez-vous à votre calendrier à l'aide du lien dans
              votre mail de confirmation.
            </p>
          </div>

          <div>
            <h2 className="mb-2">Troisième étape :</h2>
            <p>
              Suivez LABINNO sur{" "}
              <a
                href="https://www.linkedin.com/company/labinno"
                target="_blank"
                rel="noopener noreferrer"
                className="relative text-[#d2ba86] no-underline after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#d2ba86] after:transition-all after:duration-300 hover:after:w-full"
              >
                LinkedIn
              </a>
              {", "}
              <a
                href="https://www.instagram.com/lab_inno/"
                target="_blank"
                rel="noopener noreferrer"
                className="relative text-[#d2ba86] no-underline after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#d2ba86] after:transition-all after:duration-300 hover:after:w-full"
              >
                Instagram
              </a>
              {" et "}
              <a
                href="https://www.facebook.com/people/LABINNO/61572885830955/#"
                target="_blank"
                rel="noopener noreferrer"
                className="relative text-[#d2ba86] no-underline after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#d2ba86] after:transition-all after:duration-300 hover:after:w-full"
              >
                Facebook
              </a>
              .
            </p>
          </div>
        </div>
      </BgSection>
    </main>
  );
}
