/**
 * Performance utility functions for optimization
 */

/**
 * Throttle function execution using requestAnimationFrame
 * @param {Function} callback - Function to throttle
 * @returns {Function} Throttled function
 */
export const throttleRAF = (callback) => {
  let rafId = null;
  let lastArgs = null;

  const throttled = (...args) => {
    lastArgs = args;
    if (rafId === null) {
      rafId = requestAnimationFrame(() => {
        callback(...lastArgs);
        rafId = null;
      });
    }
  };

  throttled.cancel = () => {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  return throttled;
};

/**
 * Debounce function execution
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
export const debounce = (func, wait = 300) => {
  let timeout;
  
  const debounced = (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };

  debounced.cancel = () => {
    clearTimeout(timeout);
  };

  return debounced;
};

/**
 * Check if device is low-end based on hardware concurrency
 * @returns {boolean} True if low-end device
 */
export const isLowEndDevice = () => {
  return navigator.hardwareConcurrency <= 4;
};

/**
 * Check if user prefers reduced motion
 * @returns {boolean} True if reduced motion preferred
 */
export const prefersReducedMotion = () => {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

/**
 * Measure performance of a function
 * @param {string} label - Label for the measurement
 * @param {Function} fn - Function to measure
 * @returns {Promise<any>} Result of the function
 */
export const measurePerformance = async (label, fn) => {
  const start = performance.now();
  const result = await fn();
  const end = performance.now();
  console.log(`[Performance] ${label}: ${(end - start).toFixed(2)}ms`);
  return result;
};

/**
 * Load image with promise
 * @param {string} src - Image source
 * @returns {Promise<HTMLImageElement>} Loaded image
 */
export const loadImage = (src) => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
};

/**
 * Preload multiple images
 * @param {string[]} urls - Array of image URLs
 * @returns {Promise<HTMLImageElement[]>} Array of loaded images
 */
export const preloadImages = (urls) => {
  return Promise.all(urls.map(loadImage));
};

/**
 * Get optimal texture size based on device capabilities
 * @returns {number} Texture size (power of 2)
 */
export const getOptimalTextureSize = () => {
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  const isLowEnd = isLowEndDevice();
  
  if (isMobile || isLowEnd) {
    return 512; // Lower resolution for mobile/low-end
  }
  return 1024; // Higher resolution for desktop
};

/**
 * Cleanup function for removing event listeners
 * @param {Element} element - DOM element
 * @param {string} event - Event name
 * @param {Function} handler - Event handler
 */
export const removeEventListener = (element, event, handler) => {
  if (element && handler) {
    element.removeEventListener(event, handler);
  }
};

/**
 * Check if element is in viewport
 * @param {Element} element - DOM element to check
 * @param {number} threshold - Threshold percentage (0-1)
 * @returns {boolean} True if in viewport
 */
export const isInViewport = (element, threshold = 0) => {
  const rect = element.getBoundingClientRect();
  const windowHeight = window.innerHeight || document.documentElement.clientHeight;
  const windowWidth = window.innerWidth || document.documentElement.clientWidth;

  const vertInView = (rect.top <= windowHeight) && ((rect.top + rect.height) >= 0);
  const horInView = (rect.left <= windowWidth) && ((rect.left + rect.width) >= 0);

  return vertInView && horInView;
};
