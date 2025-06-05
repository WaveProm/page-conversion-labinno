import { useEffect } from "react";

export default function useParallax() {
  useEffect(() => {
    let ticking = false;

    const parse = (el) => {
      const config = {};
      const dataset = el.dataset.parallax;
      if (!dataset) return config;
      const pairs = dataset.split(";");
      for (let i = 0; i < pairs.length; i++) {
        const [k, v] = pairs[i].split(":");
        if (v !== undefined) {
          config[k.trim()] = isNaN(v) ? v.trim() : parseFloat(v);
        }
      }
      return config;
    };

    const updateParallax = () => {
      const items = document.querySelectorAll("[data-parallax]");
      const vh = window.innerHeight;

      items.forEach((item) => {
        const { axis = "y", inertia = 0.12 } = parse(item);
        const rect = item.getBoundingClientRect();
        const offset = (rect.top - vh / 2) * inertia;

        const x = axis === "x" ? offset : 0;
        const y = axis === "y" ? offset : 0;

        item.style.willChange = "transform";
        item.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateParallax);
      }
    };

    window.addEventListener("scroll", onScroll);
    updateParallax();
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
}
