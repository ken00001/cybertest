import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, Mail, Shield } from "lucide-react";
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
import { useAuthContext } from "../context/AuthContext";

export const Login = () => {
  const navigate = useNavigate();
  const toast = useToastContext();
  const { verifyPassword, sendOtp, verifyOtp } = useAuthContext();
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  // Use different validation schemas based on step
  const step1Form = useForm({ email: "", password: "" }, validationSchemas.loginStep1);
  const step2Form = useForm({ otp: "" }, validationSchemas.loginStep2);

  const handleStep1Submit = async (e) => {
    e.preventDefault();
    if (!step1Form.validateForm()) {
      return;
    }
    try {
      setIsLoading(true);
      // Step 1: Verify email and password (without creating session)
      await verifyPassword(step1Form.values.email, step1Form.values.password);
      
      // If password is correct, send OTP and move to step 2
      await sendOtp(step1Form.values.email);
      toast?.success?.("Verification code sent to your email");
      setStep(2);
    } catch (error) {
      console.error(error);
      // Provide user-friendly error messages
      let errorMessage = "Login failed. Please check your credentials.";
      if (error.message) {
        if (error.message.includes("Invalid login credentials") || error.message.includes("invalid_credentials")) {
          errorMessage = "Email or password incorrect";
        } else {
          errorMessage = error.message;
        }
      }
      toast?.error?.(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStep2Submit = async (e) => {
    e.preventDefault();
    if (!step2Form.validateForm()) {
      return;
    }
    try {
      setIsLoading(true);
      // Step 2: Verify OTP - this will create the session if successful
      await verifyOtp(step1Form.values.email, step2Form.values.otp);
      
      // AuthContext will automatically update user state via onAuthStateChange
      // Navigate to dashboard on successful OTP verification
      navigate("/");
    } catch (error) {
      console.error(error);
      // Provide user-friendly error messages
      let errorMessage = "Invalid verification code. Please try again.";
      if (error.message) {
        if (error.message.includes("token") || error.message.includes("OTP") || error.message.includes("code")) {
          errorMessage = "Invalid verification code. Please try again.";
        } else {
          errorMessage = error.message;
        }
      }
      toast?.error?.(errorMessage);
      // Clear OTP field on error
      step2Form.setFieldValue("otp", "");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    try {
      setIsLoading(true);
      await sendOtp(step1Form.values.email);
      toast?.success?.("Verification code resent to your email");
      // Clear OTP field
      step2Form.setFieldValue("otp", "");
    } catch (error) {
      console.error(error);
      toast?.error?.(error.message || "Failed to resend code. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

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
                  value={step1Form.values.email}
                  onChange={step1Form.handleChange}
                  onBlur={step1Form.handleBlur}
                  icon={Mail}
                  placeholder="Enter your email"
                  error={step1Form.touched.email && step1Form.errors.email}
                />

                <TextField
                  id="password"
                  name="password"
                  type="password"
                  label="Password"
                  required
                  value={step1Form.values.password}
                  onChange={step1Form.handleChange}
                  onBlur={step1Form.handleBlur}
                  icon={Lock}
                  showPasswordToggle={true}
                  placeholder="Enter your password"
                  error={step1Form.touched.password && step1Form.errors.password}
                />

                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? (
                    <div className="flex items-center justify-center">
                      <ButtonLoader size="sm" />
                      <span className="ml-2">Verifying with email and password...</span>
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
                    We sent a 6-digit verification code to:
                  </p>
                  <p className="font-medium text-gray-900">{step1Form.values.email}</p>
                </div>

                <TextField
                  id="otp"
                  name="otp"
                  type="text"
                  label="Verification Code"
                  required
                  value={step2Form.values.otp}
                  onChange={(e) => {
                    // Only allow digits and limit to 4 characters
                    const numericValue = e.target.value
                      .replace(/\D/g, "")
                      .slice(0, 6);
                    step2Form.handleChange({
                      target: { name: "otp", value: numericValue },
                    });
                  }}
                  onBlur={step2Form.handleBlur}
                  placeholder="Enter 6-digit code"
                  error={step2Form.touched.otp && step2Form.errors.otp}
                  maxLength={6}
                />

                <Button
                  type="submit"
                  className="w-full"
                  disabled={isLoading || step2Form.values.otp.length !== 6}
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center">
                      <ButtonLoader size="sm" />
                      <span className="ml-2">Verifying with OTP...</span>
                    </div>
                  ) : (
                    "Verify & Login"
                  )}
                </Button>

                <div className="text-center">
                  <button
                    type="button"
                    onClick={handleResendOTP}
                    className="text-sm text-primary hover:text-primary-dark disabled:opacity-50"
                  >
                    Didn't receive the code? Resend
                  </button>
                </div>

                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => {
                      setStep(1);
                      // Clear OTP when going back
                      step2Form.setFieldValue("otp", "");
                    }}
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
