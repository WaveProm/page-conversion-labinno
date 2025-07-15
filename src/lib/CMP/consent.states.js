"use strict";

import { useState } from "react";
import { CONSENT_KEYS } from "@/lib/CMP/consent.config";
import { setPreferences, updatePreferences } from "@/lib/CMP/consent.cp.cookie";
import { normalizeConsentValue } from "@/lib/CMP/consent.normalizer";

/**
 * @param {{ ad_storage: string, analytics_storage: string }}  consent
 * @returns {'G100'|'G110'|'G101'|'G111'}
 */

const getGCS = (consent) => {
  const ad_Bit = consent.ad_storage === "granted" ? "1" : "0";
  const an_Bit = consent.analytics_storage === "granted" ? "1" : "0";
  return `G1${ad_Bit}${an_Bit}`;
};

const pushDataLayer = (consent) => {
  if (typeof window === "undefined") return;
  (window.dataLayer ||= []).push({
    event: "debug_consent",
    gcs: getGCS(consent),
  });
};

const buildConsentObject = (value) =>
  Object.fromEntries(
    CONSENT_KEYS.map((key) => [key, normalizeConsentValue(value)])
  );

export const useConsentState = (init = "denied") => {
  const defaultState = buildConsentObject(init);
  const storedConsent = setPreferences(defaultState) || defaultState;
  const [consent, setConsent] = useState(storedConsent);

  const updateConsent = (patch) => {
    updatePreferences(patch);
    setConsent((prev) => {
      const next = { ...prev, ...patch };
      pushDataLayer(next);
      return next;
    });
  };

  const setConsentValues = (value) => updateConsent(buildConsentObject(value));

  const setSingleConsentValue = (key, value) =>
    updateConsent({ [key]: normalizeConsentValue(value) });

  return { consent, setConsentValues, setSingleConsentValue };
};
