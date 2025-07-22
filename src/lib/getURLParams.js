"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";

/**
 * @param {Object} props
 * @param {string[]} props.keys
 * @param {(data Record<string, string>) => void} props.onParams
 */

export default function GetURLParams({ keys = [], onParams }) {
  const searchParams = useSearchParams();

  useEffect(() => {
    const data = {};

    keys.forEach((key) => {
      const value = searchParams.get(key);
      if (value !== null) {
        data[key] = value;
      }
    });

    if (Object.keys(data).length > 0 && typeof onParams === "function") {
      onParams(data);
    }
  }, [searchParams, keys, onParams]);

  return null;
}
