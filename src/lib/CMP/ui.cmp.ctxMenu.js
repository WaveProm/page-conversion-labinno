"use client";

import { setGtagConsent } from "@/lib/CMP/consent.manager";
import { useConsentState } from "@/lib/CMP/consent.states";
import { useOverlays } from "@/lib/CMP/ui.cmp.overlaysCtx";
import ConsentFields from "@/lib/CMP/ui.consent.fields";

const CmpCtxMenu = () => {
  const { reset, resetAll } = useOverlays();
  const { consent, setSingleConsentValue } = useConsentState();
  return (
    <div
      className={`
         fixed z-10
         flex flex-col items-start
         right-0 bottom-0 
         md:m-2 p-4 
         w-dvw h-dvh md:w-[380px] md:h-[500px]
         rounded-lg
         bg-[#1b1b1b]/65
         backdrop
         shadow-[0_0px_24px_rgba(0,0,0,0.55),_0_0px_3px_rgba(0,0,0,0.35)]
         transition-opacity duration-500 ease-in-out
         ${reset ? "opacity-0" : "opacity-100"}`}
    >
      <div
        className="
          absolute 
          inset-0
          rounded-lg
          pointer-events-none
         "
        style={{
          boxShadow: `inset 1px 1px 0 rgba(255,255,255,0.20),
          inset 0 0 2px rgba(255,255,255,0.25)`,
        }}
      />

      <ConsentFields
        consent={consent}
        setSingleConsentValue={setSingleConsentValue}
      />
      <div className="flex gap-4 my-8 text-gray-200">
        <button
          onClick={() => {
            resetAll();
          }}
          className="w-[138px] py-1 rounded cmpBtnFontSize bg-transparent shadow-inner ring-1 ring-white/5"
        >
          Annuler
        </button>
        <button
          onClick={() => {
            setGtagConsent(consent);
            resetAll();
          }}
          className="w-[138px] py-1 rounded cmpBtnFontSize bg-transparent shadow-inner ring-1 ring-white/5"
        >
          Confirmer
        </button>
      </div>
    </div>
  );
};

export default CmpCtxMenu;
