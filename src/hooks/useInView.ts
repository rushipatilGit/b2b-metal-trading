import { useEffect, useRef, useState, type RefObject } from "react";

interface UseInViewResult {
  ref: RefObject<HTMLElement | null>;
  inView: boolean;
}

export function useInView(options: IntersectionObserverInit = {}): UseInViewResult {
  const ref = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35, ...options }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return { ref, inView };
}