import Image from "next/image";

const ReviewCard = ({ name, photo, rating = 5, children, className }) => {
  const stars = Array.from({ length: 5 }, (_, i) => (
    <span key={i} className={i < rating ? "text-[#d2ba86]" : "text-gray-600"}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 260 245"
        className="w-4.5 h-auto"
        fill="#FBBC05"
      >
        <path d="m56,237 74-228 74,228L10,96h240" />
      </svg>
    </span>
  ));

  return (
    <div className={`text-gray-500 md:w-[100%] ${className}`}>
      <div className="flex items-center space-x-3 mb-2">
        <Image
          src={photo}
          alt={`Miniature avis Google My Business`}
          loading="lazy"
          fetchPriority="low"
          unoptimized
          width={48}
          height={48}
          className="rounded-full w-12 h-12 object-cover"
        />
        <img className="w-12 h-12" src="/google2025.svg"></img>

        <div>
          <p className="font-medium text-gray-600">{name}</p>
          <div className="flex flex-row items-center">
            <small className="text-[1rem] mt-0.5 mr-0.5 text-gray-600">
              <span className="font-medium">5.0</span>
            </small>{" "}
            {stars}
          </div>
        </div>
      </div>
      <p className="italic mt-5">"{children}"</p>
    </div>
  );
};

export default ReviewCard;
