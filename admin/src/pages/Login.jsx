import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, Mail, Shield } from "lucide-react";
import { Button } from "../components/common/Button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/common/Card";
import { TextField } from "../components/common/TextField";
import { ButtonLoader } from "../components/common/Loader";
import { useForm } from "../hooks/useForm";
import { useApi } from "../hooks/useApi";
import { useToastContext } from "../contexts/ToastContext";
import { useAuth } from "../contexts/AuthContext";
import { validationSchemas } from "../utils/validation";
import apiService from "../services/api";

export const Login = () => {
  const navigate = useNavigate();
  const { execute, loading } = useApi();
  const toast = useToastContext();
  const { checkAuth } = useAuth();

  const [step, setStep] = useState(1);
  const [userData, setUserData] = useState(null);
  const [otpSent, setOtpSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { values, errors, touched, handleChange, handleBlur, validateForm } =
    useForm({ email: "", password: "", otp: "" }, validationSchemas.login);

  // Step 1: Email and Password
  const handleStep1Submit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setIsLoading(true);
      const response = await apiService.signin(values.email, values.password);

      if (response.require_otp) {
        // OTP required - move to step 2
        setUserData({ user_id: response.user_id, email: values.email });
        setStep(2);
        setOtpSent(true);
        toast.success("Verification code sent to your email");
      } else if (response.success) {
        // Direct login success (shouldn't happen with 2FA)
        const token = response.data.user_arr.token;
        const userData = response.data.user_arr;

        localStorage.setItem("admin_token", token);
        localStorage.setItem("admin_user", JSON.stringify(userData));
        localStorage.setItem("userId", userData.user_id);
        localStorage.setItem("UserType", userData.user_type);

        toast.success("Login successful! Welcome back.");
        navigate("/");
      } else {
        // Login failed
        toast.error(response.message || "Email or password incorrect");
      }
    } catch (error) {
      console.error("Login error:", error);
      toast.error("Email or password incorrect");
    } finally {
      setIsLoading(false);
    }
  };

  // Step 2: OTP Verification
  const handleStep2Submit = async (e) => {
    e.preventDefault();

    if (!values.otp || values.otp.length !== 4) {
      toast.error("Please enter a valid 4-digit verification code");
      return;
    }

    try {
      setIsLoading(true);
      const response = await apiService.signin(
        values.email,
        values.password,
        values.otp
      );

      if (response.success) {
        // Store authentication data
        const token = response.data.user_arr.token;
        const userData = response.data.user_arr;

        console.log("Storing auth data:", { token, userData });

        localStorage.setItem("admin_token", token);
        localStorage.setItem("admin_user", JSON.stringify(userData));
        localStorage.setItem("userId", userData.user_id);
        localStorage.setItem("UserType", userData.user_type);

        console.log("Auth data stored, redirecting...");
        console.log("Token in localStorage:", localStorage.getItem("admin_token"));

        toast.success("Login successful! Welcome back.");

        // Trigger auth check to update AuthContext state
        const authSuccess = await checkAuth();
        if (authSuccess) {
          navigate("/");
        } else {
          toast.error("Authentication failed. Please try again.");
        }
      } else {
        // OTP verification failed
        toast.error(response.message || "Invalid verification code");
      }
    } catch (error) {
      console.error("OTP verification error:", error);
      toast.error("Invalid verification code");
    } finally {
      setIsLoading(false);
    }
  };

  // Resend OTP
  const handleResendOTP = async () => {
    if (!userData) return;

    const result = await execute(
      () => apiService.signin(values.email, values.password),
      {
        showLoading: true,
        showSuccess: false,
        showError: true,
        onSuccess: (response) => {
          if (response.require_otp) {
            toast.success("Verification code resent to your email");
          }
        },
      }
    );
  };

  return (
    <div className="min-h-screen bg-light flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <img
            src={`${process.env.PUBLIC_URL}/logo.png`}
            alt="PopyLi"
            className="w-24 h-24 mx-auto mb-4"
          />
          <p className="text-gray-600 mt-2">Admin Dashboard</p>
        </div>

        {/* Login Form */}
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-gray-900">
              {step === 1 ? "Welcome Back" : "Verify Your Identity"}
            </CardTitle>
            <p className="text-gray-600">
              {step === 1
                ? "Sign in to your admin account"
                : "Enter the 4-digit code sent to your email"}
            </p>
          </CardHeader>
          <CardContent>
            {step === 1 ? (
              // Step 1: Email and Password
              <form onSubmit={handleStep1Submit} className="space-y-6">
                <TextField
                  id="email"
                  name="email"
                  type="email"
                  label="Email Address"
                  required
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  icon={Mail}
                  placeholder="Enter your email"
                  error={touched.email && errors.email}
                />

                <TextField
                  id="password"
                  name="password"
                  type="password"
                  label="Password"
                  required
                  value={values.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  icon={Lock}
                  showPasswordToggle={true}
                  placeholder="Enter your password"
                  error={touched.password && errors.password}
                />

                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? (
                    <div className="flex items-center justify-center">
                      <ButtonLoader size="sm" />
                      <span className="ml-2">Signing In...</span>
                    </div>
                  ) : (
                    "Continue"
                  )}
                </Button>
              </form>
            ) : (
              // Step 2: OTP Verification
              <form onSubmit={handleStep2Submit} className="space-y-6">
                <div className="text-center mb-4">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                    <Shield className="w-8 h-8 text-blue-600" />
                  </div>
                  <p className="text-sm text-gray-600">
                    We sent a 4-digit verification code to:
                  </p>
                  <p className="font-medium text-gray-900">{values.email}</p>
                </div>

                <TextField
                  id="otp"
                  name="otp"
                  type="text"
                  label="Verification Code"
                  required
                  value={values.otp}
                  onChange={(e) => {
                    // Only allow digits and limit to 4 characters
                    const numericValue = e.target.value
                      .replace(/\D/g, "")
                      .slice(0, 4);
                    handleChange({
                      target: { name: "otp", value: numericValue },
                    });
                  }}
                  onBlur={handleBlur}
                  placeholder="Enter 4-digit code"
                  error={touched.otp && errors.otp}
                  maxLength={4}
                />

                <Button
                  type="submit"
                  className="w-full"
                  disabled={isLoading || values.otp.length !== 4}
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center">
                      <ButtonLoader size="sm" />
                      <span className="ml-2">Verifying...</span>
                    </div>
                  ) : (
                    "Verify & Login"
                  )}
                </Button>

                <div className="text-center">
                  <button
                    type="button"
                    onClick={handleResendOTP}
                    disabled={loading}
                    className="text-sm text-primary hover:text-primary-dark disabled:opacity-50"
                  >
                    Didn't receive the code? Resend
                  </button>
                </div>

                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-sm text-gray-500 hover:text-gray-700"
                  >
                    ← Back to login
                  </button>
                </div>
              </form>
            )}
          </CardContent>
        </Card>

        {/* Security Notice */}
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">
            🔒 Your admin account is protected with two-factor authentication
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
