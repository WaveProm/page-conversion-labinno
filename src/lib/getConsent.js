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
