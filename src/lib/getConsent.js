"use client";

import { useEffect } from "react";

export const Slot = ({ slotId }) => {
  useEffect(() => {
    const el = document.getElementById(`px-slot--${slotId}`);
    if (!el) return;

    const inject = () => {
      const pending = window.pendingPixels ?? [];
      const shouldInject = pending.some((p) => p.slotId === slotId);
      if (!shouldInject) return;

      const img = document.createElement("img");
      img.src = `https://umai.labinno-construction.ch/i.gif?e=${slotId}`;
      img.width = 0;
      img.height = 0;
      img.style.display = "none";
      img.alt = "";
      el.appendChild(img);
    };
    inject();
    window.addEventListener("pixel:pending", inject);
    return () => {
      window.removeEventListener("pixel:pending", inject);
    };
  }, [slotId]);

  return <div id={`px-slot--${slotId}`} />;
};

export const logCookieConsent = () => {
  const logConsent = (origin = "Cookiebot") => {
    const consent = window.Cookiebot?.consent;

    if (!consent) {
      return;
    }

    if (!consent.marketing && !consent.statistics) {
      window.pendingPixels ??= [];
      window.pendingPixels.push({ slotId: "s_rdv" });
      window.dispatchEvent(new CustomEvent("pixel:pending"));
    }
  };

  window.addEventListener("CookiebotOnLoad", () => logConsent("OnLoad"));

  if (window.Cookiebot?.consent) {
    setTimeout(() => logConsent("Immediate"), 300);
  }
};
