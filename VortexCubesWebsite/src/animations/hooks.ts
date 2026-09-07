import { useRef, useEffect, useState } from 'react';

/**
 * Custom hook for parallax scroll effect
 * Optimized with requestAnimationFrame to prevent excessive React re-renders.
 */
export const useParallax = (offset: number = 50) => {
  const ref = useRef<HTMLDivElement>(null);
  const [yOffset, setYOffset] = useState(0);

  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    let mounted = true;

    const updateParallax = () => {
      if (!mounted || !ref.current) return;

      const element = ref.current;
      const elementRect = element.getBoundingClientRect();
      const elementTop = elementRect.top;
      const windowHeight = window.innerHeight;

      if (elementTop < windowHeight && elementTop > -elementRect.height) {
        const scrollPercent =
          (windowHeight - elementTop) / windowHeight;

        const nextOffset = scrollPercent * offset - offset / 2;

        setYOffset((previous) => {
          // Avoid state update for extremely small changes.
          if (Math.abs(previous - nextOffset) < 0.5) {
            return previous;
          }

          return nextOffset;
        });
      }
    };

    const handleScroll = () => {
      if (frameRef.current !== null) return;

      frameRef.current = requestAnimationFrame(() => {
        frameRef.current = null;
        updateParallax();
      });
    };

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    updateParallax();

    return () => {
      mounted = false;

      window.removeEventListener('scroll', handleScroll);

      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [offset]);

  return { ref, yOffset };
};

/**
 * Custom hook for parallax with perspective.
 *
 * Optimized:
 * - requestAnimationFrame
 * - passive scroll listener
 * - avoids unnecessary React state updates
 */
export const useParallaxStrength = (strength: number = 0.5) => {
  const ref = useRef<HTMLDivElement>(null);
  const [yOffset, setYOffset] = useState(0);

  const frameRef = useRef<number | null>(null);
  const latestScrollY = useRef(0);

  useEffect(() => {
    let mounted = true;

    const updateParallax = () => {
      frameRef.current = null;

      if (!mounted || !ref.current) return;

      const elementTop = ref.current.getBoundingClientRect().top;

      const nextOffset =
        (latestScrollY.current - elementTop) * strength;

      setYOffset((previous) => {
        // Prevent React re-render when movement is negligible.
        if (Math.abs(previous - nextOffset) < 0.5) {
          return previous;
        }

        return nextOffset;
      });
    };

    const handleScroll = () => {
      latestScrollY.current = window.scrollY;

      if (frameRef.current !== null) return;

      frameRef.current = requestAnimationFrame(updateParallax);
    };

    latestScrollY.current = window.scrollY;

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    updateParallax();

    return () => {
      mounted = false;

      window.removeEventListener('scroll', handleScroll);

      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [strength]);

  return { ref, yOffset };
};

/**
 * Custom hook for detecting when element enters viewport.
 *
 * Optimized:
 * - IntersectionObserver instead of scroll listeners
 * - observes only once
 * - stable options dependency
 */
export const useInView = (
  options: IntersectionObserverInit = {}
) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  const optionsRef = useRef(options);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);

          // We only need the first intersection.
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1,
        ...optionsRef.current,
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  return { ref, isInView };
};
