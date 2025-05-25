export default function CTA({ onClick, children, className = "" }) {
  return (
    <button
      onClick={onClick}
      className={`
        px-[clamp(1rem,5vw,1.5rem)]
        py-[clamp(0.75rem,2vw,1.25rem)]
        text-base
        bg-[#b7985d]
        text-white border-none cursor-pointer
        transition-all duration-500 ease-in-out
        hover:bg-[#eaeaea] hover:text-black
        ${className}
      `}
    >
      {children}
    </button>
  );
}
