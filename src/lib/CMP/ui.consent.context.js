"use client";

import { createContext, useContext } from "react";
import { useConsentState } from "@/lib/CMP/consent.states";

const ConsentContext = createContext(null);

export const ConsentProvider = ({ children }) => {
  const consentState = useConsentState();
  return (
    <ConsentContext.Provider value={consentState}>
      {children}
    </ConsentContext.Provider>
  );
};

export const useConsent = () => {
  const ctx = useContext(ConsentContext);
  return ctx;
};
