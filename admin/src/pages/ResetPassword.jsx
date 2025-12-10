import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Lock, AlertCircle } from "lucide-react";
import { Button } from "../components/ui/Button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/Card";
import { TextField } from "../components/ui/TextField";
import { ButtonLoader } from "../components/ui/Loader";
import { useForm } from "../hooks/useForm";
import { useToastContext } from "../context/ToastContext";
import { validationSchemas } from "../utils/validation";
import { supabase } from "../services/supabase";
import { getStudentByEmail, updateStudentRoleByEmail } from "../services/api.service";

export const ResetPassword = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const toast = useToastContext();
  const [isLoading, setIsLoading] = useState(false);
  const [isValidating, setIsValidating] = useState(true);
  const [isValidToken, setIsValidToken] = useState(false);
  const [error, setError] = useState(null);

  const form = useForm(
    { password: "", confirmPassword: "" },
    validationSchemas.resetPassword
  );

  useEffect(() => {
    // Check if we have hash fragments from Supabase (access_token, type=recovery)
    // This is used in the implicit flow
    const hashParams = new URLSearchParams(window.location.hash.substring(1));
    const accessToken = hashParams.get("access_token");

    const tokenHash = searchParams.get("token_hash") || searchParams.get("token");
    const queryType = searchParams.get("type");

    const validateAndSetSession = async () => {
      try {
        setIsValidating(true);
        setError(null);
        
        if (tokenHash && queryType === "recovery") {
          // Verify the OTP token hash to create a session
          const { data, error: verifyError } = await supabase.auth.verifyOtp({
            token_hash: tokenHash,
            type: "recovery",
          });
          console.log("verifyError", verifyError);
          console.log("data", data);

          if (verifyError) {
            throw verifyError;
          }

          if (data?.session) {
            setIsValidToken(true);
            return;
          } else {
            throw new Error("Failed to verify reset token");
          }
        }
        // No valid token found
        throw new Error("Invalid or expired reset link. Please request a new one.");
      } catch (err) {
        console.error("Token validation error:", err);
        let errorMessage = err.message || "Invalid or expired reset link. Please request a new password reset.";
        
        // Provide more helpful error messages
        if (err.message?.includes("expired") || err.message?.includes("invalid")) {
          errorMessage = "This password reset link has expired or is invalid. Please request a new one.";
        } else if (!tokenHash && !accessToken) {
          errorMessage = "No reset token found in the URL. Make sure you clicked the link from your email.";
        }
        
        setError(errorMessage);
        setIsValidToken(false);
      } finally {
        setIsValidating(false);
      }
    };

    validateAndSetSession();
  }, [searchParams]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.validateForm()) {
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      // Update the user's password
      const { data, error: updateError } = await supabase.auth.updateUser({
        password: form.values.password,
      });

      if (updateError) {
        throw updateError;
      }

      if (data?.user) {
        // Check if there is a row in students table and update role to "admin"
        if (data.user.email) {
          const { data: studentData, error: studentError } = await getStudentByEmail(data.user.email);
          
          if (!studentError && studentData) {
            // Update the student's role to "admin"
            const { error: updateRoleError } = await updateStudentRoleByEmail(data.user.email, "admin");
            
            if (updateRoleError) {
              console.error("Error updating student role:", updateRoleError);
              // Don't throw error, just log it - password reset was successful
            }
          }
        }
        
        toast?.success?.("Password reset successfully! Redirecting to login...");
        // Sign out and redirect to login after a short delay
        await supabase.auth.signOut();
        setTimeout(() => {
          navigate("/login");
        }, 2000);
      } else {
        throw new Error("Failed to update password");
      }
    } catch (err) {
      console.error("Password reset error:", err);
      let errorMessage = "Failed to reset password. Please try again.";
      if (err.message) {
        if (err.message.includes("session") || err.message.includes("expired")) {
          errorMessage = "Your reset link has expired. Please request a new one.";
        } else if (err.message.includes("password")) {
          errorMessage = err.message;
        } else {
          errorMessage = err.message;
        }
      }
      setError(errorMessage);
      toast?.error?.(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  if (isValidating) {
    return (
      <div className="min-h-screen bg-light flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <Card>
            <CardContent className="py-12">
              <div className="text-center">
                <ButtonLoader size="md" />
                <p className="mt-4 text-gray-600">Validating reset link...</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (!isValidToken) {
    return (
      <div className="min-h-screen bg-light flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="text-center mb-8">
            <img
              src="/admin/EyeRL.png"
              alt="PopyLi"
              className="w-24 h-24 mx-auto mb-4"
            />
            <p className="text-gray-600 mt-2">Admin Dashboard</p>
          </div>

          <Card>
            <CardHeader className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
                <AlertCircle className="w-8 h-8 text-red-600" />
              </div>
              <CardTitle className="text-2xl font-bold text-gray-900">
                Invalid Reset Link
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center space-y-4">
                <p className="text-gray-600">{error || "This password reset link is invalid or has expired."}</p>
                <Button
                  onClick={() => navigate("/login")}
                  className="w-full"
                >
                  Back to Login
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <img
            src="/admin/EyeRL.png"
            alt="PopyLi"
            className="w-24 h-24 mx-auto mb-4"
          />
          <p className="text-gray-600 mt-2">Admin Dashboard</p>
        </div>

        {/* Reset Password Form */}
        <Card>
          <CardHeader className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
              <Lock className="w-8 h-8 text-blue-600" />
            </div>
            <CardTitle className="text-2xl font-bold text-gray-900">
              Reset Your Password
            </CardTitle>
            <p className="text-gray-600">
              Enter your new password below
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start">
                  <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 mr-3 flex-shrink-0" />
                  <p className="text-sm text-red-800">{error}</p>
                </div>
              )}

              <TextField
                id="password"
                name="password"
                type="password"
                label="New Password"
                required
                value={form.values.password}
                onChange={form.handleChange}
                onBlur={form.handleBlur}
                icon={Lock}
                showPasswordToggle={true}
                placeholder="Enter your new password"
                error={form.touched.password && form.errors.password}
                helperText="Must be at least 8 characters with uppercase, lowercase, and number"
              />

              <TextField
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                label="Confirm New Password"
                required
                value={form.values.confirmPassword}
                onChange={form.handleChange}
                onBlur={form.handleBlur}
                icon={Lock}
                showPasswordToggle={true}
                placeholder="Confirm your new password"
                error={form.touched.confirmPassword && form.errors.confirmPassword}
              />

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  <div className="flex items-center justify-center">
                    <ButtonLoader size="sm" />
                    <span className="ml-2">Resetting password...</span>
                  </div>
                ) : (
                  "Reset Password"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Security Notice */}
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">
            🔒 Choose a strong password to keep your account secure
          </p>
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-sm text-gray-500">
            © 2025 PopyLi. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

