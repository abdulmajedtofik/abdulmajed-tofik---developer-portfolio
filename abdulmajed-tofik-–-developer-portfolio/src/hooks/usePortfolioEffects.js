import { useEffect, useRef, useState } from 'react';

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) {
      return undefined;
    }
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mediaQuery.matches);

    const handleChange = (event) => {
      setReduced(event.matches);
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, []);

  return reduced;
}

export function useTypingCycle(titles, typingSpeed = 62, pauseMs = 1750) {
  const reducedMotion = usePrefersReducedMotion();
  const [titleIndex, setTitleIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    setTitleIndex(0);
    setCharCount(0);
    setIsDeleting(false);
  }, [titles]);

  useEffect(() => {
    if (reducedMotion || !titles || titles.length === 0) {
      return undefined;
    }

    const currentTitle = titles[titleIndex % titles.length] || '';

    if (!isDeleting && charCount === currentTitle.length) {
      const pauseTimer = window.setTimeout(() => {
        setIsDeleting(true);
      }, pauseMs);
      return () => window.clearTimeout(pauseTimer);
    }

    if (isDeleting && charCount === 0) {
      const nextTimer = window.setTimeout(() => {
        setIsDeleting(false);
        setTitleIndex((prev) => (prev + 1) % titles.length);
      }, 240);
      return () => window.clearTimeout(nextTimer);
    }

    const stepTimer = window.setTimeout(
      () => {
        setCharCount((prev) => prev + (isDeleting ? -1 : 1));
      },
      isDeleting ? Math.max(28, typingSpeed * 0.52) : typingSpeed
    );

    return () => window.clearTimeout(stepTimer);
  }, [charCount, isDeleting, pauseMs, reducedMotion, titleIndex, titles, typingSpeed]);

  if (!titles || titles.length === 0) {
    return '';
  }

  if (reducedMotion) {
    return titles[0];
  }

  const activeTitle = titles[titleIndex % titles.length] || '';
  return activeTitle.slice(0, charCount);
}

export function useScrollReveal() {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      setIsVisible(true);
      return undefined;
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return { ref, isVisible };
}
