
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import StudentRegister from '../pages/StudentRegister';
import FAQ from '../pages/FAQ';
import Terms from '../pages/Terms';
import NotFound from '../pages/NotFound';
import ProtectedRoute from './ProtectedRoute';
import RankOne from '../pages/RankOne';
import RankTwo from '../pages/RankTwo';
import RankedPeople from '../pages/RankedPeople';
import RankUpdateOne from '../pages/RankUpdateOne';
import RankUpdateTwo from '../pages/RankUpdateTwo';
import MyRating from '../pages/MyRating';
import { useSessionTimeout } from '../hooks/useSessionTimeout';
import { useAuthContext } from '../context/AuthContext';

// Helper function to wrap components with ProtectedRoute
const withProtection = (Component) => (
  <ProtectedRoute>
    <Component />
  </ProtectedRoute>
);

function RoutesContent() {
  const { isAuthenticated, user } = useAuthContext();
  
  // Activate session timeout - logs out after 10 minutes of inactivity
  const { resetTimeout } = useSessionTimeout({
    timeoutInMinutes: 10,
  });

  // Reset timeout when authentication state changes
  useEffect(() => {
    if (isAuthenticated && user) {
      resetTimeout();
    }
  }, [isAuthenticated, user, resetTimeout]);

  return (
    <Routes>
      <Route path="/" element={<StudentRegister />} />
      <Route path="/faq" element={withProtection(FAQ)} />
      <Route path="/terms" element={withProtection(Terms)} />
      <Route path="/rank-one" element={withProtection(RankOne)} />
      <Route path="/rank-two" element={withProtection(RankTwo)} />
      <Route path="/ranked-people" element={withProtection(RankedPeople)} />
      <Route path="/rank-update-one/:ranking_id" element={withProtection(RankUpdateOne)} />
      <Route path="/rank-update-two/:ranking_id" element={withProtection(RankUpdateTwo)} />
      <Route path="/my-rating" element={withProtection(MyRating)} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default function AppRoutes(){
  return (
    <BrowserRouter>
      <RoutesContent />
    </BrowserRouter>
  );
}
