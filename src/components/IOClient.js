// components/IOClient.js
"use client";
import { useIntersectionObserver } from "@/components/hooks/useIO";

export default function IOClient() {
  useIntersectionObserver();
  return null; // Ce composant n’affiche rien, il gère juste l’effet
}
