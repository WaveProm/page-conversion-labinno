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
        bg="/wooden.mp4"
        type="video"
        overlayOpacity={0.6}
        className="mb-0"
      >
        <h1 className="mb-8">Merci, vous avez presque terminé.</h1>

        <div className="space-y-10">
          <div>
            <h2 className="mb-2">Première étape :</h2>
            <p>
              Répondez <strong>[OK]</strong> au mail de confirmation que vous
              allez recevoir. Si vous ne le trouvez pas, regardez dans le
              dossier <strong>courrier indésirable / spam</strong> de votre
              boîte e-mail.
            </p>
          </div>

          <div>
            <h2 className="mb-2">Deuxième étape :</h2>
            <p className="mb-4">
              Confirmez votre rendez-vous en cliquant sur le bouton encadré en
              rouge.
            </p>
          </div>
        </div>
      </BgSection>
    </main>
  );
}
