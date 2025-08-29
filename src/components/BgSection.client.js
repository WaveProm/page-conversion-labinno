"use client";

import { useBgSection } from "@/components/BgSection.hook";

const BgSectionClient = ({
  id,
  bg,
  overlayclassName = "",
  children,
  className = "",
  type = "image",
  objectFit = "cover",
  preload = "",
  delay = 0,
  poster = "",
}) => {
  const { showBg, enhancedChildren } = useBgSection({ children, delay });

  const fitClass =
    objectFit === "contain"
      ? "object-contain"
      : objectFit === "cover"
      ? "object-cover"
      : "object-cover";

  return (
    <section
      id={id}
      className={`relative w-full h-auto lg:min-h-screen flex flex-col justify-start lg:justify-center lg:mb-0 mb-12 ${className}`}
    >
      {showBg && bg && (
        <div className="relative w-full h-auto lg:absolute lg:inset-0 lg:h-full z-0">
          {type === "video" ? (
            <video
              poster={poster}
              src={bg}
              autoPlay
              muted
              loop
              playsInline
              preload={preload}
              disablePictureInPicture
              className={`${fitClass} w-full h-full`}
            />
          ) : (
            <img
              src={bg}
              fetchPriority="low"
              loading="lazy"
              alt=""
              preload="none"
              className={`${fitClass} w-full h-full max-h-[50vh] md:max-h-[50vh] lg:max-h-2/3`}
            />
          )}
          <div
            className={`absolute inset-0 bg-black lg:block ${overlayclassName}`}
          />
        </div>
      )}

      <div
        className={`
            relative
            flex flex-col
            gap-4
            z-10
            h-auto 
            p-8 pt-12 lg:px-24
          text-gray-500
            ${bg ? "lg:text-white" : ""}
            w-full lg:max-w-[55%]
            section-content`}
      >
        {enhancedChildren}
      </div>
    </section>
  );
};

export default BgSectionClient;
