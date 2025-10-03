import { useEffect, useCallback } from "react";

export const useAccessibility = () => {
  // Focus management
  const focusElement = useCallback((selector) => {
    const element = document.querySelector(selector);
    if (element) {
      element.focus();
    }
  }, []);

  // Skip to main content
  const skipToMain = useCallback(() => {
    focusElement("main");
  }, [focusElement]);

  // Keyboard navigation
  const handleKeyDown = useCallback((e) => {
    // Escape key to close modals/dropdowns
    if (e.key === "Escape") {
      const activeElement = document.activeElement;
      if (activeElement && activeElement.blur) {
        activeElement.blur();
      }
    }

    // Tab navigation enhancement
    if (e.key === "Tab") {
      const focusableElements = document.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (e.shiftKey && document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
      } else if (!e.shiftKey && document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
      }
    }
  }, []);

  // Announce changes to screen readers
  const announce = useCallback((message, priority = "polite") => {
    const announcement = document.createElement("div");
    announcement.setAttribute("aria-live", priority);
    announcement.setAttribute("aria-atomic", "true");
    announcement.className = "sr-only";
    announcement.textContent = message;

    document.body.appendChild(announcement);

    setTimeout(() => {
      document.body.removeChild(announcement);
    }, 1000);
  }, []);

  // Setup accessibility features
  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);

    // Add skip link if it doesn't exist
    if (!document.getElementById("skip-link")) {
      const skipLink = document.createElement("a");
      skipLink.id = "skip-link";
      skipLink.href = "#main-content";
      skipLink.textContent = "Skip to main content";
      skipLink.className =
        "sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary text-white px-4 py-2 rounded z-50";
      skipLink.onclick = (e) => {
        e.preventDefault();
        skipToMain();
      };
      document.body.insertBefore(skipLink, document.body.firstChild);
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleKeyDown, skipToMain]);

  return {
    focusElement,
    skipToMain,
    announce,
  };
};
