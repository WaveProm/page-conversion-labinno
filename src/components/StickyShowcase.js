"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { truncateAtSpace } from "@/lib/helpers/truncateAtSpace";
import ReviewMini from "./ReviewCardMini";
import reviews from "./maps/reviews";

export default function StickyShowcase({ items = [] }) {
  const sectionRefs = useRef([]);
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(null);
  const toggleExpanded = (sectionIdx, itemIdx) => {
    setExpanded((prev) =>
      prev && prev.section === sectionIdx && prev.item === itemIdx
        ? null
        : { section: sectionIdx, item: itemIdx }
    );
  };

  sectionRefs.current = useMemo(
    () => items.map((_, i) => sectionRefs.current[i] ?? { current: null }),
    [items.length]
  );

  const scrollTo = (index) => {
    const el = sectionRefs.current[index]?.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top, behavior: "smooth" });
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          const index = Number(visible.target.getAttribute("data-index"));
          if (!Number.isNaN(index)) setActive(index);
        }
      },
      { root: null, rootMargin: "-30% 0px -50% 0px", threshold: 0.1 }
    );

    sectionRefs.current.forEach(
      (ref) => ref?.current && observer.observe(ref.current)
    );
    setExpanded(null);
    return () => observer.disconnect();
  }, [sectionRefs.current]);

  useEffect(() => {
    setExpanded(null);
  }, [active]);

  return (
    <section className="w-screen">
      <aside className="hidden lg:block sticky top-24 h-0">
        <ul className="space-y-2 p-8 text-sm">
          {items.map((item, index) => (
            <li key={item.id}>
              <button
                onClick={() => scrollTo(index)}
                className={[
                  "transition-all duration-150 ease-in-out", // transition douce
                  index === active
                    ? "text-gray-600 font-light translate-x-1"
                    : "text-gray-400 hover:text-gray-600",
                ].join(" ")}
              >
                {item.title}
              </button>
            </li>
          ))}
        </ul>
      </aside>
      <div className="mx-auto max-w-[1200px] px-4 md:px-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/**colonne gauche */}

          <div className="hidden md:block w-full md:w-1/2 relative border-l border-r border-gray-200">
            {/*items start*/}
            <div className="sticky top-0 h-screen flex items-start justify-center pt-12">
              <div className="relative w-full max-w-full aspect-[4/3]">
                {items.map((item, i) => (
                  <div
                    key={item.id ?? i}
                    className={[
                      "absolute inset-0 transition-opacity duration-300",
                      i === active ? "opacity-100" : "opacity-0",
                    ].join(" ")}
                  >
                    {item.rightComponent ? (
                      // MODE COMPOSANT
                      <>{item.rightComponent}</>
                    ) : (
                      // MODE IMAGE CLIQUABLE
                      <Link
                        href={item.href ?? "#"}
                        aria-label={item.title ?? "Voir le service"}
                        className="relative block w-full h-full overflow-hidden"
                      >
                        <img
                          src={item.visualSrc ?? item.imageSrc}
                          alt={item.imageAlt ?? item.title}
                          className="absolute inset-0 w-full h-full object-cover"
                          loading={i === 0 ? "eager" : "lazy"}
                        />
                        <span className="pointer-events-none absolute inset-0 ring-1 ring-black/10" />
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* colonne droite*/}
          <div className="w-full md:w-1/2 border-l border-r border-gray-200 pl-6">
            {items.map((item, i) => (
              <article
                key={item.id ?? i}
                data-index={i}
                ref={(el) => (sectionRefs.current[i] = { current: el })}
                className="min-h-screen flex items-start"
              >
                <div className="w-full pt-12">
                  <h2>
                    <span className="text-2xl md:text-3xl text-[#0f1111]">
                      {item.title}
                    </span>
                  </h2>
                  {typeof item.reviewIdx === "number" &&
                    reviews[item.reviewIdx] && (
                      <div className="my-4 pr-8">
                        <ReviewMini
                          name={reviews[item.reviewIdx].name}
                          photo={reviews[item.reviewIdx].photo}
                          rating={reviews[item.reviewIdx].rating}
                        >
                          {reviews[item.reviewIdx].content}
                        </ReviewMini>
                      </div>
                    )}
                  {item.description && (
                    <p className="mt-4 text-left text-gray-600 max-w-prose leading-relaxed pr-2">
                      {item.description}
                    </p>
                  )}
                  {item.href && (
                    <Link
                      href={item.href}
                      className="
                        block pt-6
                        font-medium
                        italic
                      "
                      aria-label={item.ctaLabel ?? `Voir ${item.title}`}
                    >
                      <span className=" text-[#1a0dab]">
                        {item.ctaLabel ?? `Voir la page ${item.title}`}{" "}
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
                          fill="currentColor"
                          className="bi bi-box-arrow-in-up-right inline mb-[2px]"
                          viewBox="0 0 16 16"
                        >
                          <path d="M6.364 13.5a.5.5 0 0 0 .5.5H13.5a1.5 1.5 0 0 0 1.5-1.5v-10A1.5 1.5 0 0 0 13.5 1h-10A1.5 1.5 0 0 0 2 2.5v6.636a.5.5 0 1 0 1 0V2.5a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 .5.5v10a.5.5 0 0 1-.5.5H6.864a.5.5 0 0 0-.5.5" />
                          <path d="M11 5.5a.5.5 0 0 0-.5-.5h-5a.5.5 0 0 0 0 1h3.793l-8.147 8.146a.5.5 0 0 0 .708.708L10 6.707V10.5a.5.5 0 0 0 1 0z" />
                        </svg>
                      </span>
                    </Link>
                  )}

                  <button
                    className={`
                      italic
                      inline-block
                      px-[clamp(1rem,5vw,1.5rem)]
                      py-[clamp(0.65rem,2vw,1rem)]
                      my-8
                      text-[15px]
                      font-light
                      rounded-sm
                      bg-amber-400
                      shadow-[0_6px_12px_rgba(0,0,0,0.10),0_0_0_1px_rgba(0,0,0,0.05)]
                      text-black  
                      transition-all duration-500 ease-in-out
                    
                    `}
                  >
                    Je veux mon devis offert
                  </button>
                  <div className="-translate-y-7 flex flex-row">
                    <span className="bg-orange-400 text-yellow-200 text-[11px] me-1 px-2.5 py-1 rounded-sm animate-pulse">
                      Offre limitée
                    </span>
                    <span className="bg-purple-500 text-purple-200 text-[11px] me-1 px-2.5 py-1 rounded-sm">
                      100% personnalisé
                    </span>
                  </div>
                  {items.length > 1 && (
                    <div className="mt-8 self-start">
                      <p className="font-medium text-gray-500 mb-2">
                        Voir aussi
                      </p>
                      <ul className="space-y-2">
                        {items.map((other, idx) => {
                          if (idx === active) return null;

                          const isOpen =
                            !!expanded &&
                            expanded.section === i &&
                            expanded.item === idx;

                          return (
                            <li key={other.id ?? idx}>
                              {/* Titre cliquable*/}
                              <a
                                href={`#${other.id ?? idx}`} // ancre factice
                                onClick={(e) => {
                                  scrollTo(idx);
                                }}
                                className="font-medium underline text-[#1a0dab] visited:text-[#660099] hover:text-[#551a8b]"
                              >
                                {other.title}
                              </a>

                              {/* Aperçu + “…plus” inline quand fermé */}
                              {!isOpen && (
                                <p className="text-gray-600 mt-1">
                                  {truncateAtSpace(other.description, 60)}{" "}
                                  <button
                                    type="button"
                                    onClick={() => toggleExpanded(i, idx)}
                                    className="text-gray-400 hover:text-gray-600 text-sm align-baseline"
                                    aria-expanded="false"
                                    aria-controls={`see-more-${i}-${idx}`}
                                  >
                                    …plus
                                  </button>
                                </p>
                              )}

                              {/* Zone déroulante : texte complet + “moins” inline en fin */}
                              <div
                                id={`see-more-${i}-${idx}`}
                                className={[
                                  "mt-1 overflow-hidden transition-[max-height] duration-300 ease-out",
                                  isOpen ? "max-h-40" : "max-h-0", // augmente si besoin
                                ].join(" ")}
                              >
                                {isOpen && (
                                  <p className="mt-2 text-gray-500 pr-2 leading-none">
                                    {other.description}{" "}
                                    <button
                                      type="button"
                                      onClick={() => toggleExpanded(i, idx)}
                                      className="text-gray-400 hover:text-gray-600 text-sm align-baseline"
                                      aria-expanded="true"
                                    >
                                      moins
                                    </button>
                                  </p>
                                )}
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Colonne droite : visuel sticky cliquable */}

          {/* Colonne droite : visuel OU composant sticky */}
        </div>
      </div>
    </section>
  );
}
