import { useEffect } from "react";

export function useIntersectionObserver() {
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const children = entry.target.querySelectorAll(".fade-child");
          const total = children.length;

          const isIn = entry.isIntersecting;
          const currentScrollY = window.scrollY;
          const scrollingUp = currentScrollY < lastScrollY;
          lastScrollY = currentScrollY;

          children.forEach((child, i) => {
            child.classList.remove("fade-in", "fade-out");
            void child.offsetWidth;

            const delay =
              isIn && scrollingUp
                ? (total - 1 - i) * 100
                : i * 100;

            child.classList.add(isIn ? "fade-in" : "fade-out");
            child.style.setProperty("--delay", `${delay}ms`);
          });
        });
      },
      { threshold: 0.3 }
    );

    const targets = document.querySelectorAll(".section-content");
    targets.forEach((el) => observer.observe(el));

    return () => {
      targets.forEach((el) => observer.unobserve(el));
    };
  }, []);
}
