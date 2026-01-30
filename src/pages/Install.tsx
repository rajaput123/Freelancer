import { useState, useEffect } from 'react';
import { MobileLayout } from '@/components/layout/MobileLayout';
import { Button } from '@/components/ui/button';
import { Download, Smartphone, Share, Plus, Check } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export default function Install() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    // Check if already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    }

    // Check if iOS
    const isIOSDevice = /iPad|iPhone|iPod/.test(navigator.userAgent);
    setIsIOS(isIOSDevice);

    // Listen for install prompt (Android/Desktop)
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      setIsInstalled(true);
    }
    setDeferredPrompt(null);
  };

  if (isInstalled) {
    return (
      <MobileLayout>
        <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center bg-white">
          <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-6">
            <Check className="w-10 h-10 text-black" />
          </div>
          <h1 className="text-hero text-black font-bold mb-2">App Installed!</h1>
          <p className="text-body text-gray-600">
            Keehoo Freelancer is now on your home screen. Open it anytime like a native app.
          </p>
        </div>
      </MobileLayout>
    );
  }

  return (
    <MobileLayout>
      <div className="flex flex-col min-h-screen p-6 bg-white">
        {/* Header */}
        <div className="text-center pt-8 pb-6">
          <div className="w-24 h-24 mx-auto mb-6 rounded-card bg-black flex items-center justify-center shadow-elevated">
            <Smartphone className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-hero text-black font-bold mb-2">Install Keehoo</h1>
          <p className="text-body text-gray-600">
            Add to your home screen for the best experience
          </p>
        </div>

        {/* Benefits */}
        <div className="rounded-card p-5 mb-6 bg-white shadow-card">
          <h2 className="text-subsection text-black font-semibold mb-4">Why install?</h2>
          <ul className="space-y-3">
            {[
              'Quick access from home screen',
              'Works offline',
              'Faster loading times',
              'Full screen experience',
              'Get notifications for new tasks',
            ].map((benefit, i) => (
              <li key={i} className="flex items-center gap-3 text-body text-gray-700">
                <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 text-black" />
                </div>
                {benefit}
              </li>
            ))}
          </ul>
        </div>

        {/* Install Instructions */}
        <div className="flex-1">
          {isIOS ? (
            <div className="rounded-card p-5 bg-white shadow-card">
              <h2 className="text-subsection text-black font-semibold mb-4">How to install on iPhone</h2>
              <ol className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-full bg-black text-white flex items-center justify-center flex-shrink-0 text-label font-bold">
                    1
                  </div>
                  <div>
                    <p className="text-body text-black font-medium">Tap the Share button</p>
                    <div className="flex items-center gap-2 mt-1 text-gray-600">
                      <Share className="w-4 h-4" />
                      <span className="text-small">at the bottom of Safari</span>
                    </div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-full bg-black text-white flex items-center justify-center flex-shrink-0 text-label font-bold">
                    2
                  </div>
                  <div>
                    <p className="text-body text-black font-medium">Scroll and tap "Add to Home Screen"</p>
                    <div className="flex items-center gap-2 mt-1 text-gray-600">
                      <Plus className="w-4 h-4" />
                      <span className="text-small">in the share menu</span>
                    </div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-full bg-black text-white flex items-center justify-center flex-shrink-0 text-label font-bold">
                    3
                  </div>
                  <div>
                    <p className="text-body text-black font-medium">Tap "Add" to confirm</p>
                    <span className="text-small text-gray-600">The app will appear on your home screen</span>
                  </div>
                </li>
              </ol>
            </div>
          ) : deferredPrompt ? (
            <Button 
              onClick={handleInstall}
              className="w-full h-14 text-label"
            >
              <Download className="w-5 h-5 mr-2" />
              Install App
            </Button>
          ) : (
            <div className="rounded-card p-5 bg-white shadow-card">
              <h2 className="text-subsection text-black font-semibold mb-4">How to install</h2>
              <p className="text-body text-gray-600 mb-4">
                Open this page in Chrome or Safari browser, then:
              </p>
              <ol className="space-y-3 text-body text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-black font-bold">1.</span>
                  Tap the browser menu (⋮ or ⋯)
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-black font-bold">2.</span>
                  Select "Add to Home Screen" or "Install App"
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-black font-bold">3.</span>
                  Confirm the installation
                </li>
              </ol>
            </div>
          )}
        </div>

        {/* Skip option */}
        <div className="pt-6 text-center">
          <a href="/dashboard" className="text-label text-gray-600 hover:text-black">
            Continue in browser →
          </a>
        </div>
      </div>
    </MobileLayout>
  );
}
