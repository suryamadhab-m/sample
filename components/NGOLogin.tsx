import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { Building2, ArrowLeft } from 'lucide-react';
import { PageType } from '../App';

interface NGOLoginProps {
  onNavigate: (page: PageType) => void;
}

export function NGOLogin({ onNavigate }: NGOLoginProps) {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [errors, setErrors] = useState({
    username: '',
    password: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {
      username: '',
      password: ''
    };

    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return !newErrors.username && !newErrors.password;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      // Handle login logic here
      console.log('NGO login:', formData);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        {/* Back button */}
        <button
          onClick={() => onNavigate('landing')}
          className="flex items-center space-x-2 mb-8 text-gray-600 hover:text-gray-800 transition-all duration-300 ease-in-out hover:scale-105 hover:-translate-x-1 group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
          <span>Back to Home</span>
        </button>

        <Card className="p-8 bg-white shadow-xl border-0 transition-all duration-500 ease-in-out hover:shadow-2xl hover:scale-105">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:rotate-12" style={{ backgroundColor: '#10B981' }}>
              <Building2 className="w-8 h-8 text-white transition-all duration-300 hover:scale-110" />
            </div>
            <h1 className="text-2xl mb-2 transition-all duration-300 hover:scale-105 hover:text-green-600" style={{ color: '#1F2937' }}>Login as NGO</h1>
            <p className="transition-all duration-300 hover:text-gray-600 hover:scale-102" style={{ color: '#6B7280' }}>Welcome back! Please sign in to your organization account.</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                type="text"
                value={formData.username}
                onChange={(e) => handleInputChange('username', e.target.value)}
                className={`w-full ${errors.username ? 'border-red-500' : ''}`}
                placeholder="Enter your username"
              />
              {errors.username && (
                <p className="text-sm text-red-500 animate-in slide-in-from-left-1 duration-300">{errors.username}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                className={`w-full ${errors.password ? 'border-red-500' : ''}`}
                placeholder="Enter your password"
              />
              {errors.password && (
                <p className="text-sm text-red-500 animate-in slide-in-from-left-1 duration-300">{errors.password}</p>
              )}
            </div>

            <div className="space-y-4">
              <Button
                type="submit"
                className="w-full py-3 transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg active:scale-95"
                style={{ backgroundColor: '#10B981', color: 'white' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#059669';
                  e.currentTarget.style.transform = 'scale(1.05) translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#10B981';
                  e.currentTarget.style.transform = 'scale(1) translateY(0)';
                }}
              >
                Login
              </Button>
              
              <div className="text-right">
                <button
                  type="button"
                  onClick={() => onNavigate('ngo-forgot-password')}
                  className="hover:text-green-800 underline transition-all duration-300 ease-in-out hover:scale-105"
                  style={{ color: '#10B981' }}
                >
                  Forgot password?
                </button>
              </div>
            </div>
          </form>

          {/* Footer */}
          <div className="mt-6 text-center">
            <p className="transition-all duration-300 hover:scale-102" style={{ color: '#6B7280' }}>
              Don't have an account?{' '}
              <button
                onClick={() => onNavigate('ngo-register')}
                className="hover:text-green-800 underline transition-all duration-300 ease-in-out hover:scale-105"
                style={{ color: '#10B981' }}
              >
                Create an account for NGO
              </button>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}