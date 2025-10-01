import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Users, HandHeart, Globe, Twitter, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import { PageType } from '../App';

interface LandingPageProps {
  onNavigate: (page: PageType) => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#2563EB' }}>
                <HandHeart className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl transition-all duration-300 hover:scale-105 cursor-pointer" style={{ color: '#1F2937' }}>SkillBridge</h1>
            </div>
            <div className="flex space-x-4">
              <Button
                variant="outline"
                onClick={() => onNavigate('volunteer-login')}
                className="border-2 transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg active:scale-95"
                style={{ borderColor: '#2563EB', color: '#2563EB' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#2563EB';
                  e.currentTarget.style.color = 'white';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = '#2563EB';
                }}
              >
                Login as Volunteer
              </Button>
              <Button
                onClick={() => onNavigate('ngo-login')}
                style={{ backgroundColor: '#2563EB', color: 'white' }}
                className="transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg active:scale-95"
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#1E40AF';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#2563EB';
                }}
              >
                Login as NGO
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl mb-6 transition-all duration-500 hover:scale-105 hover:text-blue-600" style={{ color: '#1F2937' }}>
            Connecting Skilled Volunteers with Meaningful Opportunities
          </h2>
          <p className="text-xl mb-12 leading-relaxed max-w-3xl mx-auto transition-all duration-300 hover:text-gray-600 hover:scale-102" style={{ color: '#6B7280' }}>
            SkillBridge is the premier platform that matches talented volunteers with NGOs and nonprofits 
            that need their expertise. Make a difference while developing your skills and expanding your network.
          </p>
          
          <div className="flex justify-center space-x-6 mb-16">
            <Button
              size="lg"
              onClick={() => onNavigate('volunteer-login')}
              className="px-8 py-4 text-lg transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl active:scale-95 transform"
              style={{ backgroundColor: '#2563EB', color: 'white' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#1E40AF';
                e.currentTarget.style.transform = 'scale(1.05) translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#2563EB';
                e.currentTarget.style.transform = 'scale(1) translateY(0)';
              }}
            >
              Login as Volunteer
            </Button>
            <Button
              size="lg"
              onClick={() => onNavigate('ngo-login')}
              className="px-8 py-4 text-lg transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl active:scale-95 transform"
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
              Login as NGO
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl text-center mb-12 transition-all duration-300 hover:scale-105 hover:text-blue-600" style={{ color: '#1F2937' }}>
            How SkillBridge Works
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 text-center bg-white border-0 shadow-lg transition-all duration-300 ease-in-out hover:shadow-2xl hover:scale-105 hover:-translate-y-2 cursor-pointer group">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-12" style={{ backgroundColor: '#EFF6FF' }}>
                <Users className="w-8 h-8 transition-all duration-300 group-hover:scale-110" style={{ color: '#2563EB' }} />
              </div>
              <h4 className="text-xl mb-4 transition-colors duration-300 group-hover:text-blue-600" style={{ color: '#1F2937' }}>For Volunteers</h4>
              <p className="transition-colors duration-300 group-hover:text-gray-700" style={{ color: '#6B7280' }}>
                Create your profile, showcase your skills, and discover meaningful volunteer opportunities 
                that match your expertise and interests.
              </p>
            </Card>

            <Card className="p-8 text-center bg-white border-0 shadow-lg transition-all duration-300 ease-in-out hover:shadow-2xl hover:scale-105 hover:-translate-y-2 cursor-pointer group">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-12" style={{ backgroundColor: '#ECFDF5' }}>
                <HandHeart className="w-8 h-8 transition-all duration-300 group-hover:scale-110" style={{ color: '#10B981' }} />
              </div>
              <h4 className="text-xl mb-4 transition-colors duration-300 group-hover:text-green-600" style={{ color: '#1F2937' }}>For NGOs</h4>
              <p className="transition-colors duration-300 group-hover:text-gray-700" style={{ color: '#6B7280' }}>
                Post your projects, specify the skills you need, and connect with qualified volunteers 
                who are passionate about your cause.
              </p>
            </Card>

            <Card className="p-8 text-center bg-white border-0 shadow-lg transition-all duration-300 ease-in-out hover:shadow-2xl hover:scale-105 hover:-translate-y-2 cursor-pointer group">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-12" style={{ backgroundColor: '#FFFBEB' }}>
                <Globe className="w-8 h-8 transition-all duration-300 group-hover:scale-110" style={{ color: '#F59E0B' }} />
              </div>
              <h4 className="text-xl mb-4 transition-colors duration-300 group-hover:text-orange-600" style={{ color: '#1F2937' }}>Make Impact</h4>
              <p className="transition-colors duration-300 group-hover:text-gray-700" style={{ color: '#6B7280' }}>
                Together, create positive change in communities while building valuable professional 
                relationships and gaining new experiences.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl mb-6 transition-all duration-300 hover:scale-105 hover:text-blue-600" style={{ color: '#1F2937' }}>
            Ready to Get Started?
          </h3>
          <p className="text-lg mb-8 transition-all duration-300 hover:text-gray-600 hover:scale-102" style={{ color: '#6B7280' }}>
            Join thousands of volunteers and NGOs already making a difference through SkillBridge.
          </p>
          <div className="flex justify-center space-x-4">
            <Button
              size="lg"
              onClick={() => onNavigate('volunteer-register')}
              className="px-8 py-4 transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl active:scale-95 transform"
              style={{ backgroundColor: '#2563EB', color: 'white' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#1E40AF';
                e.currentTarget.style.transform = 'scale(1.05) translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#2563EB';
                e.currentTarget.style.transform = 'scale(1) translateY(0)';
              }}
            >
              Sign Up as Volunteer
            </Button>
            <Button
              size="lg"
              onClick={() => onNavigate('ngo-register')}
              className="px-8 py-4 transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl active:scale-95 transform"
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
              Sign Up as NGO
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t" style={{ backgroundColor: '#F8FAFC' }}>
        <div className="max-w-7xl mx-auto">
          {/* Interactive Footer Section */}
          <div className="text-center mb-8">
            {/* Connect with us section */}
            <h4 className="mb-6 transition-all duration-300 hover:text-gray-600 hover:scale-102" style={{ color: '#6B7280' }}>
              Connect with us
            </h4>
            
            {/* Social Media Icons */}
            <div className="flex justify-center space-x-4 mb-8">
              {[
                { Icon: Twitter, label: 'Twitter' },
                { Icon: Facebook, label: 'Facebook' },
                { Icon: Instagram, label: 'Instagram' },
                { Icon: Linkedin, label: 'LinkedIn' },
                { Icon: Youtube, label: 'YouTube' }
              ].map(({ Icon, label }) => (
                <button
                  key={label}
                  className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ease-in-out transform hover:scale-110 hover:shadow-lg active:scale-95"
                  style={{ 
                    backgroundColor: '#06B6D4',
                    color: 'white'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#0891B2';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#06B6D4';
                  }}
                  onClick={() => {
                    // Add a subtle bounce effect
                    const button = event?.currentTarget;
                    if (button) {
                      button.style.transform = 'scale(0.95)';
                      setTimeout(() => {
                        button.style.transform = 'scale(1.1)';
                        setTimeout(() => {
                          button.style.transform = 'scale(1)';
                        }, 100);
                      }, 100);
                    }
                  }}
                  aria-label={`Follow us on ${label}`}
                >
                  <Icon className="w-5 h-5" />
                </button>
              ))}
            </div>
            
            {/* Contact Help Team Link */}
            <a
              href="#"
              className="inline-block transition-all duration-300 ease-in-out hover:underline"
              style={{ color: '#2563EB' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#1E40AF';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#2563EB';
              }}
            >
              Contact the Help team
            </a>
          </div>
          
          {/* Copyright */}
          <div className="text-center">
            <p className="transition-all duration-300 hover:text-gray-600 hover:scale-102" style={{ color: '#6B7280' }}>
              © 2025 SkillBridge. Connecting skills with purpose.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}