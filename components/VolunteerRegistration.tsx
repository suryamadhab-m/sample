import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { HandHeart, ArrowLeft, X, Plus } from 'lucide-react';
import { PageType } from '../App';

interface VolunteerRegistrationProps {
  onNavigate: (page: PageType) => void;
}

const availableSkills = [
  'Web Development', 'Graphic Design', 'Marketing', 'Data Analysis', 'Project Management',
  'Writing', 'Photography', 'Social Media', 'Fundraising', 'Teaching', 'Translation',
  'Accounting', 'Legal', 'Healthcare', 'Event Planning', 'Research', 'Video Editing',
  'Public Speaking', 'Grant Writing', 'Community Outreach'
];

export function VolunteerRegistration({ onNavigate }: VolunteerRegistrationProps) {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    fullName: '',
    location: '',
    bio: ''
  });
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [customSkill, setCustomSkill] = useState('');
  const [errors, setErrors] = useState({
    username: '',
    email: '',
    password: '',
    fullName: '',
    skills: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const addSkill = (skill: string) => {
    if (!selectedSkills.includes(skill)) {
      setSelectedSkills(prev => [...prev, skill]);
      if (errors.skills) {
        setErrors(prev => ({ ...prev, skills: '' }));
      }
    }
  };

  const removeSkill = (skill: string) => {
    setSelectedSkills(prev => prev.filter(s => s !== skill));
  };

  const addCustomSkill = () => {
    if (customSkill.trim() && !selectedSkills.includes(customSkill.trim())) {
      addSkill(customSkill.trim());
      setCustomSkill('');
    }
  };

  const validateForm = () => {
    const newErrors = {
      username: '',
      email: '',
      password: '',
      fullName: '',
      skills: ''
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
    if (selectedSkills.length === 0) {
      newErrors.skills = 'Please select at least one skill';
    }

    setErrors(newErrors);
    return !Object.values(newErrors).some(error => error);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      // Handle registration logic here
      console.log('Volunteer registration:', { ...formData, skills: selectedSkills });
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
            <div className="w-16 h-16 mx-auto mb-4 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:rotate-12" style={{ backgroundColor: '#2563EB' }}>
              <HandHeart className="w-8 h-8 text-white transition-all duration-300 hover:scale-110" />
            </div>
            <h1 className="text-2xl mb-2 transition-all duration-300 hover:scale-105 hover:text-blue-600" style={{ color: '#1F2937' }}>Create an Account as Volunteer</h1>
            <p className="transition-all duration-300 hover:text-gray-600 hover:scale-102" style={{ color: '#6B7280' }}>Join our community of skilled volunteers making a difference.</p>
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
                  placeholder="your.email@example.com"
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
                <Label htmlFor="fullName">Full Name *</Label>
                <Input
                  id="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => handleInputChange('fullName', e.target.value)}
                  className={`w-full ${errors.fullName ? 'border-red-500' : ''}`}
                  placeholder="Your full name"
                />
                {errors.fullName && (
                  <p className="text-sm text-red-500">{errors.fullName}</p>
                )}
              </div>
            </div>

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

            <div className="space-y-3">
              <Label>Skills *</Label>
              {errors.skills && (
                <p className="text-sm text-red-500 animate-in slide-in-from-left-1 duration-300">{errors.skills}</p>
              )}
              
              {/* Selected Skills */}
              {selectedSkills.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-3">
                  {selectedSkills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="flex items-center gap-1 px-3 py-1 transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-md"
                      style={{ backgroundColor: '#EFF6FF', color: '#2563EB' }}
                    >
                      {skill}
                      <button
                        type="button"
                        onClick={() => removeSkill(skill)}
                        className="ml-1 hover:text-red-500 transition-all duration-300 ease-in-out hover:scale-125"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              )}

              {/* Available Skills */}
              <div className="flex flex-wrap gap-2 mb-3">
                {availableSkills
                  .filter(skill => !selectedSkills.includes(skill))
                  .map((skill) => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className="cursor-pointer hover:bg-blue-50 transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-md hover:border-blue-300 active:scale-95"
                      onClick={() => addSkill(skill)}
                    >
                      {skill}
                    </Badge>
                  ))}
              </div>

              {/* Custom Skill Input */}
              <div className="flex gap-2">
                <Input
                  type="text"
                  value={customSkill}
                  onChange={(e) => setCustomSkill(e.target.value)}
                  placeholder="Add a custom skill"
                  className="flex-1"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addCustomSkill())}
                />
                <Button
                  type="button"
                  onClick={addCustomSkill}
                  variant="outline"
                  className="px-3 transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-md active:scale-95"
                >
                  <Plus className="w-4 h-4 transition-transform duration-300 hover:rotate-180" />
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="bio">Bio (Optional)</Label>
              <Textarea
                id="bio"
                value={formData.bio}
                onChange={(e) => handleInputChange('bio', e.target.value)}
                className="w-full"
                placeholder="Tell us about yourself, your experience, and what motivates you to volunteer..."
                rows={4}
              />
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
                onClick={() => onNavigate('volunteer-login')}
                className="text-blue-600 hover:text-blue-800 underline transition-all duration-300 ease-in-out hover:scale-105"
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