"use client";
import { useState } from "react";
import ReviewCard from "./ReviewCard";
import reviews from "@/components/maps/reviews";

const VISIBLE_DESKTOP = 3;

const ReviewCarousel = () => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState("right");

  const total = reviews.length || 0;
  const mod = (n) => (total ? ((n % total) + total) % total : 0);

  const next = () => {
    setDirection("right");
    setIndex((prev) => mod(prev + 1));
  };

  const prev = () => {
    setDirection("left");
    setIndex((prev) => mod(prev - 1));
  };

  const visible = Array.from({ length: VISIBLE_DESKTOP }, (_, k) => {
    const i = mod(index + k);
    return { ...reviews[i], _key: `${i}-${k}` };
  });

  const center = reviews[mod(index)] || {};

  return (
    <div className="flex items-center justify-center w-full space-x-1 h-[220px] lg:h-[200px] mb-4">
      {/* Flèche gauche */}
      <button
        onClick={prev}
        aria-label="Avis précédent"
        className="text-xl text-gray-700 pr-3 lg:pr-6"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          className="bi bi-chevron-left"
          viewBox="0 0 16 16"
          fill="currentColor"
        >
          <path d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0" />
        </svg>
      </button>

      <div className="flex justify-center items-stretch overflow-hidden">
        <div className="w-full max-w-[520px] lg:hidden">
          <ReviewCard
            key={`m-${index}`}
            name={center.name}
            photo={center.photo}
            rating={center.rating}
            className={direction === "right" ? "fade-in-right" : "fade-in-left"}
          >
            {center.content}
          </ReviewCard>
        </div>

        <div className="hidden lg:flex w-full gap-32 justify-between">
          {visible.map((r) => (
            <div key={r._key} className="flex min-w-0">
              <ReviewCard
                name={r.name}
                photo={r.photo}
                rating={r.rating}
                className={
                  direction === "right" ? "fade-in-right" : "fade-in-left"
                }
              >
                {r.content}
              </ReviewCard>
            </div>
          ))}
        </div>
      </div>

      {/* Flèche droite */}
      <button
        onClick={next}
        aria-label="Avis suivant"
        className="text-xl text-gray-700 pl-3 lg:pl-6"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          className="bi bi-chevron-right"
          viewBox="0 0 16 16"
          fill="currentColor"
        >
          <path d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708" />
        </svg>
      </button>
    </div>
  );
};

export default ReviewCarousel;
