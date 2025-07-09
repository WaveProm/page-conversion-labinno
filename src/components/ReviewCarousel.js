"use client";
import { useState } from "react";
import ReviewCard from "./ReviewCard";
import reviews from "@/components/maps/reviews";

const ReviewCarousel = () => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState("right");

  const total = reviews.length;

  const next = () => {
    setDirection("right");
    setIndex((prev) => (prev + 1) % total);
  };

  const prev = () => {
    setDirection("left");
    setIndex((prev) => (prev - 1 + total) % total);
  };

  const review = reviews[index];

  return (
    <div className="flex items-center justify-center w-full lg:w-[40%] space-x-1 h-[220px] lg:h-[200px] mb-4">
      {/* Flèche gauche */}
      <button
        onClick={prev}
        aria-label="Avis précédent"
        className="text-xl text-gray-700 pr-6"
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

      <div className="flex-1 flex justify-center">
        <ReviewCard
          key={index}
          name={review.name}
          photo={review.photo}
          rating={review.rating}
          className={direction === "right" ? "fade-in-right" : "fade-in-left"}
        >
          {review.content}
        </ReviewCard>
      </div>

      {/* Flèche droite */}
      <button
        onClick={next}
        aria-label="Avis suivant"
        className="text-xl text-gray-700 pl-6"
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
