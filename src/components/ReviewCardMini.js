import Image from "next/image";

export default function ReviewMini({
  name,
  photo,
  rating = 5,
  children,
  className,
}) {
  const stars = Array.from({ length: 5 }, (_, i) => (
    <span key={i} className={i < rating ? "text-[#d2ba86]" : "text-gray-400"}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 260 245"
        className="w-4 h-auto"
        fill="#FBBC05"
      >
        <path d="m56,237 74-228 74,228L10,96h240" />
      </svg>
    </span>
  ));

  return (
    <div
      className={`text-gray-500 md:w-full border-t py-4 border-gray-200 ${className}`}
    >
      {/* Header compact */}
      <div className="flex items-center space-x-2">
        <Image
          src="/google2025.svg"
          alt={`Miniature avis Google My Business`}
          loading="lazy"
          width={36}
          height={36}
          className="rounded-full w-9 h-9 object-cover"
        />
        <Image
          src={photo}
          alt={`Miniature avis Google My Business`}
          loading="lazy"
          width={36}
          height={36}
          className="rounded-full w-9 h-9 object-cover"
        />

        <div>
          <p className="font-medium text-gray-700 leading-tight">
            <span className="text-[15px]"> {name}</span>
          </p>

          <div className="flex flex-row items-center">
            <small className="text-sm mr-1 text-gray-600">
              <span className="font-medium">5.0</span>
            </small>
            {stars}
          </div>
        </div>
      </div>
    </div>
  );
}
