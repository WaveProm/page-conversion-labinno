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
          italic
          inline-block
          px-[clamp(1rem,5vw,1.5rem)]
          py-[clamp(0.75rem,2vw,1.25rem)]
          my-2
          text-base
          rounded-[2px]
          bg-[#78FAAE]
          shadow-[0_6px_12px_rgba(0,0,0,0.10),0_0_0_1px_rgba(0,0,0,0.05)]
          text-gray-600        
          transition-all duration-500 ease-in-out
        hover:text-white
          ${className}
        `}
    >
      {children}
    </button>
  );
};

export default CTA;
