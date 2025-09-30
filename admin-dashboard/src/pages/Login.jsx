import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { TextField } from '../components/ui/TextField';
import { ButtonLoader } from '../components/ui/Loader';
import { useToastContext } from '../contexts/ToastContext';
import apiService from '../services/api';

export const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const toast = useToastContext();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const response = await apiService.signin(formData.email, formData.password);
      
      if (response.success) {
        // Store authentication token
        localStorage.setItem('admin_token', response.token || 'admin_token');
        localStorage.setItem('admin_user', JSON.stringify(response.user || {}));
        toast.success('Login successful! Welcome back.');
        setIsLoading(false);
        navigate('/');
      } else {
        toast.error(response.message || 'Invalid credentials. Please try again.');
        setIsLoading(false);
      }
    } catch (error) {
      console.error('Login error:', error);
      toast.error('Login failed. Please check your credentials and try again.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-light flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <img src="/logo.png" alt="PopyLi" className="w-24 h-24 mx-auto mb-4" />
          <p className="text-gray-600 mt-2">Admin Dashboard</p>
        </div>

        {/* Login Form */}
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-gray-900">Welcome Back</CardTitle>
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
                value={formData.email}
                onChange={handleInputChange}
                icon={Mail}
                placeholder="Enter your email"
              />

              {/* Password Field */}
              <TextField
                id="password"
                name="password"
                type="password"
                label="Password"
                required
                value={formData.password}
                onChange={handleInputChange}
                icon={Lock}
                showPasswordToggle={true}
                placeholder="Enter your password"
              />


              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center justify-center">
                    <ButtonLoader size="sm" />
                    <span className="ml-2">Signing In...</span>
                  </div>
                ) : (
                  'Sign In'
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
