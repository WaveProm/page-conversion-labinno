"use client";

import BgSection from "@/components/BgSection";
import IOClient from "@/components/IO.client";
//import { injectBasedOnConsent } from "@/lib/getConsent";
import { injectAfterDOM } from "@/lib/getConsent";
import { useEffect } from "react";

const Page = () => {
  injectAfterDOM();
  /**
   *   useEffect(() => {
    injectBasedOnConsent();
  }, []);
  */
  return (
    <main>
      <IOClient />
      <BgSection
        bg="/lake-city.webm"
        type="video"
        overlayclassName="opacity-30 lg:opacity-60"
        preload="auto"
      >
        <h1>Merci, vous avez presque terminé.</h1>

        <h2>Première étape :</h2>
        <p>
          Répondez "OK" au mail de confirmation que vous allez recevoir. (Si
          vous ne le trouvez pas, regardez dans le dossier courrier
          indésirable/spam de votre boîte e-mail.)
        </p>

        <h2>Deuxième étape :</h2>
        <p>
          Ajoutez votre rendez-vous à votre calendrier à l'aide du lien dans
          votre mail de confirmation.
        </p>

        <h2>Troisième étape :</h2>
        <p>
          Suivez LABINNO sur{" "}
          <a
            href="https://www.linkedin.com/company/labinno"
            target="_blank"
            rel="noopener"
            className="link-underline"
          >
            LinkedIn
          </a>
          {", "}
          <a
            href="https://www.instagram.com/lab_inno/"
            target="_blank"
            rel="noopener"
            className="link-underline"
          >
            Instagram
          </a>
          {" et "}
          <a
            href="https://www.facebook.com/people/LABINNO/61572885830955/#"
            target="_blank"
            rel="noopener"
            className="link-underline"
          >
            Facebook
          </a>
          .
        </p>
      </BgSection>
    </main>
  );
};

export default Page;
