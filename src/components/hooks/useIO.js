import { useEffect } from "react";

export function useIntersectionObserver() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.isIntersecting
            ? entry.target.classList.add("visible")
            : entry.target.classList.remove("visible");
        });
      },
      { threshold: 0.5 }
    );

    const targets = document.querySelectorAll(".section-content");
    targets.forEach((el) => observer.observe(el));

    return () => {
      targets.forEach((el) => observer.unobserve(el));
    };
  }, []);
}
