import { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../services/supabase';
import * as authService from '../services/auth.service';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data }) => {
      setUser(data?.session?.user ?? null);
      setLoading(false);
    });

    // Listen for auth changes
    const { data: listener } = supabase.auth.onAuthStateChange((_, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  const login = async (email, password) => {
    const { data, error } = await authService.login(email, password);
    if (error) throw error;
    return data;
  };

  const verifyPassword = async (email, password) => {
    // Verify password by signing in, then immediately signing out
    // This verifies credentials without creating a persistent session
    const { data, error } = await authService.login(email, password);
    if (error) throw error;
    // Immediately sign out to prevent session creation
    await authService.logout();
    return { success: true };
  };

  const sendOtp = async (email) => {
    const { data, error } = await authService.signInWithOtp(email, false);
    if (error) throw error;
    return data;
  };

  const verifyOtp = async (email, token) => {
    // This will create the session if OTP is correct
    const { data, error } = await authService.verifyOtp(email, token, 'email');
    if (error) throw error;
    return data;
  };

  const signup = async (email, password) => {
    const { data, error } = await authService.signup(email, password);
    if (error) throw error;
    return data;
  };

  const logout = async () => {
    await authService.logout();
    setUser(null);
  };

  const value = {
    user,
    loading,
    login,
    signup,
    logout,
    verifyPassword,
    sendOtp,
    verifyOtp,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export { AuthContext };

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
}
