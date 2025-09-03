export default function Fournisseurs({ fournisseurs = [] }) {
  return (
    <div className="flex flex-wrap lg:flex-nowrap gap-8 lg:gap-12 justify-center my-6">
      {" "}
      {fournisseurs.map((f, i) => (
        <img
          key={i}
          className="block shrink-0 h-10 md:h-14 w-auto"
          src={f.src}
          alt={f.alt}
        />
      ))}{" "}
    </div>
  );
}
