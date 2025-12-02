import { Navigate, useLocation } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext';

export default function PublicRoute({ children }) {
  const { user, loading } = useAuthContext();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  // Allow reset-password and login pages even when authenticated (user needs to complete password reset or may want to switch accounts)
  const isResetPasswordPage = location.pathname === '/reset-password';
  const isLoginPage = location.pathname === '/login';
  

  // Redirect to dashboard if already authenticated (except on reset-password and login pages)
  if (user && !isResetPasswordPage && !isLoginPage) {
    return <Navigate to="/" replace />;
  }

  // Render public content if not authenticated or on reset-password/login pages
  return children;
}

