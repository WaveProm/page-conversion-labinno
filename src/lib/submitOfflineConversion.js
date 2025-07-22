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
        if (attempts < maxAttempts) timeout = setTimeout(trySubmit, 100);
        return;
      }

      const { marketing, statistics } = window.Cookiebot.consent;
      if (!marketing || !statistics) getLocalStorage();
    };

    trySubmit();

    return () => clearTimeout(timeout);
  }, []);

  return null;
}
