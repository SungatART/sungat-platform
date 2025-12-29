import { useEffect, useRef, RefObject, useCallback } from "react";

/**
 * Focus Trap Hook - Traps focus within a container (useful for modals)
 * @param ref - Reference to the container element
 * @param active - Whether the focus trap is active
 */
export const useFocusTrap = (ref: RefObject<HTMLElement>, active = true) => {
  useEffect(() => {
    if (!active || !ref.current) return;

    const container = ref.current;
    const focusableElements = container.querySelectorAll<HTMLElement>(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"]):not([disabled])'
    );

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement?.focus();
        }
      } else {
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement?.focus();
        }
      }
    };

    // Focus first element on mount
    firstElement?.focus();

    container.addEventListener("keydown", handleTab);
    return () => container.removeEventListener("keydown", handleTab);
  }, [ref, active]);
};

/**
 * Keyboard Navigation Hook - Handles arrow key navigation in lists
 * @param items - Array of items to navigate
 * @param onSelect - Callback when an item is selected (Enter key)
 * @param enabled - Whether keyboard navigation is enabled
 */
export const useKeyboardNav = <T>(
  items: T[],
  onSelect: (item: T, index: number) => void,
  enabled = true
) => {
  const [selectedIndex, setSelectedIndex] = React.useState(0);

  useEffect(() => {
    if (!enabled || items.length === 0) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          setSelectedIndex((prev) => Math.min(prev + 1, items.length - 1));
          break;
        case "ArrowUp":
          e.preventDefault();
          setSelectedIndex((prev) => Math.max(prev - 1, 0));
          break;
        case "Home":
          e.preventDefault();
          setSelectedIndex(0);
          break;
        case "End":
          e.preventDefault();
          setSelectedIndex(items.length - 1);
          break;
        case "Enter":
        case " ":
          e.preventDefault();
          if (items[selectedIndex]) {
            onSelect(items[selectedIndex], selectedIndex);
          }
          break;
        case "Escape":
          e.preventDefault();
          setSelectedIndex(0);
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [items, selectedIndex, onSelect, enabled]);

  return { selectedIndex, setSelectedIndex };
};

/**
 * Click Outside Hook - Detects clicks outside an element
 * @param callback - Function to call when clicking outside
 */
export const useClickOutside = <T extends HTMLElement = HTMLElement>(
  callback: () => void
): RefObject<T> => {
  const ref = useRef<T>(null);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        callback();
      }
    };

    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [callback]);

  return ref;
};

/**
 * Escape Key Hook - Calls callback when Escape key is pressed
 * @param callback - Function to call when Escape is pressed
 * @param enabled - Whether the hook is enabled
 */
export const useEscapeKey = (callback: () => void, enabled = true) => {
  useEffect(() => {
    if (!enabled) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        callback();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [callback, enabled]);
};

/**
 * ARIA Live Region Hook - Announces messages to screen readers
 */
export const useAriaLive = () => {
  const liveRegionRef = useRef<HTMLDivElement>(null);

  const announce = useCallback(
    (message: string, priority: "polite" | "assertive" = "polite") => {
      if (!liveRegionRef.current) {
        // Create live region if it doesn't exist
        const liveRegion = document.createElement("div");
        liveRegion.setAttribute("role", "status");
        liveRegion.setAttribute("aria-live", priority);
        liveRegion.setAttribute("aria-atomic", "true");
        liveRegion.className = "sr-only";
        document.body.appendChild(liveRegion);
        liveRegionRef.current = liveRegion;
      }

      liveRegionRef.current.setAttribute("aria-live", priority);
      liveRegionRef.current.textContent = message;

      // Clear after announcement
      setTimeout(() => {
        if (liveRegionRef.current) {
          liveRegionRef.current.textContent = "";
        }
      }, 1000);
    },
    []
  );

  useEffect(() => {
    return () => {
      if (liveRegionRef.current) {
        document.body.removeChild(liveRegionRef.current);
      }
    };
  }, []);

  return { announce };
};

/**
 * Skip to Content Hook - Provides skip navigation functionality
 */
export const useSkipToContent = () => {
  const skipToMain = useCallback(() => {
    const mainContent = document.querySelector("main");
    if (mainContent) {
      mainContent.setAttribute("tabindex", "-1");
      mainContent.focus();
      mainContent.removeAttribute("tabindex");
    }
  }, []);

  return { skipToMain };
};

/**
 * Reduced Motion Hook - Detects user's motion preferences
 */
export const useReducedMotion = () => {
  const [prefersReducedMotion, setPrefersReducedMotion] = React.useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  return prefersReducedMotion;
};

// Re-export React for convenience
import React from "react";
