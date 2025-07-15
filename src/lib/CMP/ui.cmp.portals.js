"use client";

import { useEffect, useState, useRef } from "react";
import { useOverlays } from "@/lib/CMP/ui.cmp.overlaysCtx";
import { createPortal } from "react-dom";
import CMP from "@/lib/CMP/ui.cmp.modal";
import CmpMenuOpen from "@/lib/CMP/ui.cmp.ctxMenuTrigger";
import CmpCtxMenu from "@/lib/CMP/ui.cmp.ctxMenu";

const CmpPortals = () => {
  const [mounted, setMounted] = useState(false);
  const { showCMP, showCtxMenu, setOverlay, overlayModes } = useOverlays();
  const containerRef = useRef(null);

  useEffect(() => {
    const el = document.createElement("div");
    document.body.appendChild(el);
    containerRef.current = el;
    setMounted(true);

    return () => {
      document.body.removeChild(el);
    };
  }, []);

  return (
    <>
      {mounted && containerRef.current && (
        <>
          {showCMP &&
            createPortal(
              <CMP onClose={() => setOverlay(overlayModes.none)} />,
              containerRef.current
            )}

          {mounted &&
            containerRef.current &&
            !showCMP &&
            !showCtxMenu &&
            createPortal(<CmpMenuOpen />, containerRef.current)}

          {showCtxMenu &&
            createPortal(
              <CmpCtxMenu onClose={() => setOverlay(overlayModes.none)} />,
              containerRef.current
            )}
        </>
      )}
    </>
  );
};

export default CmpPortals;
