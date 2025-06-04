/**
 * 
  export default function BgSection({
  bg,
  overlayOpacity = 0.5,
  children,
  className = "",
  type = "image",
  objectFit = "cover",
  fetchPriority = "auto",
}) {
  const fitClass =
    objectFit === "contain"
      ? "object-contain"
      : objectFit === "cover"
      ? "object-cover"
      : "object-cover";

  return (
    <section
      className={`relative w-full h-auto lg:min-h-screen flex flex-col justify-start lg:justify-center lg:mb-0 mb-32 ${className}`}
    >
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
          className="absolute inset-0 bg-black lg:block hidden"
          style={{ opacity: overlayOpacity }}
        />
      </div>

      <div className="relative z-10 h-auto flex items-start lg:items-center justify-start p-8 pt-12 text-gray-400 lg:text-white lg:pl-24">
        <div className="w-full lg:max-w-[55%]">{children}</div>
      </div>
    </section>
  );
}
 */

export default function BgSection({
  bg,
  overlayOpacity = 0.5,
  children,
  className = "",
  type = "image",
  objectFit = "cover",
  fetchPriority = "auto",
}) {
  const fitClass =
    objectFit === "contain"
      ? "object-contain"
      : objectFit === "cover"
      ? "object-cover"
      : "object-cover";

  return (
    <section
      className={`relative w-full h-auto lg:min-h-screen flex flex-col justify-start lg:justify-center lg:mb-0 mb-32 ${className}`}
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
            className="absolute inset-0 bg-black lg:block"
            style={{ opacity: overlayOpacity }}
          />
        </div>
      )}

      <div className="relative z-10 h-auto flex items-start lg:items-center justify-start p-8 pt-12 text-gray-400 lg:text-white lg:pl-24">
        <div className="w-full lg:max-w-[55%]">{children}</div>
      </div>
    </section>
  );
}
