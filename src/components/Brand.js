"use client";

import { useEffect, useState } from "react";

const TopRightLogo = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setVisible(scrollY < 200);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed top-6 right-6 z-10 w-[120px] lg:w-[150px] h-auto pointer-events-none transition-opacity duration-500 ${
        visible ? "opacity-80" : "opacity-0"
      } hover:opacity-100`}
    >
      <img src="/logo-labinno.svg" alt="Logo Labinno" />
    </div>
  );
};

export default TopRightLogo;
