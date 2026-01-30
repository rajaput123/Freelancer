import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Phone, Lock, ArrowRight, Eye, EyeOff, User, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MobileLayout } from '@/components/layout/MobileLayout';
import { useApp } from '@/contexts/AppContext';

export default function Register() {
  const navigate = useNavigate();
  const { setAuthenticated, setProfile } = useApp();
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Mock registration - in real app, this would call an API
    // Set basic profile data, user will complete onboarding
    setAuthenticated(true);
    setProfile({
      id: '1',
      fullName: formData.fullName || 'New User',
      phone: formData.phone ? `+91 ${formData.phone}` : '+91 98765 43210',
      photoUrl: undefined,
      city: '',
      languages: [],
      services: [],
      experienceYears: {},
      status: 'PROFILE_INCOMPLETE',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    navigate('/onboarding');
  };

  return (
    <MobileLayout>
      <div className="min-h-screen bg-white flex flex-col px-5 py-8 relative overflow-hidden">
        {/* Decorative Background Pattern - Subtle for Mobile */}
        <div className="absolute inset-0 opacity-3 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64">
            <div className="w-full h-full rounded-full border-2 border-primary/10" style={{
              background: 'radial-gradient(circle, transparent 30%, rgba(139, 69, 19, 0.03) 30%, rgba(139, 69, 19, 0.03) 70%, transparent 70%, transparent)',
              backgroundSize: '30px 30px'
            }}></div>
          </div>
        </div>

        {/* Logo & Branding - Mobile Optimized */}
        <div className="text-center pt-6 pb-4 animate-fade-in relative z-10">
          <div className="w-20 h-20 mx-auto mb-4 rounded-xl bg-primary flex items-center justify-center shadow-md">
            <span className="text-3xl">💼</span>
          </div>
          <h1 className="text-2xl text-on-surface font-bold mb-1">Keehoo</h1>
          <p className="text-base text-on-surface-variant font-medium">Freelancer Platform</p>
        </div>

        {/* Welcome Message - Mobile Typography */}
        <div className="text-center animate-fade-in-up relative z-10" style={{ animationDelay: '0.1s' }}>
          <h2 className="text-xl text-on-surface font-bold mb-2 leading-tight">
            Create Account
          </h2>
          <p className="text-sm text-on-surface-variant">
            Join thousands of freelancers
          </p>
        </div>

        {/* Registration Form - Mobile Optimized */}
        <div className="mt-6 flex-1 animate-fade-in-up relative z-10" style={{ animationDelay: '0.2s' }}>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm text-on-surface font-semibold mb-2 block">
                Full Name *
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10">
                  <User className="w-5 h-5 text-on-surface-variant" />
                </div>
                <Input
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={(e) => handleChange('fullName', e.target.value)}
                  className="h-12 pl-12 pr-4 bg-white border-2 border-border rounded-lg text-base focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            <div>
              <label className="text-sm text-on-surface font-semibold mb-2 block">
                Phone Number *
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10">
                  <Phone className="w-5 h-5 text-on-surface-variant" />
                </div>
                <Input
                  type="tel"
                  placeholder="98765 43210"
                  value={formData.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  className="h-12 pl-12 pr-4 bg-white border-2 border-border rounded-lg text-base focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            <div>
              <label className="text-sm text-on-surface font-semibold mb-2 block">
                Email Address *
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10">
                  <Mail className="w-5 h-5 text-on-surface-variant" />
                </div>
                <Input
                  type="email"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className="h-12 pl-12 pr-4 bg-white border-2 border-border rounded-lg text-base focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            <div>
              <label className="text-sm text-on-surface font-semibold mb-2 block">
                Password *
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10">
                  <Lock className="w-5 h-5 text-on-surface-variant" />
                </div>
                <Input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={(e) => handleChange('password', e.target.value)}
                  className="h-12 pl-12 pr-12 bg-white border-2 border-border rounded-lg text-base focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div>
              <label className="text-sm text-on-surface font-semibold mb-2 block">
                Confirm Password *
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10">
                  <Lock className="w-5 h-5 text-on-surface-variant" />
                </div>
                <Input
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={(e) => handleChange('confirmPassword', e.target.value)}
                  className="h-12 pl-12 pr-12 bg-white border-2 border-border rounded-lg text-base focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors"
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg bg-surface-variant border border-border">
              <input
                type="checkbox"
                id="agree"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-0.5 w-5 h-5 rounded border-2 border-border text-primary focus:ring-2 focus:ring-primary/20 cursor-pointer flex-shrink-0"
              />
              <label htmlFor="agree" className="text-sm text-on-surface-variant flex-1 cursor-pointer leading-relaxed">
                I agree to the{' '}
                <Link to="/terms" className="text-primary font-semibold hover:underline">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link to="/privacy" className="text-primary font-semibold hover:underline">
                  Privacy Policy
                </Link>
              </label>
            </div>

            <Button
              type="submit"
              className="w-full h-12 bg-primary text-primary-foreground shadow-md hover:shadow-lg text-base font-semibold rounded-lg transition-all mt-2"
            >
              Create Account
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-on-surface-variant">
              Already have an account?{' '}
              <Link to="/login" className="text-primary font-bold hover:underline">
                Sign In
              </Link>
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-border">
            <Link
              to="/invite"
              className="block text-center text-sm text-on-surface-variant hover:text-primary font-medium transition-colors py-2"
            >
              Have an invite code? Enter here
            </Link>
          </div>
        </div>
      </div>
    </MobileLayout>
  );
}
