import { fields } from "@/lib/CMP/consent.fields.map";
import Toggle from "@/lib/CMP/ui.cmp.toggle";

const ConsentFields = ({ consent, setSingleConsentValue }) => {
  return (
    <div className="flex flex-col gap-6">
      {fields.map(({ id, label, description }) => (
        <div key={id} className="flex items-center justify-between gap-6">
          <div className="flex flex-col gap-2">
            <p className="text-white font-light">{label}</p>
            <small
              className={`text-white transition-opacity duration-450 ease-in-out ${
                consent[id] === "granted" ? "opacity-100" : "opacity-55"
              }`}
            >
              {description}
            </small>
          </div>

          <Toggle
            className={"sr-only peer"}
            type="checkbox"
            checked={consent[id] === "granted"}
            onChange={() =>
              setSingleConsentValue(
                id,
                consent[id] === "granted" ? "denied" : "granted"
              )
            }
          />
        </div>
      ))}
    </div>
  );
};

export default ConsentFields;
