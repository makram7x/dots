"use client";

import { useEffect, useRef } from "react";

export default function useScrollReveal(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Set initial hidden state
    el.style.opacity = "0";
    el.style.transform = options.transform || "translateY(24px)";
    el.style.transition = `opacity 0.6s ease ${options.delay || 0}ms, transform 0.6s ease ${options.delay || 0}ms`;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
          observer.disconnect();
        }
      },
      { threshold: options.threshold || 0.15, ...options.observerOptions }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [options.delay, options.threshold, options.transform]);

  return ref;
}
