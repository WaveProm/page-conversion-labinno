"use client";

import { cloneElement, Children, isValidElement } from "react";

export default function BgSection({
  id,
  bg,
  overlayOpacitySm = 0.5,
  overlayOpacityLg = 0.5,
  children,
  className = "",
  type = "image",
  objectFit = "cover",
  fetchPriority = "auto",
}) {
  const getOpacityClass = (value) => {
    const percent = Math.round(value * 100);
    const allowed = [0, 5, 10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90, 95, 100];
    const closest = allowed.reduce((prev, curr) =>
      Math.abs(curr - percent) < Math.abs(prev - percent) ? curr : prev
    );
    return `opacity-${closest}`;
  };

  const overlayOpacityClass = `${getOpacityClass(
    overlayOpacitySm
  )} lg:${getOpacityClass(overlayOpacityLg)}`;

  const fitClass = objectFit === "contain" ? "object-contain" : "object-cover";

  const enhancedChildren = Children.map(children, (child) => {
    if (!isValidElement(child)) return child;

    const existingClassName = child.props.className || "";
    return cloneElement(child, {
      className: `${existingClassName} fade-child`.trim(),
    });
  });

  return (
    <section
      id={id}
      className={`relative w-full h-auto lg:min-h-screen flex flex-col justify-start lg:justify-center lg:mb-0 mb-12 ${className}`}
    >
      {bg && (
        <div className="relative w-full h-auto lg:absolute lg:inset-0 lg:h-full z-0">
          {type === "video" ? (
            <video
              src={bg}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              disablePictureInPicture
              fetchPriority={fetchPriority}
              className={`${fitClass} w-full h-full`}
            />
          ) : (
            <img
              src={bg}
              alt=""
              className={`${fitClass} w-full h-full max-h-[50vh] md:max-h-[50vh] lg:max-h-2/3`}
            />
          )}
          <div
            className={`absolute inset-0 bg-black ${overlayOpacityClass} lg:block`}
          />
        </div>
      )}

      <div className="relative z-10 h-auto flex items-start lg:items-center justify-start p-8 pt-12 text-gray-400 lg:text-white lg:pl-24">
        <div className="section-content w-full lg:max-w-[55%]">
          {enhancedChildren}
        </div>
      </div>
    </section>
  );
}
