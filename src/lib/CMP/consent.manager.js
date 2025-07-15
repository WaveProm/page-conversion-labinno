import { CONSENT_KEYS } from "@/lib/CMP/consent.config";

export const setGtagConsent = async (stateOrAction) => {
  const route = "/api/v1.0/contract";
  if (typeof window.gtag !== "function") return;

  const payload =
    typeof stateOrAction === "string"
      ? Object.fromEntries(CONSENT_KEYS.map((k) => [k, stateOrAction]))
      : stateOrAction;

  window.gtag("consent", "update", payload);

  await fetch(route, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ consent_scope: payload }),
  });
};
