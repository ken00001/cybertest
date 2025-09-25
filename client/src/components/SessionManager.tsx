import React from 'react';
import { hooks } from '../hooks';

interface SessionManagerProps {
  children: React.ReactNode;
}

export const SessionManager: React.FC<SessionManagerProps> = ({ children }) => {
  const navigate = hooks.useNavigate();

  const handleTimeout = () => {
    localStorage.removeItem('token');
    alert('Your session has expired due to inactivity. Please log in again.');
    navigate('/');
  };

  hooks.useSessionTimeout({
    timeoutInMinutes: 15,
    onTimeout: handleTimeout
  });

  return <>{children}</>;
};
