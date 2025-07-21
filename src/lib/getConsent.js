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


"use client";

export const injectAfterDOM = () => {
  if (typeof window === "undefined") return;

  const consent = window.Cookiebot?.consent;
  if (!consent) return;

  if (!consent.marketing || !consent.statistics) {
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
  }
};      this.signalConsentReady = function() {
            setTimeout((function() {
                var event = document.createEvent("Event");
                event.initEvent("CookiebotOnConsentReady", !0, !0),
                window.dispatchEvent(event),
                event = document.createEvent("Event"),
                event.initEvent("CookieConsentOnConsentReady", !0, !0),
                window.dispatchEvent(event)
            }
            ), 1)
        }
        ,
        this.init()
    }
 */
