"use client";

import { useEffect } from "react";
import { getLocalStorage } from "./getLocalStorage";

export default function SubmitOfflineConversion() {
  useEffect(() => {
    if (typeof window.Cookiebot === "undefined") return;

    const { marketing, statistics } = window.Cookiebot.consent;

    if (!marketing || !statistics) {
      getLocalStorage();
    }
  }, []);

  return null;
}
