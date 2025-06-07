import Image from "next/image";

export default function ReviewCard({
  name,
  photo,
  rating = 5,
  children,
  className,
}) {
  const stars = Array.from({ length: 5 }, (_, i) => (
    <span key={i} className={i < rating ? "text-[#d2ba86]" : "text-gray-600"}>
      ★
    </span>
  ));

  return (
    <div className={`text-gray-600 lg:text-white md:w-[60%] mt-6 ${className}`}>
      <div className="flex items-center space-x-4 mb-2">
        <Image
          src={photo}
          alt={`Photo de ${name}`}
          width={48}
          height={48}
          priority={true}
          className="rounded-full w-12 h-12 object-cover"
        />
        <div>
          <p className="font-semibold text-sm">{name}</p>
          <div className="text-sm">{stars}</div>
        </div>
      </div>
      <p className="text-sm leading-1 italic">"{children}"</p>
    </div>
  );
}
