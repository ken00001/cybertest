import { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext';
import { useSessionTimeout } from '../hooks/useSessionTimeout';

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, user , loading } = useAuthContext();
  
  // Activate session timeout - logs out after 10 minutes of inactivity
  const { resetTimeout } = useSessionTimeout({
    timeoutInMinutes: 15,
  });

  // Reset timeout when authentication state changes
  useEffect(() => {
    if (isAuthenticated && user) {
      resetTimeout();
    }
  }, [isAuthenticated, user, resetTimeout]);

  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  return children;
}
