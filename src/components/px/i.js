"use client";

import { useState, useEffect } from "react";
import { useConsent } from "@/lib/CMP/ui.consent.context";

const I = () => {
  const { consent } = useConsent();
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    const renderPixel = consent.analytics_storage !== "granted";
    setShouldRender(renderPixel);

    /**
    *     console.log(
      `[PixelI] analytics_storage = ${consent.analytics_storage} → ${
        renderPixel ? "pixel rendered" : "pixel removed"
      }`
    );
    */
   
  }, [consent.analytics_storage]);

  if (!shouldRender) {
    return null;
  }

  return (
    <img
      src="https://tm69.sandbox-hybrid.tech/i.gif?e=s_rdv"
      width="1"
      height="1"
      style={{ display: "none" }}
      alt=""
    />
  );
};
export default I;
