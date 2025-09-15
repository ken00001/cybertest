import React from 'react';
import { hooks } from '../hooks';

interface SessionManagerProps {
  children: React.ReactNode;
}

export const SessionManager: React.FC<SessionManagerProps> = ({ children }) => {
  const navigate = hooks.useNavigate();

  const handleTimeout = () => {
    // Show a notification or alert that the session has expired
    alert('Your session has expired due to inactivity. Please log in again.');
  };

  // Initialize session timeout with 1 hour (60 minutes)
  hooks.useSessionTimeout({
    timeoutInMinutes: 60,
    onTimeout: handleTimeout
  });

  return <>{children}</>;
};
