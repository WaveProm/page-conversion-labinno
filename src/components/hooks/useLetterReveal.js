import { useEffect } from "react";

export function useLetterReveal() {
  useEffect(() => {
    const targets = document.querySelectorAll('[data-reveal="letters"]');

    targets.forEach((el) => {
      const text = el.textContent || "";
      el.textContent = "";

      text.split("").forEach((char, index) => {
        if (char === " ") {
          el.appendChild(document.createTextNode(" "));
          return;
        }

        const span = document.createElement("span");
        span.textContent = char;
        span.style.opacity = "0";
        span.style.display = "inline";
        span.style.position = "relative";
        span.style.willChange = "opacity";
        span.style.transition = `opacity 0.2s ease ${index * 0.01}s`;
        el.appendChild(span);
      });

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            const spans = el.querySelectorAll("span");
            spans.forEach((span) => {
              span.style.opacity = "1";
            });
          }
        },
        { threshold: 0.3 }
      );

      observer.observe(el);
    });
  }, []);
}
