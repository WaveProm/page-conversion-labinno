"use client";

import {
  useState,
  useEffect,
  useMemo,
  Children,
  isValidElement,
  cloneElement,
} from "react";

export const useBgSection = ({ children, delay = 0 }) => {
  const [showBg, setShowBg] = useState(delay === 0);

  useEffect(() => {
    if (delay === 0) return;
    const t = setTimeout(() => setShowBg(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  const enhancedChildren = useMemo(
    () =>
      Children.map(children, (child) => {
        if (!isValidElement(child)) return child;
        const existing = child.props.className || "";
        return cloneElement(child, {
          className: `${existing} fade-child`.trim(),
        });
      }),
    [children]
  );

  return { showBg, enhancedChildren };
};
