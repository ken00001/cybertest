import { useAuthContext } from '../context/AuthContext';

// Re-export the auth context hook for backwards compatibility
export default function useAuth() {
  return useAuthContext();
}
