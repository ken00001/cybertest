import React from "react";
import { useLocation } from "react-router-dom";
import { hooks } from "../hooks";

interface SessionManagerProps {
  children: React.ReactNode;
}

// Extend Window interface to include fbq
declare global {
  interface Window {
    fbq: (
      command: string,
      event: string,
      data?: Record<string, unknown>
    ) => void;
  }
}

export const SessionManager: React.FC<SessionManagerProps> = ({ children }) => {
  const navigate = hooks.useNavigate();
  const location = useLocation();

  const handleTimeout = () => {
    localStorage.removeItem("token");
    alert("Your session has expired due to inactivity. Please log in again.");
    navigate("/");
  };

  hooks.useSessionTimeout({
    timeoutInMinutes: 10,
    onTimeout: handleTimeout,
  });

  // Track Facebook Pixel PageView on route change
  React.useEffect(() => {
    if (typeof window !== "undefined" && window.fbq) {
      window.fbq("track", "PageView");
    }
  }, [location.pathname]);

  return <>{children}</>;
};
