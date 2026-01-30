import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Upload, Eye, EyeOff, Lock, Mail, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MobileLayout } from '@/components/layout/MobileLayout';
import { ProgressSteps } from '@/components/ui/ProgressSteps';
import { useOnboarding, OnboardingProvider } from '@/contexts/OnboardingContext';
import { useApp } from '@/contexts/AppContext';
import { SERVICE_CATEGORIES } from '@/types/freelancer';
import { cn } from '@/lib/utils';

const STEPS = ['Mobile', 'Profile', 'Services', 'Consent', 'KYC', 'Review'];

// Consent types for freelancers
const CONSENT_TYPES = [
  {
    id: 'DATA_PRIVACY',
    label: 'Data Privacy Policy',
    description: 'I agree to the data privacy and protection policy',
  },
  {
    id: 'TERMS_OF_SERVICE',
    label: 'Terms of Service',
    description: 'I agree to the terms and conditions of service',
  },
  {
    id: 'FREELANCER_GUIDELINES',
    label: 'Freelancer Guidelines',
    description: 'I agree to follow the freelancer guidelines and code of conduct',
  },
  {
    id: 'PAYMENT_TERMS',
    label: 'Payment Terms',
    description: 'I understand and agree to the payment terms and conditions',
  },
  {
    id: 'COMMUNICATION_PREFERENCE',
    label: 'Communication Preference',
    description: 'I consent to receive important updates and notifications',
  },
];

function OnboardingContent() {
  const navigate = useNavigate();
  const { data, updateData, nextStep, prevStep } = useOnboarding();

  const renderStep = () => {
    switch (data.step) {
      case 1:
        return <MobileVerification />;
      case 2:
        return <BasicProfile />;
      case 3:
        return <ServiceSelection />;
      case 4:
        return <ConsentManagement />;
      case 5:
        return <KYCDocumentUpload />;
      case 6:
        return <ReviewSubmit />;
      default:
        return <MobileVerification />;
    }
  };

  return (
    <MobileLayout>
      <div className="flex flex-col min-h-screen bg-white">
        {/* Header */}
        <div className="px-4 py-4 bg-white border-b border-border">
          <div className="flex items-center justify-between mb-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => data.step > 1 ? prevStep() : navigate('/login')}
              className="h-9 w-9"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <span className="text-sm font-medium text-on-surface-variant">
              Step {data.step} of {STEPS.length}
            </span>
            <div className="w-9" />
          </div>
          <ProgressSteps steps={STEPS} currentStep={data.step} />
        </div>

        {/* Content */}
        <div className="flex-1 px-5 py-6 overflow-y-auto">
          {renderStep()}
        </div>
      </div>
    </MobileLayout>
  );
}

