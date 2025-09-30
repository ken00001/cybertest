import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import apiService from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Check authentication status on mount
  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        const token = localStorage.getItem('admin_token');
        if (token) {
          // Verify token with server
          const profile = await apiService.getProfile();
          setUser(profile.data || profile);
          setIsAuthenticated(true);
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        // Clear invalid token
        localStorage.removeItem('admin_token');
        localStorage.removeItem('admin_user');
      } finally {
        setIsLoading(false);
      }
    };

    checkAuthStatus();
  }, []);

  const login = useCallback(async (email, password) => {
    try {
      const response = await apiService.signin(email, password);
      
      if (response.success) {
        // Handle successful login like the old admin panel
        const token = response.data?.user_arr?.token || 'admin_token';
        const userData = response.data?.user_arr || {};
        
        localStorage.setItem('admin_token', token);
        localStorage.setItem('admin_user', JSON.stringify(userData));
        localStorage.setItem('userId', userData.user_id);
        localStorage.setItem('UserType', userData.user_type);
        
        // Fetch complete user profile data
        try {
          const profileResponse = await apiService.getProfile();
          if (profileResponse.success && profileResponse.data?.user_arr) {
            const completeUserData = profileResponse.data.user_arr;
            setUser(completeUserData);
            localStorage.setItem('admin_user', JSON.stringify(completeUserData));
          } else {
            setUser(userData);
          }
        } catch (profileError) {
          console.warn('Could not fetch profile data:', profileError);
          setUser(userData);
        }
        
        setIsAuthenticated(true);
        
        return { success: true, user: userData };
      } else {
        // Handle failed login like the old admin panel
        const errorMessage = response.message || 'Login failed';
        return { success: false, message: errorMessage, key: response.key };
      }
    } catch (error) {
      console.error('Login error:', error);
      return { 
        success: false, 
        message: error.message || 'Login failed. Please try again.' 
      };
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
    localStorage.removeItem('userId');
    localStorage.removeItem('UserType');
    setUser(null);
    setIsAuthenticated(false);
  }, []);

  const updateProfile = useCallback(async (profileData) => {
    try {
      const response = await apiService.editProfile(profileData);
      if (response.success) {
        setUser(prev => ({ ...prev, ...profileData }));
        return { success: true };
      }
      return { success: false, message: response.message };
    } catch (error) {
      console.error('Profile update error:', error);
      return { success: false, message: error.message };
    }
  }, []);

  const changePassword = useCallback(async (currentPassword, newPassword) => {
    try {
      const response = await apiService.changePassword(currentPassword, newPassword);
      return { success: response.success, message: response.message };
    } catch (error) {
      console.error('Password change error:', error);
      return { success: false, message: error.message };
    }
  }, []);

  const value = {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
    updateProfile,
    changePassword,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
