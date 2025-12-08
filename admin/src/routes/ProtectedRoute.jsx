import { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext';
import { useSessionTimeout } from '../hooks/useSessionTimeout';

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuthContext();
  const location = useLocation();

  
  // Activate session timeout - logs out after 10 minutes of inactivity
  const { resetTimeout } = useSessionTimeout({
    timeoutInMinutes: 10,
  });

  // Reset timeout when authentication state changes
  useEffect(() => {
    if (user) {
      resetTimeout();
    }
  }, [user, resetTimeout]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}
