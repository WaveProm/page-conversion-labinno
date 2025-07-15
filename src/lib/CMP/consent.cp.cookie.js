import { normalizeConsentValue } from "@/lib/CMP/consent.normalizer";

const COOKIE_NAME = "_cp";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 180;

const getCookie = () => {
  const raw = document.cookie
    .split("; ")
    .find((cookie) => cookie.startsWith(`${COOKIE_NAME}=`));
  return raw ? raw.split("=")[1] : null;
};

const cleanConsentObject = (obj) =>
  Object.fromEntries(
    Object.entries(obj).map(([key, value]) => [
      key,
      normalizeConsentValue(value),
    ])
  );

const writeConsentCookie = (dataObj) => {
  const encoded = encodeURIComponent(JSON.stringify(dataObj));
  document.cookie = `${COOKIE_NAME}=${encoded}; path=/; max-age=${COOKIE_MAX_AGE}; SameSite=Lax; Secure`;
};

const readConsentCookie = () => {
  const valueMatch = getCookie();
  return valueMatch ? JSON.parse(decodeURIComponent(valueMatch)) : null;
};

export const setPreferences = (defaultConsent = {}) => {
  if (typeof document === "undefined") return null;

  const stored = readConsentCookie();
  if (stored) return cleanConsentObject(stored);

  const initial = cleanConsentObject(defaultConsent);
  writeConsentCookie(initial);
  return initial;
};

export const updatePreferences = (consentPatch = {}) => {
  if (typeof document === "undefined") return;

  const stored = readConsentCookie();
  const currentConsent = stored || {};
  const merged = { ...currentConsent, ...consentPatch };
  const cleaned = cleanConsentObject(merged);
  writeConsentCookie(cleaned);
};
