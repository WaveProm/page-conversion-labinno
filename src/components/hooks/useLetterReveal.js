import { useEffect } from "react";

export function useLetterReveal() {
  useEffect(() => {
    const targets = document.querySelectorAll('[data-reveal="letters"]');

    targets.forEach((el) => {
      const text = el.textContent || "";
      el.textContent = "";

      const spans = [];

      text.split("").forEach((char) => {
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
        span.style.transition = `opacity 0.2s ease-out`;
        spans.push(span);
        el.appendChild(span);
      });

      let hasPlayed = false;

      const revealWithRAF = () => {
        let index = 0;
        const total = spans.length;

        const step = () => {
          const progress = index / total;
          const eased = 1 - Math.pow(1 - progress, 4); // power4.out
          const lettersThisFrame = Math.ceil(1 + eased * 4); // entre 1 et 5

          for (let i = 0; i < lettersThisFrame && index < total; i++) {
            spans[index].style.opacity = "1";
            index++;
          }

          if (index < total) {
            requestAnimationFrame(step);
          }
        };

        requestAnimationFrame(step);
      };

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && !hasPlayed) {
            hasPlayed = true;
            revealWithRAF();
          }
        },
        { threshold: 0.3 }
      );

      observer.observe(el);
    });
  }, []);
}
