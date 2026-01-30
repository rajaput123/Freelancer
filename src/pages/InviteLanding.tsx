import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Briefcase, CheckCircle, ArrowRight, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MobileLayout } from '@/components/layout/MobileLayout';

export default function InviteLanding() {
  const [inviteCode, setInviteCode] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteCode.trim()) {
      setError('Please enter your invite code');
      return;
    }
    // Validate invite code (mock)
    if (inviteCode.length < 6) {
      setError('Invalid invite code');
      return;
    }
    navigate('/onboarding');
  };

  return (
    <MobileLayout>
      <div className="flex flex-col min-h-screen px-6 py-8 bg-white">
        {/* Logo & Branding */}
        <div className="text-center pt-8">
          <div className="w-20 h-20 mx-auto mb-4 rounded-card bg-black flex items-center justify-center shadow-elevated">
            <Briefcase className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-hero text-black font-bold">Keehoo</h1>
          <p className="text-body text-gray-600 mt-1">Freelancer</p>
        </div>

        {/* Welcome Message */}
        <div className="mt-10 text-center animate-slide-up">
          <h2 className="text-section text-black font-semibold">
            You've Been Invited!
          </h2>
          <p className="text-body text-gray-600 mt-2 leading-relaxed">
            Join the trusted network for freelancers. 
            Find work, build your reputation, get paid securely.
          </p>
        </div>

        {/* Features */}
        <div className="mt-8 space-y-3 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <FeatureItem 
            icon={Shield}
            title="Verified Platform"
            description="Every freelancer is manually verified"
          />
          <FeatureItem 
            icon={Briefcase}
            title="All Types of Work"
            description="Find gigs that match your skills"
          />
          <FeatureItem 
            icon={CheckCircle}
            title="Secure Payments"
            description="Get paid on time, every time"
          />
        </div>

        {/* Invite Code Form */}
        <div className="mt-auto pt-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-label text-black font-semibold mb-2 block">
                Enter your invite code
              </label>
              <Input
                type="text"
                placeholder="e.g., INVITE-XXXXX"
                value={inviteCode}
                onChange={(e) => {
                  setInviteCode(e.target.value.toUpperCase());
                  setError('');
                }}
                className="h-14 text-center text-lg tracking-widest font-mono bg-white border-2 border-gray-200"
              />
              {error && (
                <p className="text-label text-gray-800 mt-1.5">{error}</p>
              )}
            </div>
            
            <Button 
              type="submit"
              className="w-full h-14 text-label gap-2"
            >
              Get Started
              <ArrowRight className="w-4 h-4" />
            </Button>
          </form>

          <p className="text-label text-gray-600 text-center mt-4">
            Don't have a code? Request an invite from a member.
          </p>
        </div>

        {/* Decorative Element */}
        <div className="flex items-center justify-center gap-1 mt-6 text-gray-500">
          <Zap className="w-3 h-3" />
          <span className="text-xs">Powering freelancers since 2024</span>
          <Zap className="w-3 h-3" />
        </div>
      </div>
    </MobileLayout>
  );
}

function FeatureItem({ 
  icon: Icon, 
  title, 
  description 
}: { 
  icon: React.ElementType; 
  title: string; 
  description: string;
}) {
  return (
    <div className="flex items-start gap-3 p-4 rounded-card bg-white shadow-card border border-gray-200">
      <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
        <Icon className="w-5 h-5 text-black" />
      </div>
      <div>
        <h3 className="font-semibold text-body text-black">{title}</h3>
        <p className="text-small text-gray-600 mt-0.5">{description}</p>
      </div>
    </div>
  );
}
