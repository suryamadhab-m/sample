import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { Building2, ArrowLeft, Mail } from 'lucide-react';
import { PageType } from '../App';

interface NGOForgotPasswordProps {
  onNavigate: (page: PageType) => void;
}

export function NGOForgotPassword({ onNavigate }: NGOForgotPasswordProps) {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email.trim()) {
      setError('Email is required');
      return;
    }
    
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    // Simulate password reset request
    setError('');
    setIsSubmitted(true);
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (error) {
      setError('');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        {/* Back button */}
        <button
          onClick={() => onNavigate('ngo-login')}
          className="flex items-center space-x-2 mb-8 text-gray-600 hover:text-gray-800 transition-all duration-300 ease-in-out hover:scale-105 hover:-translate-x-1 group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
          <span>Back to Login</span>
        </button>

        <Card className="p-8 bg-white shadow-xl border-0 transition-all duration-500 ease-in-out hover:shadow-2xl hover:scale-105">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:rotate-12" style={{ backgroundColor: '#10B981' }}>
              {isSubmitted ? (
                <Mail className="w-8 h-8 text-white transition-all duration-300 hover:scale-110" />
              ) : (
                <Building2 className="w-8 h-8 text-white transition-all duration-300 hover:scale-110" />
              )}
            </div>
            <h1 className="text-2xl mb-2 transition-all duration-300 hover:scale-105 hover:text-green-600" style={{ color: '#1F2937' }}>
              {isSubmitted ? 'Check Your Email' : 'Reset Your Password'}
            </h1>
            <p className="transition-all duration-300 hover:text-gray-600 hover:scale-102" style={{ color: '#6B7280' }}>
              {isSubmitted 
                ? 'We\'ve sent password reset instructions to your organization email address.'
                : 'Enter your organization email address and we\'ll send you instructions to reset your password.'
              }
            </p>
          </div>

          {!isSubmitted ? (
            <>
              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="email">Organization Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => handleEmailChange(e.target.value)}
                    className={`w-full ${error ? 'border-red-500' : ''}`}
                    placeholder="organization@example.com"
                  />
                  {error && (
                    <p className="text-sm text-red-500 animate-in slide-in-from-left-1 duration-300">{error}</p>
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
                  Send Reset Instructions
                </Button>
              </form>

              {/* Footer */}
              <div className="mt-6 text-center">
                <p className="transition-all duration-300 hover:scale-102" style={{ color: '#6B7280' }}>
                  Remember your password?{' '}
                  <button
                    onClick={() => onNavigate('ngo-login')}
                    className="hover:text-green-800 underline transition-all duration-300 ease-in-out hover:scale-105"
                    style={{ color: '#10B981' }}
                  >
                    Sign In
                  </button>
                </p>
              </div>
            </>
          ) : (
            <>
              {/* Success State */}
              <div className="space-y-6">
                <div className="p-4 rounded-lg animate-in fade-in duration-500" style={{ backgroundColor: '#ECFDF5' }}>
                  <p className="text-center transition-all duration-300 hover:scale-102" style={{ color: '#10B981' }}>
                    If an account with that email exists, you'll receive reset instructions shortly.
                  </p>
                </div>

                <Button
                  onClick={() => onNavigate('ngo-login')}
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
                  Back to Login
                </Button>

                <div className="text-center">
                  <p className="text-sm transition-all duration-300 hover:scale-102" style={{ color: '#6B7280' }}>
                    Didn't receive the email?{' '}
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="hover:text-green-800 underline transition-all duration-300 ease-in-out hover:scale-105"
                      style={{ color: '#10B981' }}
                    >
                      Try again
                    </button>
                  </p>
                </div>
              </div>
            </>
          )}
        </Card>
      </div>
    </div>
  );
}