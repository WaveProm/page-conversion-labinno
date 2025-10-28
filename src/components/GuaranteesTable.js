export default function GuaranteesTable() {
  const items = [
    "Respect du budget garanti",
    "Respect des délais garanti",
    "Transparence des coûts",
    "Matériaux de qualité",
    "Suivi de chantier en temps réel",
    "Contrôle qualité permanent",
    "Gestion des intervenants",
    "Conformité",
    "Sécurité",
    "Coordination architectes & ingénieurs",
    "Service après-vente",
  ];

  return (
    <div
      className="
    w-full max-w-2xl rounded-lg 
    p-[1px] bg-gradient-to-br from-emerald-500/80 via-emerald-500/80 to-neutral-900
    shadow-[0_13px_27px_-5px_rgba(50,50,93,0.65),_0_8px_16px_-8px_rgba(0,0,0,0.7)]"
    >
      <div className="bg-neutral-900 rounded-lg p-2">
        <table
          className="w-full text-left text-sm text-gray-200 font-extralight border-separate"
          style={{ borderSpacing: "0 2px" }} //important
        >
          <tbody>
            {items.map((txt, index) => {
              const pill = index % 2 === 0;
              return (
                <tr key={index}>
                  {/* Colonne copy */}
                  <td
                    className={[
                      "px-4 py-1.5 align-middle",
                      pill ? "bg-neutral-800 rounded-l-md" : "bg-transparent",
                    ].join(" ")}
                  >
                    {txt}
                  </td>

                  {/* Colonne check */}
                  <td
                    className={[
                      "px-4 py-1.5 align-middle text-right",
                      pill ? "bg-neutral-800 rounded-r-md" : "bg-transparent",
                    ].join(" ")}
                  >
                    <span className="inline-flex h-4.5 w-4.5 items-center justify-center rounded-full bg-emerald-500/10 ring-1 ring-emerald-400/30">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        className="h-3 w-3 text-emerald-400"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
