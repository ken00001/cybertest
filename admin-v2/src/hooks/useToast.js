import { useState, useCallback } from "react";

let toastId = 0;

export const useToast = () => {
  const [toasts, setToasts] = useState([]);
  const MAX_TOASTS = 5; // Limit to prevent too many toasts

  const addToast = useCallback((toast) => {
    const id = ++toastId;
    const newToast = {
      id,
      duration: 5000,
      position: "top-right",
      ...toast,
    };

    setToasts((prev) => {
      const newToasts = [...prev, newToast];
      // Keep only the most recent toasts
      return newToasts.slice(-MAX_TOASTS);
    });
    return id;
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const success = useCallback(
    (message, options = {}) => {
      return addToast({
        type: "success",
        message,
        ...options,
      });
    },
    [addToast]
  );

  const error = useCallback(
    (message, options = {}) => {
      return addToast({
        type: "error",
        message,
        ...options,
      });
    },
    [addToast]
  );

  const warning = useCallback(
    (message, options = {}) => {
      return addToast({
        type: "warning",
        message,
        ...options,
      });
    },
    [addToast]
  );

  const info = useCallback(
    (message, options = {}) => {
      return addToast({
        type: "info",
        message,
        ...options,
      });
    },
    [addToast]
  );

  const clearAll = useCallback(() => {
    setToasts([]);
  }, []);

  return {
    toasts,
    addToast,
    removeToast,
    success,
    error,
    warning,
    info,
    clearAll,
  };
};

