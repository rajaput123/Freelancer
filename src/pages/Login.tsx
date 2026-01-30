import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Phone, Lock, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MobileLayout } from '@/components/layout/MobileLayout';
import { useApp } from '@/contexts/AppContext';
import { cn } from '@/lib/utils';

export default function Login() {
  const navigate = useNavigate();
  const { setAuthenticated, setProfile } = useApp();
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Mock login - in real app, this would call an API
    // For demo, set mock profile data
    setAuthenticated(true);
    setProfile({
      id: '1',
      fullName: 'Ramesh Kumar',
      phone: phone ? `+91 ${phone}` : '+91 98765 43210',
      photoUrl: undefined,
      city: 'Chennai',
      languages: ['Tamil', 'Hindi', 'English'],
      services: ['consultant', 'accountant', 'graphic_designer'],
      experienceYears: { consultant: 8, accountant: 5, graphic_designer: 6 },
      status: 'PUBLISHED',
      createdAt: '2024-01-15',
      updatedAt: '2024-01-20',
      bio: 'Experienced business consultant and designer with 8+ years of expertise in helping businesses grow and succeed. Specialized in financial consulting, branding, and digital solutions.',
      availability: [
        { startDate: '2024-02-01', endDate: '2024-02-29', available: true },
      ],
    });
    navigate('/dashboard');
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
            Welcome Back!
          </h2>
          <p className="text-sm text-on-surface-variant">
            Sign in to continue to your account
          </p>
        </div>

        {/* Login Form - Mobile Optimized */}
        <div className="mt-8 flex-1 animate-fade-in-up relative z-10" style={{ animationDelay: '0.2s' }}>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-sm text-on-surface font-semibold mb-2 block">
                Phone Number
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10">
                  <Phone className="w-5 h-5 text-on-surface-variant" />
                </div>
                <Input
                  type="tel"
                  placeholder="98765 43210"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value.replace(/\D/g, '').slice(0, 10));
                    setError('');
                  }}
                  className="h-12 pl-12 pr-4 bg-white border-2 border-border rounded-lg text-base focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            <div>
              <label className="text-sm text-on-surface font-semibold mb-2 block">
                Password
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10">
                  <Lock className="w-5 h-5 text-on-surface-variant" />
                </div>
                <Input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError('');
                  }}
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

            {error && (
              <div className="rounded-lg bg-error/10 border-2 border-error/30 p-3">
                <p className="text-sm text-error font-medium">{error}</p>
              </div>
            )}

            <div className="flex items-center justify-end">
              <Link
                to="/forgot-password"
                className="text-sm text-primary font-semibold hover:underline py-2"
              >
                Forgot Password?
              </Link>
            </div>

            <Button
              type="submit"
              className="w-full h-12 bg-primary text-primary-foreground shadow-md hover:shadow-lg text-base font-semibold rounded-lg transition-all mt-2"
            >
              Sign In
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-on-surface-variant">
              Don't have an account?{' '}
              <Link to="/onboarding" className="text-primary font-bold hover:underline">
                Sign Up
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
