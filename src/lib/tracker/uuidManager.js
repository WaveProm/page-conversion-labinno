import { v4 as uuidv4 } from "uuid";

const COOKIE_NAME = "UUID";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export function getOrCreateUUID() {
  if (typeof document === "undefined") return null;

  const match = document.cookie.match(
    new RegExp(`(^| )${COOKIE_NAME}=([^;]+)`)
  );
  if (match) return match[2];

  const uuid = uuidv4();
  document.cookie = `${COOKIE_NAME}=${uuid}; path=/; max-age=${COOKIE_MAX_AGE}; SameSite=Lax`;
  return uuid;
}
