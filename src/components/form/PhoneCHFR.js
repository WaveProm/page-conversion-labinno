"use client";
import { useId, useMemo, useState, useEffect } from "react";

const COUNTRIES = [
  // placeholder = exemple de numéro national (sans 0, sans +)
  {
    code: "CH",
    label: "🇨🇭",
    dial: "+41",
    max: 9,
    fmt: "CH",
    placeholder: "76 123 45 67",
  },
  {
    code: "FR",
    label: "🇫🇷",
    dial: "+33",
    max: 9,
    fmt: "FR",
    placeholder: "6 12 34 56 78",
  },
];

function formatNational(raw, fmt) {
  const d = raw.replace(/\D/g, "");
  if (fmt === "FR") {
    return d
      .replace(
        /^(\d{1})(\d{0,2})(\d{0,2})(\d{0,2})(\d{0,2}).*/,
        (_m, a, b, c, e, f) => [a, b, c, e, f].filter(Boolean).join(" ")
      )
      .trim();
  }
  // CH : 2-3-2-2
  return d
    .replace(/^(\d{0,2})(\d{0,3})(\d{0,2})(\d{0,2}).*/, (_m, a, b, c, e) =>
      [a, b, c, e].filter(Boolean).join(" ")
    )
    .trim();
}

export default function PhoneInputCHFR({
  defaultCountry = "CH",
  value, // E.164 optionnelle (+41...)
  onChange, // (e164, meta) => void
  id,
  disabled = false,
  required = false,
  name = "phone",
  className = "",
}) {
  const generatedId = useId();
  const inputId = id || generatedId;

  const [country, setCountry] = useState(
    COUNTRIES.find((c) => value?.startsWith(c.dial))?.code || defaultCountry
  );
  const [national, setNational] = useState("");

  // hydrate depuis E.164 externe
  useEffect(() => {
    if (!value) return;
    const c = COUNTRIES.find((c) => value.startsWith(c.dial));
    if (!c) return;
    setCountry(c.code);
    const nsn = value.slice(c.dial.length).replace(/\D/g, "").slice(0, c.max);
    setNational(nsn);
  }, [value]);

  const current = useMemo(
    () => COUNTRIES.find((c) => c.code === country),
    [country]
  );
  const display = formatNational(national, current.fmt);
  const e164 = current.dial + national;

  useEffect(() => {
    onChange?.(e164, { country: current.code, dial: current.dial, national });
  }, [country, national]);

  function handleCountryChange(e) {
    const next = e.target.value;
    setCountry(next);
  }

  function handleInputChange(e) {
    let d = e.target.value.replace(/\D/g, "");
    if (d.startsWith("0")) d = d.slice(1);
    d = d.slice(0, current.max);
    setNational(d);
  }

  return (
    <div className={`flex items-center ${className}`}>
      <label htmlFor={inputId} className="sr-only">
        Téléphone
      </label>

      <div className="flex w-full items-center bg-white rounded-[4px] overflow-hidden border border-gray-200">
        {/* Bloc indicatif */}
        <div className="flex items-center gap-2 px-3 py-2 mr-2 bg-gray-100 border-r border-gray-200">
          <select
            value={country}
            onChange={handleCountryChange}
            disabled={disabled}
            aria-label="Indicatif"
            className="
            bg-transparent text-gray-600
            text-[14px]
            font-light
            border-none outline-none focus:ring-0
            appearance-none
            min-w-[48px]
          "
          >
            {COUNTRIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.label} {c.dial}
              </option>
            ))}
          </select>
        </div>

        {/* Input : seulement le numéro national, placeholder d’exemple */}
        <input
          id={inputId}
          name={name}
          inputMode="tel"
          autoComplete="tel"
          placeholder={current.placeholder}
          disabled={disabled}
          required={required}
          value={display}
          onChange={handleInputChange}
          className="flex-1 bg-transparent outline-none border-none focus:ring-0 focus:outline-none placeholder:font-light placeholder:text-[14px]"
        />
      </div>
    </div>
  );
}
