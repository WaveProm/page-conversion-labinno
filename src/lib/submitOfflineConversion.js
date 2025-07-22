"use client";

import { useEffect } from "react";
import { getLocalStorage } from "./getLocalStorage";

export default function SubmitOfflineConversion() {
  useEffect(() => {
    let attempts = 0;
    const maxAttempts = 20;
    let timeout;

    const trySubmit = () => {
      if (typeof window.Cookiebot === "undefined") {
        attempts++;
        console.log(`[Cookiebot] Not ready (attempt ${attempts})`);

        if (attempts < maxAttempts) {
          timeout = setTimeout(trySubmit, 100);
        } else {
          console.warn("[Cookiebot] Max attempts reached. Aborting.");
        }
        return;
      }

      console.log(`[Cookiebot] Ready at attempt ${attempts}`);
      const { marketing, statistics } = window.Cookiebot.consent;
      if (!marketing || !statistics) {
        console.log(
          "[Cookiebot] Consent refused. Triggering fallback tracking."
        );
        getLocalStorage();
      } else {
        console.log("[Cookiebot] Consent granted. No tracking needed.");
      }
    };

    trySubmit();

    return () => clearTimeout(timeout);
  }, []);

  return null;
}
