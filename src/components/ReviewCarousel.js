"use client";
import { useState } from "react";
import ReviewCard from "./ReviewCard";
import reviews from "@/components/maps/reviews";

const VISIBLE = 3;

const ReviewCarousel = () => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState("right");

  const total = reviews.length || 0;
  const clampVisible = Math.min(VISIBLE, Math.max(total, 0));
  const mod = (n) => (total ? ((n % total) + total) % total : 0);

  const next = () => {
    setDirection("right");
    if (total) setIndex((prev) => mod(prev + 1));
  };

  const prev = () => {
    setDirection("left");
    if (total) setIndex((prev) => mod(prev - 1));
  };

  const visible = Array.from({ length: clampVisible }, (_, k) => {
    const i = mod(index + k);
    return { ...reviews[i], _key: `${i}-${k}` };
  });

  return (
    <div
      className="
       relative h-[640px] flex items-center justify-center w-full mb-4 
     bg-[#F6F9FC] py-24 px-4 rounded-[6px]
      shadow-[0_18px_36px_-18px_rgba(0,0,0,0.1),0_30px_45px_-30px_rgba(50,50,93,0.25)]
"
    >
      <div className="absolute m-4 top-0 left-0 flex flex-row gap-2 items-center">
        <img className="w-12 h-12" src="/google2025.svg" alt="Google 2025" />

        <p className="font-medium text-gray-800">labinno-construction.ch</p>
      </div>

      <div className="flex-1 flex justify-center items-stretch overflow-hidden">
        <div className="flex w-full max-w-[520px] flex-col gap-12">
          {visible.map((r) => (
            <ReviewCard
              key={r._key}
              name={r.name}
              photo={r.photo}
              rating={r.rating}
              className={
                direction === "right" ? "fade-in-right" : "fade-in-left"
              }
            >
              {r.content}
            </ReviewCard>
          ))}
        </div>
      </div>

      {/* Flèche droite */}
      <button onClick={next} aria-label="Avis suivant" disabled={total === 0}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="22"
          height="22"
          fill="#25d366"
          className="bi bi-plus-circle-fill"
          viewBox="0 0 16 16"
        >
          <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8.5 4.5a.5.5 0 0 0-1 0v3h-3a.5.5 0 0 0 0 1h3v3a.5.5 0 0 0 1 0v-3h3a.5.5 0 0 0 0-1h-3z" />
        </svg>
      </button>
    </div>
  );
};

export default ReviewCarousel;
