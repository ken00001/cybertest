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
  const intervalRef = useRef(null);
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

  const checkTimeout = useCallback(() => {
    const timeSinceLastActivity = Date.now() - lastActivityRef.current;
    const timeoutInMs = timeoutInMinutes * 60 * 1000;
    
    console.log(`Timeout check: ${timeSinceLastActivity}ms since last activity, timeout is ${timeoutInMs}ms`);
    
    if (timeSinceLastActivity >= timeoutInMs) {
      console.log('Session timeout triggered');
      handleTimeout();
      return true; // Timeout occurred
    }
    return false; // Still within timeout
  }, [timeoutInMinutes, handleTimeout]);

  const resetTimeout = useCallback(() => {
    lastActivityRef.current = Date.now();
    
    // Clear existing timeout and interval
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    const timeoutInMs = timeoutInMinutes * 60 * 1000;
    console.log(`Session timeout set for ${timeoutInMinutes} minutes (${timeoutInMs}ms)`);

    // Primary timeout (works when page is active)
    timeoutRef.current = setTimeout(() => {
      checkTimeout();
    }, timeoutInMs);

    // Interval-based check as fallback (especially important for mobile browsers)
    // Check every 30 seconds to catch cases where setTimeout was paused
    intervalRef.current = setInterval(() => {
      checkTimeout();
    }, 30000); // Check every 30 seconds
  }, [timeoutInMinutes, checkTimeout]);

  const updateActivity = useCallback(() => {
    console.log('User activity detected, resetting timeout');
    lastActivityRef.current = Date.now();
    resetTimeout();
  }, [resetTimeout]);

  useEffect(() => {
    // Set up event listeners for user activity
    const events = [
      'mousedown',
      'mousemove',
      'keypress',
      'scroll',
      'touchstart',
      'touchmove',
      'click'
    ];

    events.forEach(event => {
      document.addEventListener(event, updateActivity, true);
    });

    // Handle page visibility changes (critical for mobile browsers)
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        // Page became visible - check if timeout has elapsed
        console.log('Page became visible, checking timeout status');
        checkTimeout();
        // Reset timeout to ensure it's active
        resetTimeout();
      } else {
        console.log('Page became hidden');
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Handle page focus/blur as additional fallback
    const handleFocus = () => {
      console.log('Window focused, checking timeout status');
      checkTimeout();
      resetTimeout();
    };

    window.addEventListener('focus', handleFocus);

    // Initialize timeout
    resetTimeout();

    // Cleanup
    return () => {
      events.forEach(event => {
        document.removeEventListener(event, updateActivity, true);
      });
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('focus', handleFocus);
      
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [updateActivity, resetTimeout, checkTimeout]);

  return {
    resetTimeout,
    updateActivity
  };
};
