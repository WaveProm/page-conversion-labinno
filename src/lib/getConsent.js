/**
 * export const injectBasedOnConsent = () => {
  if (typeof window === "undefined") return;
  if (
    !window.Cookiebot.consent.marketing ||
    !window.Cookiebot.consent.statistics
  ) {
    const slotId = "s_rdv";
    const img = document.createElement("img");
    img.src = `https://umai.labinno-construction.ch/i.gif?e=${slotId}`;
    img.width = 0;
    img.height = 0;
    img.style.display = "none";
    img.alt = "";
    document.body.appendChild(img);
    console.log("success");
  }
};
 */

"use client";

export const injectAfterDOM = () => {
  if (typeof window === "undefined") return;

  document.readyState === "loading"
    ? document.addEventListener("DOMContentLoaded", inject)
    : inject();

  function inject() {
    const img = document.createElement("img");
    img.src = "https://example.com/pixel.gif";
    img.width = 1;
    img.height = 1;
    img.style.display = "none";
    img.alt = "";
    document.body.appendChild(img);
    console.log("Pixel injected");
  }
};
