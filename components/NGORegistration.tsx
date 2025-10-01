import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Card } from './ui/card';
import { Building2, ArrowLeft } from 'lucide-react';
import { PageType } from '../App';

interface NGORegistrationProps {
  onNavigate: (page: PageType) => void;
}

export function NGORegistration({ onNavigate }: NGORegistrationProps) {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    fullName: '',
    location: '',
    organizationName: '',
    organizationDescription: '',
    websiteUrl: ''
  });
  const [errors, setErrors] = useState({
    username: '',
    email: '',
    password: '',
    fullName: '',
    organizationName: '',
    organizationDescription: ''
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
      email: '',
      password: '',
      fullName: '',
      organizationName: '',
      organizationDescription: ''
    };

    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }
    if (!formData.organizationName.trim()) {
      newErrors.organizationName = 'Organization name is required';
    }
    if (!formData.organizationDescription.trim()) {
      newErrors.organizationDescription = 'Organization description is required';
    }

    setErrors(newErrors);
    return !Object.values(newErrors).some(error => error);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      // Handle registration logic here
      console.log('NGO registration:', formData);
    }
  };

  return (
    <div className="min-h-screen py-12 px-6">
      <div className="max-w-2xl mx-auto">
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
            <h1 className="text-2xl mb-2 transition-all duration-300 hover:scale-105 hover:text-green-600" style={{ color: '#1F2937' }}>Create an Account for NGO</h1>
            <p className="transition-all duration-300 hover:text-gray-600 hover:scale-102" style={{ color: '#6B7280' }}>Join our platform to connect with skilled volunteers for your organization.</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="username">Username *</Label>
                <Input
                  id="username"
                  type="text"
                  value={formData.username}
                  onChange={(e) => handleInputChange('username', e.target.value)}
                  className={`w-full ${errors.username ? 'border-red-500' : ''}`}
                  placeholder="Choose a username"
                />
                {errors.username && (
                  <p className="text-sm text-red-500">{errors.username}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className={`w-full ${errors.email ? 'border-red-500' : ''}`}
                  placeholder="organization@example.com"
                />
                {errors.email && (
                  <p className="text-sm text-red-500">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="password">Password *</Label>
                <Input
                  id="password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  className={`w-full ${errors.password ? 'border-red-500' : ''}`}
                  placeholder="Create a secure password"
                />
                {errors.password && (
                  <p className="text-sm text-red-500">{errors.password}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="fullName">Contact Person Full Name *</Label>
                <Input
                  id="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => handleInputChange('fullName', e.target.value)}
                  className={`w-full ${errors.fullName ? 'border-red-500' : ''}`}
                  placeholder="Contact person's full name"
                />
                {errors.fullName && (
                  <p className="text-sm text-red-500">{errors.fullName}</p>
                )}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="location">Location (Optional)</Label>
                <Input
                  id="location"
                  type="text"
                  value={formData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  className="w-full"
                  placeholder="City, Country"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="websiteUrl">Website URL (Optional)</Label>
                <Input
                  id="websiteUrl"
                  type="url"
                  value={formData.websiteUrl}
                  onChange={(e) => handleInputChange('websiteUrl', e.target.value)}
                  className="w-full"
                  placeholder="https://www.yourorganization.org"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="organizationName">Organization Name *</Label>
              <Input
                id="organizationName"
                type="text"
                value={formData.organizationName}
                onChange={(e) => handleInputChange('organizationName', e.target.value)}
                className={`w-full ${errors.organizationName ? 'border-red-500' : ''}`}
                placeholder="Your organization's name"
              />
              {errors.organizationName && (
                <p className="text-sm text-red-500">{errors.organizationName}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="organizationDescription">Organization Description *</Label>
              <Textarea
                id="organizationDescription"
                value={formData.organizationDescription}
                onChange={(e) => handleInputChange('organizationDescription', e.target.value)}
                className={`w-full ${errors.organizationDescription ? 'border-red-500' : ''}`}
                placeholder="Describe your organization's mission, goals, and the type of work you do..."
                rows={4}
              />
              {errors.organizationDescription && (
                <p className="text-sm text-red-500">{errors.organizationDescription}</p>
              )}
            </div>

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
              Sign Up
            </Button>
          </form>

          {/* Footer */}
          <div className="mt-6 text-center">
            <p className="transition-all duration-300 hover:scale-102" style={{ color: '#6B7280' }}>
              Already have an account?{' '}
              <button
                onClick={() => onNavigate('ngo-login')}
                className="hover:text-green-800 underline transition-all duration-300 ease-in-out hover:scale-105"
                style={{ color: '#10B981' }}
              >
                Login
              </button>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}