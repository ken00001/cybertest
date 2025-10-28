import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import apiService from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Session timeout management
  const SESSION_TIMEOUT = 15 * 60 * 1000; // 15 minutes in milliseconds
  const [timeoutId, setTimeoutId] = useState(null);

  // Logout function
  const logout = useCallback(() => {
    console.log("Logging out user due to session timeout");
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_user");
    localStorage.removeItem("userId");
    localStorage.removeItem("UserType");
    setUser(null);
    setIsAuthenticated(false);

    // Clear any existing timeout
    if (timeoutId) {
      clearTimeout(timeoutId);
      setTimeoutId(null);
    }
  }, [timeoutId]);

  // Function to reset the session timeout
  const resetSessionTimeout = useCallback(() => {
    // Clear existing timeout
    if (timeoutId) {
      clearTimeout(timeoutId);
    }

    // Set new timeout only if authenticated
    if (isAuthenticated) {
      console.log("Setting session timeout for 15 minutes");
      const newTimeoutId = setTimeout(() => {
        console.log("Session expired due to inactivity - logging out");
        logout();
        // Show a notification to the user
        alert(
          "Your session has expired due to inactivity. Please log in again."
        );
      }, SESSION_TIMEOUT);

      setTimeoutId(newTimeoutId);
    }
  }, [isAuthenticated, SESSION_TIMEOUT, logout]);

  // Function to update last activity time
  const updateActivity = useCallback(() => {
    console.log("User activity detected - resetting session timeout");
    resetSessionTimeout();
  }, [resetSessionTimeout]);

  // Set up activity listeners when authenticated
  useEffect(() => {
    if (isAuthenticated) {
      console.log("Setting up session timeout and activity listeners");

      // Listen for user activity events
      const events = [
        "mousedown",
        "mousemove",
        "keypress",
        "scroll",
        "touchstart",
        "click",
      ];

      const handleActivity = () => {
        updateActivity();
      };

      // Add event listeners
      events.forEach((event) => {
        document.addEventListener(event, handleActivity, true);
      });

      // Initial timeout setup
      resetSessionTimeout();

      // Cleanup function
      return () => {
        console.log("Cleaning up session timeout and activity listeners");
        events.forEach((event) => {
          document.removeEventListener(event, handleActivity, true);
        });
        if (timeoutId) {
          clearTimeout(timeoutId);
          setTimeoutId(null);
        }
      };
    } else {
      // Clear timeout when not authenticated
      if (timeoutId) {
        clearTimeout(timeoutId);
        setTimeoutId(null);
      }
    }
  }, [isAuthenticated]); // Remove updateActivity and resetSessionTimeout from dependencies to prevent infinite loops

  // Check authentication status on mount
  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        const token = localStorage.getItem("admin_token");
        const storedUser = localStorage.getItem("admin_user");
        const userId = localStorage.getItem("userId");

        console.log("AuthContext checkAuthStatus:", {
          token: !!token,
          storedUser: !!storedUser,
          userId,
        });

        if (token && storedUser) {
          // CRITICAL SECURITY FIX: Verify token with server FIRST before setting authenticated
          try {
            console.log("Verifying token with server...");
            const profile = await apiService.getProfile();
            console.log("Profile response:", profile);

            if (profile.success && profile.data?.user_arr) {
              // Token is valid - proceed with authentication
              const completeUserData = profile.data.user_arr;
              console.log(
                "Token valid, setting authenticated:",
                completeUserData
              );
              setUser(completeUserData);
              setIsAuthenticated(true);

              // Update localStorage with fresh data
              localStorage.setItem(
                "admin_user",
                JSON.stringify(completeUserData)
              );
              if (completeUserData.user_id) {
                localStorage.setItem("userId", completeUserData.user_id);
              }
            } else {
              // Token is invalid - clear everything
              console.warn("Invalid token detected, clearing authentication");
              localStorage.removeItem("admin_token");
              localStorage.removeItem("admin_user");
              localStorage.removeItem("userId");
              localStorage.removeItem("UserType");
              setIsAuthenticated(false);
              setUser(null);
            }
          } catch (profileError) {
            // Server verification failed - clear authentication
            console.warn("Token verification failed:", profileError);
            localStorage.removeItem("admin_token");
            localStorage.removeItem("admin_user");
            localStorage.removeItem("userId");
            localStorage.removeItem("UserType");
            setIsAuthenticated(false);
            setUser(null);
          }
        } else {
          console.log("No token or user data found");
          setIsAuthenticated(false);
          setUser(null);
        }
      } catch (error) {
        console.error("Auth check failed:", error);
        // Clear invalid token only if we can't authenticate at all
        localStorage.removeItem("admin_token");
        localStorage.removeItem("admin_user");
        localStorage.removeItem("userId");
        localStorage.removeItem("UserType");
        setIsAuthenticated(false);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuthStatus();
  }, []);

  // Periodic token validation (every 5 minutes)
  useEffect(() => {
    if (isAuthenticated) {
      const intervalId = setInterval(async () => {
        try {
          console.log("Performing periodic token validation");
          const profile = await apiService.getProfile();
          if (!profile.success || !profile.data?.user_arr) {
            console.log("Token expired during periodic check - logging out");
            logout();
          }
        } catch (error) {
          console.log(
            "Token validation failed during periodic check - logging out"
          );
          logout();
        }
      }, 5 * 60 * 1000); // Check every 5 minutes

      return () => {
        clearInterval(intervalId);
      };
    }
  }, [isAuthenticated, logout]);

  const login = useCallback(
    async (email, password) => {
      try {
        const response = await apiService.signin(email, password);

        if (response.success) {
          // Handle successful login like the old admin panel
          const token = response.data?.user_arr?.token || "admin_token";
          const userData = response.data?.user_arr || {};

          localStorage.setItem("admin_token", token);
          localStorage.setItem("admin_user", JSON.stringify(userData));
          localStorage.setItem("userId", userData.user_id);
          localStorage.setItem("UserType", userData.user_type);

          // Fetch complete user profile data
          try {
            const profileResponse = await apiService.getProfile();
            if (profileResponse.success && profileResponse.data?.user_arr) {
              const completeUserData = profileResponse.data.user_arr;
              setUser(completeUserData);
              localStorage.setItem(
                "admin_user",
                JSON.stringify(completeUserData)
              );
            } else {
              setUser(userData);
            }
          } catch (profileError) {
            console.warn("Could not fetch profile data:", profileError);
            setUser(userData);
          }

          setIsAuthenticated(true);

          // Reset session timeout on successful login
          updateActivity();

          return { success: true, user: userData };
        } else {
          // SECURITY FIX: Always return generic error message to prevent information leakage
          return { success: false, message: "Email or password incorrect" };
        }
      } catch (error) {
        console.error("Login error:", error);
        // SECURITY FIX: Always return generic error message even for network/server errors
        return {
          success: false,
          message: "Email or password incorrect",
        };
      }
    },
    [updateActivity]
  );

  const updateProfile = useCallback(async (profileData) => {
    try {
      const response = await apiService.editProfile(profileData);
      if (response.success) {
        setUser((prev) => ({ ...prev, ...profileData }));
        return { success: true };
      }
      return { success: false, message: response.message };
    } catch (error) {
      console.error("Profile update error:", error);
      return { success: false, message: error.message };
    }
  }, []);

  const changePassword = useCallback(async (currentPassword, newPassword) => {
    try {
      const response = await apiService.changePassword(
        currentPassword,
        newPassword
      );
      return { success: response.success, message: response.message };
    } catch (error) {
      console.error("Password change error:", error);
      return { success: false, message: error.message };
    }
  }, []);

  // Function to manually trigger auth check (useful after login)
  const checkAuth = useCallback(async () => {
    const token = localStorage.getItem("admin_token");
    const storedUser = localStorage.getItem("admin_user");
    const userId = localStorage.getItem("userId");

    console.log("Manual auth check:", {
      token: !!token,
      storedUser: !!storedUser,
      userId,
      tokenValue: token ? token.substring(0, 20) + "..." : "none",
    });

    if (token && storedUser) {
      try {
        console.log("Verifying token with server...");
        const profile = await apiService.getProfile();
        console.log("Profile response:", profile);

        if (profile.success && profile.data?.user_arr) {
          const completeUserData = profile.data.user_arr;
          console.log("Token valid, setting authenticated:", completeUserData);
          setUser(completeUserData);
          setIsAuthenticated(true);
          return true;
        } else {
          console.warn("Invalid token detected");
          logout();
          return false;
        }
      } catch (profileError) {
        console.warn("Token verification failed:", profileError);
        logout();
        return false;
      }
    } else {
      console.log("No token or user data found");
      setIsAuthenticated(false);
      setUser(null);
      return false;
    }
  }, [logout]);

  const value = {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
    updateProfile,
    changePassword,
    checkAuth,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
