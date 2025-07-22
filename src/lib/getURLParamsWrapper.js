"use client";

import { Suspense } from "react";
import dynamic from "next/dynamic";

const GetURLParams = dynamic(() => import("./getURLParams"), { ssr: false });

const GetURLParamsWrapper = () => {
  return (
    <Suspense fallback={null}>
      <GetURLParams
        keys={["gclid"]}
        onParams={(data) => {
          localStorage.setItem("offline_data", JSON.stringify(data));
        }}
      />
    </Suspense>
  );
};

export default GetURLParamsWrapper;
