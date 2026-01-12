import { useEffect, useRef, useState } from 'react';

/**
 * Custom hook for Intersection Observer
 * @param {Object} options - Intersection Observer options
 * @param {number} options.threshold - Visibility threshold (0-1)
 * @param {string} options.root - Root element selector
 * @param {string} options.rootMargin - Root margin
 * @param {boolean} options.triggerOnce - Only trigger once
 * @returns {[React.RefObject, boolean]} Ref and isIntersecting state
 */
export const useIntersectionObserver = ({
  threshold = 0,
  root = null,
  rootMargin = '0px',
  triggerOnce = true
} = {}) => {
  const elementRef = useRef(null);
  const [isIntersecting, setIsIntersecting] = useState(false);
  const observerRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    // If already intersected and triggerOnce is true, don't observe again
    if (isIntersecting && triggerOnce) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const isElementIntersecting = entry.isIntersecting;
        setIsIntersecting(isElementIntersecting);

        // Unobserve after first intersection if triggerOnce is true
        if (isElementIntersecting && triggerOnce && element) {
          observer.unobserve(element);
        }
      },
      {
        threshold,
        root,
        rootMargin
      }
    );

    observerRef.current = observer;
    observer.observe(element);

    return () => {
      if (observer && element) {
        observer.unobserve(element);
      }
    };
  }, [threshold, root, rootMargin, triggerOnce, isIntersecting]);

  return [elementRef, isIntersecting];
};

/**
 * Hook for lazy loading images
 * @param {string} src - Image source
 * @param {string} placeholder - Placeholder image
 * @returns {Object} Image state and ref
 */
export const useLazyImage = (src, placeholder = '') => {
  const [imageSrc, setImageSrc] = useState(placeholder);
  const [isLoaded, setIsLoaded] = useState(false);
  const [ref, isIntersecting] = useIntersectionObserver({
    threshold: 0.01,
    rootMargin: '50px'
  });

  useEffect(() => {
    if (isIntersecting && src && imageSrc !== src) {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        setImageSrc(src);
        setIsLoaded(true);
      };
    }
  }, [isIntersecting, src, imageSrc]);

  return { ref, src: imageSrc, isLoaded };
};

export default useIntersectionObserver;