// Step 1: Mobile Verification
function MobileVerification() {
  const { data, updateData, nextStep } = useOnboarding();
  const [phone, setPhone] = useState(data.phone?.replace('+91 ', '') || '');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(data.isPhoneVerified);
  const [timer, setTimer] = useState(0);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer(t => t - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleSendOtp = () => {
    setOtpSent(true);
    setTimer(30);
  };

  const handleVerify = () => {
    updateData({ phone: `+91 ${phone}`, isPhoneVerified: true });
    nextStep();
  };

  return (
    <div className="animate-fade-in">
      <h2 className="text-xl font-bold text-on-surface mb-2">Verify Your Mobile</h2>
      <p className="text-sm text-on-surface-variant mb-6">
        We'll send you a one-time password
      </p>

      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium mb-2 block text-on-surface">Phone Number</label>
          <div className="flex gap-2">
            <div className="h-12 px-3 bg-surface-variant rounded-lg flex items-center text-sm font-medium">
              +91
            </div>
            <Input
              type="tel"
              placeholder="98765 43210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="h-12 flex-1"
            />
          </div>
        </div>

        {!otpSent ? (
          <Button 
            onClick={handleSendOtp}
            className="w-full h-12 bg-primary text-primary-foreground"
          >
            Send OTP
          </Button>
        ) : (
          <>
            <div>
              <label className="text-sm font-medium mb-2 block text-on-surface">Enter OTP</label>
              <Input
                type="text"
                placeholder="• • • • • •"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="h-12 text-center text-xl tracking-[0.5em] font-mono"
              />
            </div>
            
            <Button 
              onClick={handleVerify}
              className="w-full h-12 bg-primary text-primary-foreground"
            >
              Verify & Continue
            </Button>

            <p className="text-center text-sm text-on-surface-variant">
              {timer > 0 ? (
                `Resend OTP in ${timer}s`
              ) : (
                <button 
                  onClick={handleSendOtp}
                  className="text-primary font-medium"
                >
                  Resend OTP
                </button>
              )}
            </p>
          </>
        )}
      </div>
    </div>
  );
}

// Step 2: Basic Profile (includes password for registration)
function BasicProfile() {
  const { data, updateData, nextStep } = useOnboarding();
  const [fullName, setFullName] = useState(data.fullName || '');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleContinue = () => {
    updateData({ fullName, email, password });
    nextStep();
  };

  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h2 className="text-xl font-bold text-on-surface mb-2">Create Your Account</h2>
        <p className="text-sm text-on-surface-variant">
          Tell us about yourself
        </p>
      </div>

      <div>
        <label className="text-sm font-semibold mb-2 block text-on-surface">Full Name</label>
        <div className="relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10">
            <User className="w-5 h-5 text-on-surface-variant" />
          </div>
          <Input
            placeholder="Enter your full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="h-12 pl-12 pr-4 bg-white border-2 border-border rounded-lg text-base focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      <div>
        <label className="text-sm font-semibold mb-2 block text-on-surface">Email Address</label>
        <div className="relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10">
            <Mail className="w-5 h-5 text-on-surface-variant" />
          </div>
          <Input
            type="email"
            placeholder="your.email@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-12 pl-12 pr-4 bg-white border-2 border-border rounded-lg text-base focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      <div>
        <label className="text-sm font-semibold mb-2 block text-on-surface">Password</label>
        <div className="relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10">
            <Lock className="w-5 h-5 text-on-surface-variant" />
          </div>
          <Input
            type={showPassword ? 'text' : 'password'}
            placeholder="Create a password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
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

      <Button 
        onClick={handleContinue}
        className="w-full h-12 bg-primary text-primary-foreground shadow-md hover:shadow-lg text-base font-semibold rounded-lg gap-2"
      >
        Continue
        <ArrowRight className="w-4 h-4" />
      </Button>
    </div>
  );
}

