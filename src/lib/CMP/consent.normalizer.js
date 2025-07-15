/**
 * @param{boolean | string} value
 * @returns {"granted" | "denied"}
 */

export const normalizeConsentValue = (value) =>
  value === true || value === "granted" ? "granted" : "denied";
