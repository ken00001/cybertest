import { useState, useCallback } from "react";
import { useToastContext } from "../contexts/ToastContext";

export const useApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const toast = useToastContext();

  const execute = useCallback(
    async (apiCall, options = {}) => {
      const {
        showLoading = true,
        showSuccess = false,
        showError = true,
        successMessage,
        errorMessage,
        onSuccess,
        onError,
      } = options;

      if (showLoading) {
        setLoading(true);
      }

      setError(null);

      try {
        const result = await apiCall();

        if (result && result.success === false) {
          let errorMsg = result.message || errorMessage || "Operation failed";
          
          if (result.msg) {
            // Handle array of messages from backend
            errorMsg = Array.isArray(result.msg) ? result.msg[0] : result.msg;
          }
          
          setError(new Error(errorMsg));

          if (showError) {
            toast.error(errorMsg);
          }

          if (onError) {
            onError(new Error(errorMsg));
          }

          return {
            success: false,
            error: new Error(errorMsg),
            message: errorMsg,
            msg: result.msg, // Include original msg for debugging
          };
        }

        if (showSuccess && successMessage) {
          toast.success(successMessage);
        }

        if (onSuccess) {
          onSuccess(result);
        }

        return { success: true, data: result };
      } catch (err) {
        const errorMsg = errorMessage || err.message || "An error occurred";
        setError(err);

        if (showError) {
          toast.error(errorMsg);
        }

        if (onError) {
          onError(err);
        }

        return { success: false, error: err, message: errorMsg };
      } finally {
        if (showLoading) {
          setLoading(false);
        }
      }
    },
    [toast]
  );

  const reset = useCallback(() => {
    setError(null);
    setLoading(false);
  }, []);

  return {
    loading,
    error,
    execute,
    reset,
  };
};
