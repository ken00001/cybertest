import { useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { logout } from '../services/auth.service';

/**
 * @typedef {Object} UseSessionTimeoutOptions
 * @property {number} [timeoutInMinutes] - Timeout duration in minutes
 * @property {() => void} [onTimeout] - Callback function when timeout occurs
 */

/**
 * Custom hook for managing session timeout
 * @param {UseSessionTimeoutOptions} [options={}] - Configuration options
 * @returns {{ resetTimeout: () => void, updateActivity: () => void }}
 */
export const useSessionTimeout = (options = {}) => {
  const { timeoutInMinutes = 10, onTimeout } = options; // Default 10 minutes
  const navigate = useNavigate();
  const timeoutRef = useRef(null);
  const lastActivityRef = useRef(Date.now());
  const onTimeoutRef = useRef(onTimeout);

  // Keep onTimeout ref updated
  useEffect(() => {
    onTimeoutRef.current = onTimeout;
  }, [onTimeout]);

  const handleTimeout = useCallback(() => {
    alert("Your session has expired due to inactivity. Please log in again.");
    logout();
    
    // Call custom timeout handler if provided
    if (onTimeoutRef.current) {
      onTimeoutRef.current();
    }
    
    // Redirect to login page
    navigate('/');
  }, [navigate]);

  const resetTimeout = useCallback(() => {
    lastActivityRef.current = Date.now();
    
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    const timeoutInMs = timeoutInMinutes * 60 * 1000;
    console.log(`Session timeout set for ${timeoutInMinutes} minutes (${timeoutInMs}ms)`);

    timeoutRef.current = setTimeout(() => {
      // Check if user has been inactive for the specified time
      const timeSinceLastActivity = Date.now() - lastActivityRef.current;
      console.log(`Timeout check: ${timeSinceLastActivity}ms since last activity, timeout is ${timeoutInMs}ms`);
      
      if (timeSinceLastActivity >= timeoutInMs) {
        console.log('Session timeout triggered');
        handleTimeout();
      }
    }, timeoutInMs);
  }, [timeoutInMinutes, handleTimeout]);

  const updateActivity = () => {
    console.log('User activity detected, resetting timeout');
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
  }, [resetTimeout]); // Include resetTimeout in dependencies

  return {
    resetTimeout,
    updateActivity
  };
};
