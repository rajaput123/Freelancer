import { useNavigate } from 'react-router-dom';
import { Clock, CheckCircle, FileText, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MobileLayout } from '@/components/layout/MobileLayout';
import { Link } from 'react-router-dom';

export default function WaitingApproval() {
  const navigate = useNavigate();

  return (
    <MobileLayout>
      <div className="min-h-screen bg-white flex flex-col items-center justify-center px-5 py-8 relative overflow-hidden">
        {/* Decorative Background Pattern */}
        <div className="absolute inset-0 opacity-3 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80">
            <div className="w-full h-full rounded-full border-2 border-primary/20" style={{
              background: 'radial-gradient(circle, transparent 20%, rgba(139, 69, 19, 0.03) 20%, rgba(139, 69, 19, 0.03) 80%, transparent 80%, transparent)',
              backgroundSize: '30px 30px'
            }}></div>
          </div>
        </div>

        {/* Content */}
        <div className="text-center animate-fade-in relative z-10 max-w-md w-full">
          {/* Icon */}
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center border-2 border-primary/20">
            <Clock className="w-12 h-12 text-primary" />
          </div>

          {/* Title */}
          <h1 className="text-2xl text-on-surface font-bold mb-3">
            Waiting for Approval
          </h1>

          {/* Description */}
          <p className="text-sm text-on-surface-variant mb-8 font-medium leading-relaxed">
            Thank you for registering! Your application has been submitted successfully. 
            Our team is reviewing your profile and will notify you once it's approved.
          </p>

          {/* Status Steps */}
          <div className="bg-white border-2 border-border rounded-lg p-6 mb-6 shadow-md">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-5 h-5 text-primary-foreground" />
                </div>
                <div className="flex-1 text-left">
                  <h3 className="text-base text-on-surface font-semibold mb-1">
                    Registration Complete
                  </h3>
                  <p className="text-sm text-on-surface-variant font-medium">
                    Your profile information has been received
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 text-left">
                  <h3 className="text-base text-on-surface font-semibold mb-1">
                    Under Review
                  </h3>
                  <p className="text-sm text-on-surface-variant font-medium">
                    Our team is verifying your documents and information
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-surface-variant flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-on-surface-variant" />
                </div>
                <div className="flex-1 text-left">
                  <h3 className="text-base text-on-surface font-semibold mb-1">
                    Approval Notification
                  </h3>
                  <p className="text-sm text-on-surface-variant font-medium">
                    You'll receive an email once your profile is approved
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Info Box */}
          <div className="bg-primary/5 border-2 border-primary/20 rounded-lg p-4 mb-6">
            <p className="text-sm text-on-surface font-semibold mb-2">
              What happens next?
            </p>
            <p className="text-xs text-on-surface-variant font-medium leading-relaxed">
              Our review process typically takes 24-48 hours. You'll receive an email notification 
              once your profile is approved. In the meantime, you can check your application status 
              or contact support if you have any questions.
            </p>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <Button
              onClick={() => navigate('/login')}
              className="w-full h-12 bg-primary text-primary-foreground shadow-md hover:shadow-lg text-base font-semibold rounded-lg"
            >
              Back to Login
            </Button>
            <Link
              to="/support"
              className="block text-center text-sm text-primary font-semibold hover:underline py-2"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </MobileLayout>
  );
}
