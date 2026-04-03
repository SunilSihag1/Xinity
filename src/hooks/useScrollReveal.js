import { useEffect, useRef } from 'react';

/**
 * Attaches IntersectionObserver to the returned ref.
 * When the element enters the viewport it gains the `visible` class.
 * Also triggers progress-bar fills and counter animations inside the element.
 */
export function useScrollReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible');

          // Animate progress bars inside this element
          el.querySelectorAll('.progress-fill').forEach((bar) => {
            bar.style.width = bar.dataset.width + '%';
          });

          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
}

/**
 * Animates a number from 0 → target over ~1800ms.
 * Returns a ref to attach to the element and a trigger function.
 */
export function useCounter(target, suffix = '+') {
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1800;
          const step = target / (duration / 16);
          let current = 0;
          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            el.textContent = Math.floor(current) + (target >= 100 ? suffix : '');
          }, 16);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, suffix]);

  return ref;
}
