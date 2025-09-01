export default function Steps() {
  return (
    <section className="w-full h-auto flex flex-col justify-start lg:justify-center lg:h-1/2 lg:min-h-1/2 lg:mb-0 md:pb-12 bg-[#F6F9FC]">
      <div
        className="
            relative
            flex flex-col
            gap-4
            z-10
            h-auto 
            p-8 pt-12 lg:px-24
          text-gray-500
            w-full"
      >
        <h1>Les 4 étapes de votre rénovation :</h1>
        <ul className="font-medium flex flex-col gap-8 lg:flex-row lg:gap-22">
          <li>
            <span className="text-2xl text-green-500">1 </span>
            <br />
            Demandez votre devis
          </li>
          <li>
            <span className="text-2xl text-green-500">2 </span>
            <br />
            Nous établissons un plan clair
          </li>
          <li>
            <span className="text-2xl text-green-500">3 </span>
            <br />
            Nous réalisons vos rénovations
          </li>
          <li>
            <span className="text-2xl text-green-500">4 </span>
            <br />
            Profitez d’un résultat d’exception
          </li>
        </ul>
      </div>
    </section>
  );
}
