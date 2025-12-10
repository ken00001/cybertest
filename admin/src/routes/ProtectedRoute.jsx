import { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext';
import { useSessionTimeout } from '../hooks/useSessionTimeout';
import { getStudentById } from '../services/api.service';

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuthContext();
  const location = useLocation();
  const [isAdmin, setIsAdmin] = useState(false);
  const [checkingRole, setCheckingRole] = useState(true);

  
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

  // Check if user has admin role
  useEffect(() => {
    const checkAdminRole = async () => {
      if (!user?.id) {
        setCheckingRole(false);
        setIsAdmin(false);
        return;
      }

      try {
        const { data, error } = await getStudentById(user.id);
        if (error) {
          console.error('Error checking admin role:', error);
          setIsAdmin(false);
        } else {
          setIsAdmin(data?.role === 'admin');
        }
      } catch (error) {
        console.error('Unexpected error checking admin role:', error);
        setIsAdmin(false);
      } finally {
        setCheckingRole(false);
      }
    };

    checkAdminRole();
  }, [user]);

  if (loading || checkingRole) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Only allow access if user has admin role
  if (!isAdmin) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}
