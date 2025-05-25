export default function CTA({ onClick, children, className = "" }) {
  return (
    <button
      onClick={onClick}
      className={`
    px-[clamp(1rem,5vw,1.5rem)]
    py-[clamp(0.75rem,2vw,1.25rem)]
    text-base
    bg-[#d2ba86]
    text-white
    border border-transparent
    cursor-pointer
    transition-all duration-500 ease-in-out
    hover:bg-white hover:text-black hover:border-[#f3f3f3]
    ${className}
  `}
    >
      {children}
    </button>
  );
}
