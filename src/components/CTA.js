"use client";

const CTA = ({ type, href, children, className = "" }) => {
  const onClick = () =>
    type === "Réservation"
      ? document
          .getElementById("reservation")
          ?.scrollIntoView({ behavior: "smooth" })
      : type === "Appel" && href && (window.location.href = href);
  return (
    <button
      onClick={onClick}
      className={`
          inline-block
          px-[clamp(1rem,5vw,1.5rem)]
          py-[clamp(0.75rem,2vw,1.25rem)]
          my-2
          text-base
          bg-[#d2ba86]
          text-white
          border border-transparent
          transition-all duration-500 ease-in-out
          hover:bg-white hover:text-gray-500 hover:border-[#f3f3f3]
          ${className}
        `}
    >
      {children}
    </button>
  );
};

export default CTA;
