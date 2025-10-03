import React from "react";
import { useNavigate } from "react-router-dom";
import { Lock, Mail } from "lucide-react";
import { Button } from "../components/common/Button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/common/Card";
import { TextField } from "../components/common/TextField";
import { ButtonLoader } from "../components/common/Loader";
import { useAuth } from "../contexts/AuthContext";
import { useForm } from "../hooks/useForm";
import { useApi } from "../hooks/useApi";
import { useToastContext } from "../contexts/ToastContext";
import { validationSchemas } from "../utils/validation";

export const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { execute, loading } = useApi();
  const toast = useToastContext();

  const { values, errors, touched, handleChange, handleBlur, validateForm } =
    useForm({ email: "", password: "" }, validationSchemas.login);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const result = await execute(() => login(values.email, values.password), {
      showLoading: true,
      showSuccess: false, // Don't show success toast here, let the auth context handle it
      showError: true,
      onSuccess: () => {
        navigate("/");
      },
    });

    // Only show success message if login was actually successful
    if (result.success) {
      toast.success("Login successful! Welcome back.");
    }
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
              Welcome Back
            </CardTitle>
            <p className="text-gray-600">Sign in to your admin account</p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Field */}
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

              {/* Password Field */}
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

              {/* Submit Button */}
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? (
                  <div className="flex items-center justify-center">
                    <ButtonLoader size="sm" />
                    <span className="ml-2">Signing In...</span>
                  </div>
                ) : (
                  "Sign In"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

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
