import { useAuthContext } from '../context/AuthContext';

export default function useUser() {
  const { user } = useAuthContext();
  return user;
}
