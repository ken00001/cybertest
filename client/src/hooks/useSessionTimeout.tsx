import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

interface UseSessionTimeoutOptions {
  timeoutInMinutes?: number;
  onTimeout?: () => void;
}

export const useSessionTimeout = (options: UseSessionTimeoutOptions = {}) => {
  const { timeoutInMinutes = 60, onTimeout } = options; // Default 1 hour
  const navigate = useNavigate();
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastActivityRef = useRef<number>(Date.now());

  const resetTimeout = () => {
    lastActivityRef.current = Date.now();
    
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      // Check if user has been inactive for the specified time
      const timeSinceLastActivity = Date.now() - lastActivityRef.current;
      const timeoutInMs = timeoutInMinutes * 60 * 1000;
      
      if (timeSinceLastActivity >= timeoutInMs) {
        handleTimeout();
      }
    }, timeoutInMinutes * 60 * 1000);
  };

  const handleTimeout = () => {
    // Clear all stored data
    localStorage.removeItem('token');
    localStorage.removeItem('userid');
    localStorage.removeItem('selected_school_id');
    localStorage.removeItem('selected_school_name');
    
    // Call custom timeout handler if provided
    if (onTimeout) {
      onTimeout();
    }
    
    // Redirect to login page
    navigate('/');
  };

  const updateActivity = () => {
    lastActivityRef.current = Date.now();
    resetTimeout();
  };

  useEffect(() => {
    // Set up event listeners for user activity
    const events = [
      'mousedown',
      'mousemove',
      'keypress',
      'scroll',
      'touchstart',
      'click'
    ];

    events.forEach(event => {
      document.addEventListener(event, updateActivity, true);
    });

    // Initialize timeout
    resetTimeout();

    // Cleanup
    return () => {
      events.forEach(event => {
        document.removeEventListener(event, updateActivity, true);
      });
      
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [timeoutInMinutes]);

  return {
    resetTimeout,
    updateActivity
  };
};