// Step 3: Service Selection
function ServiceSelection() {
  const { data, updateData, nextStep } = useOnboarding();
  const [services, setServices] = useState<string[]>(data.services || []);
  const [experience, setExperience] = useState<Record<string, number>>(data.experienceYears || {});

  const toggleService = (serviceId: string) => {
    setServices(prev => {
      if (prev.includes(serviceId)) {
        const newExp = { ...experience };
        delete newExp[serviceId];
        setExperience(newExp);
        return prev.filter(s => s !== serviceId);
      }
      return [...prev, serviceId];
    });
  };

  const handleContinue = () => {
    updateData({ services, experienceYears: experience });
    nextStep();
  };

  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h2 className="text-xl font-bold text-on-surface mb-2">Your Services</h2>
        <p className="text-sm text-on-surface-variant">
          Select services you can provide
        </p>
      </div>

      <div className="space-y-4">
        {Object.entries(SERVICE_CATEGORIES).map(([catKey, category]) => (
          <div key={catKey} className="rounded-lg bg-surface shadow-md p-4">
            <h3 className="font-semibold text-sm text-on-surface mb-3">
              {category.label}
            </h3>
            <div className="space-y-2">
              {category.services.map(service => {
                const isSelected = services.includes(service.id);
                return (
                  <div key={service.id}>
                    <button
                      onClick={() => toggleService(service.id)}
                      className={cn(
                        'w-full flex items-center gap-3 p-3 rounded-lg transition-all',
                        isSelected 
                          ? 'bg-primary/10 border border-primary/30' 
                          : 'bg-surface-variant hover:bg-surface-variant/80'
                      )}
                    >
                      <span className="text-xl">{service.icon}</span>
                      <span className="flex-1 text-left text-sm font-medium text-on-surface">
                        {service.name}
                      </span>
                      {isSelected && (
                        <Check className="w-4 h-4 text-primary" />
                      )}
                    </button>
                    
                    {isSelected && (
                      <div className="mt-2 px-3 flex items-center gap-2">
                        <span className="text-xs text-on-surface-variant">Years exp:</span>
                        <Input
                          type="number"
                          min="0"
                          max="50"
                          value={experience[service.id] || ''}
                          onChange={(e) => setExperience(prev => ({
                            ...prev,
                            [service.id]: parseInt(e.target.value) || 0
                          }))}
                          className="h-8 w-20 text-center"
                          placeholder="0"
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <Button 
        onClick={handleContinue}
        className="w-full h-12 bg-primary text-primary-foreground gap-2"
      >
        Continue
        <ArrowRight className="w-4 h-4" />
      </Button>
    </div>
  );
}

// Step 4: Consent Management
function ConsentManagement() {
  const { data, updateData, nextStep } = useOnboarding();
  const [consents, setConsents] = useState<string[]>([]);

  const toggleConsent = (consentId: string) => {
    setConsents(prev => 
      prev.includes(consentId)
        ? prev.filter(c => c !== consentId)
        : [...prev, consentId]
    );
  };

  const handleContinue = () => {
    updateData({ consents });
    nextStep();
  };

  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h2 className="text-xl font-bold text-on-surface mb-2">Consent Management</h2>
        <p className="text-sm text-on-surface-variant">
          Please review and accept consents
        </p>
      </div>

      <div className="space-y-3">
        {CONSENT_TYPES.map((consent) => {
          const isAccepted = consents.includes(consent.id);

          return (
            <div
              key={consent.id}
              className={cn(
                'p-4 rounded-lg border-2 transition-all',
                isAccepted
                  ? 'border-primary bg-primary/10'
                  : 'border-border bg-surface'
              )}
            >
              <div className="flex items-start gap-3">
                <button
                  onClick={() => toggleConsent(consent.id)}
                  className={cn(
                    'w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5',
                    isAccepted
                      ? 'border-primary bg-primary'
                      : 'border-border'
                  )}
                >
                  {isAccepted && <Check className="w-3 h-3 text-primary-foreground" />}
                </button>
                <div className="flex-1">
                  <div className="font-semibold text-on-surface mb-1">
                    {consent.label}
                  </div>
                  <div className="text-sm text-on-surface-variant">
                    {consent.description}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <Button 
        onClick={handleContinue}
        className="w-full h-12 bg-primary text-primary-foreground gap-2"
      >
        Continue
        <ArrowRight className="w-4 h-4" />
      </Button>
    </div>
  );
}

// Step 5: KYC Document Upload
function KYCDocumentUpload() {
  const { data, updateData, nextStep } = useOnboarding();
  const [aadhaar, setAadhaar] = useState(data.aadhaarNumber || '');
  const [aadhaarDoc, setAadhaarDoc] = useState<string | null>(data.aadhaarDocUrl || null);
  const [voterId, setVoterId] = useState(data.voterIdNumber || '');
  const [voterIdDoc, setVoterIdDoc] = useState<string | null>(data.voterIdDocUrl || null);

  const handleContinue = () => {
    updateData({ 
      aadhaarNumber: aadhaar,
      aadhaarDocUrl: aadhaarDoc || undefined,
      voterIdNumber: voterId || undefined,
      voterIdDocUrl: voterIdDoc || undefined,
    });
    nextStep();
  };

  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h2 className="text-xl font-bold text-on-surface mb-2">KYC Documents</h2>
        <p className="text-sm text-on-surface-variant">
          Upload verification documents
        </p>
      </div>

      {/* Aadhaar */}
      <div className="rounded-lg bg-surface shadow-md p-4">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg">🪪</span>
          <h3 className="font-semibold text-sm text-on-surface">Aadhaar Card</h3>
        </div>
        
        <Input
          type="text"
          placeholder="Enter Aadhaar number"
          value={aadhaar}
          onChange={(e) => setAadhaar(e.target.value)}
          className="h-12 mb-3"
        />

        <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
          {aadhaarDoc ? (
            <div className="flex items-center justify-center gap-2 text-success">
              <Check className="w-5 h-5" />
              <span className="text-sm font-medium">Document uploaded</span>
            </div>
          ) : (
            <>
              <Upload className="w-8 h-8 mx-auto text-on-surface-variant mb-2" />
              <p className="text-sm text-on-surface-variant">
                Tap to upload Aadhaar image
              </p>
              <button 
                onClick={() => setAadhaarDoc('uploaded')}
                className="text-primary text-sm font-medium mt-2"
              >
                Choose file
              </button>
            </>
          )}
        </div>
      </div>

      {/* Voter ID (Optional) */}
      <div className="rounded-lg bg-surface shadow-md p-4">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg">🗳️</span>
          <h3 className="font-semibold text-sm text-on-surface">Voter ID (Optional)</h3>
        </div>
        
        <Input
          type="text"
          placeholder="Enter Voter ID number"
          value={voterId}
          onChange={(e) => setVoterId(e.target.value)}
          className="h-12 mb-3"
        />

        <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
          {voterIdDoc ? (
            <div className="flex items-center justify-center gap-2 text-success">
              <Check className="w-5 h-5" />
              <span className="text-sm font-medium">Document uploaded</span>
            </div>
          ) : (
            <>
              <Upload className="w-8 h-8 mx-auto text-on-surface-variant mb-2" />
              <p className="text-sm text-on-surface-variant">
                Tap to upload Voter ID image
              </p>
              <button 
                onClick={() => setVoterIdDoc('uploaded')}
                className="text-primary text-sm font-medium mt-2"
              >
                Choose file
              </button>
            </>
          )}
        </div>
      </div>

      <Button 
        onClick={handleContinue}
        className="w-full h-12 bg-primary text-primary-foreground gap-2"
      >
        Continue
        <ArrowRight className="w-4 h-4" />
      </Button>
    </div>
  );
}

// Step 6: Review & Submit
function ReviewSubmit() {
  const navigate = useNavigate();
  const { data } = useOnboarding();
  const { setAuthenticated, setProfile } = useApp();
  const [agreed, setAgreed] = useState(false);

  const handleSubmit = () => {
    // Create profile from onboarding data
    setAuthenticated(true);
    setProfile({
      id: '1',
      fullName: data.fullName || 'New User',
      phone: data.phone || '+91 98765 43210',
      email: data.email,
      photoUrl: undefined,
      city: '',
      languages: [],
      services: data.services || [],
      experienceYears: data.experienceYears || {},
      status: 'SUBMITTED',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    // Submit to backend
    navigate('/waiting-approval');
  };

  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h2 className="text-xl font-bold text-on-surface mb-2">Review & Submit</h2>
        <p className="text-sm text-on-surface-variant">
          Please verify your information before submitting
        </p>
      </div>

      <div className="space-y-3">
        <SummaryCard title="Personal Info">
          <p className="text-sm text-on-surface-variant"><strong>Name:</strong> {data.fullName}</p>
          <p className="text-sm text-on-surface-variant"><strong>Phone:</strong> {data.phone}</p>
          <p className="text-sm text-on-surface-variant"><strong>Email:</strong> {data.email}</p>
        </SummaryCard>

        <SummaryCard title="Services">
          <p className="text-sm text-on-surface-variant">
            {data.services.length} services selected
          </p>
        </SummaryCard>

        <SummaryCard title="Documents">
          <p className="text-sm text-on-surface-variant"><strong>Aadhaar:</strong> ****{data.aadhaarNumber?.slice(-4)}</p>
          <p className="text-sm text-on-surface-variant"><strong>Status:</strong> {data.aadhaarDocUrl ? 'Uploaded' : 'Not Uploaded'}</p>
          {data.voterIdNumber && <p className="text-sm text-on-surface-variant"><strong>Voter ID:</strong> ****{data.voterIdNumber?.slice(-4)}</p>}
          {data.voterIdDocUrl && <p className="text-sm text-on-surface-variant"><strong>Voter ID Status:</strong> Uploaded</p>}
        </SummaryCard>
      </div>

      <div className="flex items-start gap-3 p-4 bg-surface-variant rounded-lg">
        <button
          onClick={() => setAgreed(!agreed)}
          className={cn(
            'w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5',
            agreed ? 'bg-primary border-primary' : 'border-border'
          )}
        >
          {agreed && <Check className="w-3 h-3 text-primary-foreground" />}
        </button>
        <p className="text-xs text-on-surface-variant">
          I confirm that all information provided is accurate. I agree to the terms and conditions.
        </p>
      </div>

      <Button 
        onClick={handleSubmit}
        className="w-full h-12 bg-primary text-primary-foreground gap-2"
      >
        Submit Application
        <Check className="w-4 h-4" />
      </Button>
    </div>
  );
}

function SummaryCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg bg-surface shadow-md p-4">
      <h3 className="font-semibold text-sm text-on-surface mb-2">{title}</h3>
      <div className="text-sm text-on-surface-variant space-y-1">
        {children}
      </div>
    </div>
  );
}

// Wrapper with Provider
export default function Onboarding() {
  return (
    <OnboardingProvider>
      <OnboardingContent />
    </OnboardingProvider>
  );
}
