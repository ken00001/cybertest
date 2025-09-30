import { useState, useCallback } from 'react';
import { useToastContext } from '../contexts/ToastContext';

export const useApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const toast = useToastContext();

  const execute = useCallback(async (apiCall, options = {}) => {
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
      
      if (showSuccess && successMessage) {
        toast.success(successMessage);
      }
      
      if (onSuccess) {
        onSuccess(result);
      }
      
      return { success: true, data: result };
    } catch (err) {
      const errorMsg = errorMessage || err.message || 'An error occurred';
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
  }, [toast]);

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
