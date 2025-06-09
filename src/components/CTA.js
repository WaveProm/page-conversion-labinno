"use client";
import { tracker } from "@/lib/tracker";

export default function CTA({
  href,
  onClick,
  type,
  label,
  children,
  className = "",
}) {
  const Component = href ? "a" : "button";

  const handleClick = (e) => {
    if (type && label) {
      const page = `${window.location.origin}${window.location.pathname}`;
      tracker.signare("CTA cliqué", { type, label, page });
    }

    if (onClick) {
      onClick(e);
    }
  };

  return (
    <Component
      href={href}
      onClick={handleClick}
      {...(Component === "button" ? { type: "button" } : {})}
      className={`
        inline-block
        px-[clamp(1rem,5vw,1.5rem)]
        py-[clamp(0.75rem,2vw,1.25rem)]
        text-base
        bg-[#d2ba86]
        text-white
        border border-transparent
        cursor-pointer
        transition-all duration-500 ease-in-out
        hover:bg-white hover:text-gray-400 hover:border-[#f3f3f3]
        ${className}
      `}
    >
      {children}
    </Component>
  );
}
