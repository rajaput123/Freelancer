import { useApp } from '@/contexts/AppContext';
import { MobileLayout } from '@/components/layout/MobileLayout';
import { BottomNav } from '@/components/layout/BottomNav';
import { Header } from '@/components/layout/Header';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { Button } from '@/components/ui/button';
import { SERVICE_CATEGORIES, ServiceItem } from '@/types/freelancer';
import { 
  ChevronRight, 
  MapPin, 
  Phone,
  FileText,
  Settings,
  LogOut,
  Edit,
  Star,
  Award,
  Briefcase
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

export default function Profile() {
  const { profile } = useApp();

  if (!profile) return null;

  // Get service names from IDs
  const serviceNames = profile.services.map(serviceId => {
    for (const category of Object.values(SERVICE_CATEGORIES)) {
      const service = category.services.find(s => s.id === serviceId);
      if (service) return service;
    }
    return null;
  }).filter(Boolean);

  return (
    <MobileLayout 
      bottomNav={<BottomNav />}
      showHeader
      headerContent={
        <Header 
          title="My Profile" 
          rightAction={
            <Button variant="ghost" size="icon" className="h-10 w-10">
              <Edit className="w-5 h-5 text-on-surface" />
            </Button>
          }
        />
      }
    >
      <div className="min-h-full bg-white">
        {/* Profile Header */}
        <div className="px-5 pt-8 pb-6 border-b-2 border-border animate-fade-in">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-24 h-24 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center text-3xl text-primary font-bold">
              {profile.fullName.charAt(0)}
            </div>
            <div className="flex-1 pt-2">
              <h1 className="text-2xl text-on-surface font-bold mb-2">{profile.fullName}</h1>
              <div className="flex items-center gap-2 mb-3">
                <MapPin className="w-4 h-4 text-on-surface-variant" />
                <p className="text-sm text-on-surface-variant font-medium">{profile.city || 'Not specified'}</p>
              </div>
              <StatusBadge status={profile.status} size="sm" />
            </div>
          </div>

          {/* Stats - Card Grid */}
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center rounded-lg bg-white border-2 border-border shadow-md p-4">
              <div className="flex items-center justify-center gap-1 mb-2">
                <Star className="w-5 h-5 text-primary fill-primary" />
                <p className="text-2xl text-on-surface font-bold">4.8</p>
              </div>
              <p className="text-sm text-on-surface-variant font-semibold">Rating</p>
            </div>
            <div className="text-center rounded-lg bg-white border-2 border-border shadow-md p-4">
              <p className="text-2xl text-on-surface font-bold">23</p>
              <p className="text-sm text-on-surface-variant font-semibold mt-2">Completed</p>
            </div>
            <div className="text-center rounded-lg bg-white border-2 border-border shadow-md p-4">
              <p className="text-2xl text-on-surface font-bold">8+</p>
              <p className="text-sm text-on-surface-variant font-semibold mt-2">Years</p>
            </div>
          </div>
        </div>

        {/* About Section */}
        {profile.bio && (
          <div className="px-5 py-6 border-b-2 border-border animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <h2 className="text-xl text-on-surface font-bold mb-3">About</h2>
            <div className="rounded-lg bg-white border-2 border-border shadow-md p-5">
              <p className="text-sm text-on-surface-variant leading-relaxed font-medium">
                {profile.bio}
              </p>
            </div>
          </div>
        )}

        {/* Services Section */}
        {serviceNames.length > 0 && (
          <div className="px-5 py-6 border-b-2 border-border animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl text-on-surface font-bold">My Services</h2>
              <Briefcase className="w-5 h-5 text-primary" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {serviceNames.map((service: ServiceItem) => (
                <ServiceCard
                  key={service.id}
                  id={service.id}
                  name={service.name}
                  icon={service.icon}
                  description={profile.experienceYears[service.id] ? `${profile.experienceYears[service.id]} years` : undefined}
                />
              ))}
            </div>
          </div>
        )}

        {/* Languages */}
        {profile.languages.length > 0 && (
          <div className="px-5 py-6 border-b-2 border-border animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <h2 className="text-xl text-on-surface font-bold mb-4">Languages</h2>
            <div className="flex flex-wrap gap-2">
              {profile.languages.map(lang => (
                <span 
                  key={lang}
                  className="px-4 py-2 rounded-lg bg-white border-2 border-border text-sm text-on-surface font-semibold shadow-sm"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Contact */}
        <div className="px-5 py-6 border-b-2 border-border animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <h2 className="text-xl text-on-surface font-bold mb-4">Contact</h2>
          <div className="rounded-lg bg-white border-2 border-border shadow-md p-5">
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-primary" />
              <a 
                href={`tel:${profile.phone}`}
                className="text-base text-on-surface font-semibold hover:text-primary"
              >
                {profile.phone}
              </a>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="px-5 py-6 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
          <div className="rounded-lg bg-white border-2 border-border shadow-md overflow-hidden">
            <MenuItem icon={FileText} label="Documents" to="/documents" />
            <MenuItem icon={Settings} label="Settings" to="/settings" />
            <MenuItem 
              icon={LogOut} 
              label="Logout" 
              to="/logout" 
            />
          </div>
        </div>
      </div>
    </MobileLayout>
  );
}

function MenuItem({ 
  icon: Icon, 
  label, 
  to
}: { 
  icon: React.ElementType; 
  label: string; 
  to: string;
}) {
  return (
    <Link 
      to={to}
      className="flex items-center gap-4 py-4 px-5 border-b-2 border-border last:border-0 transition-colors hover:bg-surface-variant"
    >
      <Icon className="w-5 h-5 text-on-surface" />
      <span className="flex-1 text-base text-on-surface font-semibold">{label}</span>
      <ChevronRight className="w-5 h-5 text-on-surface-variant" />
    </Link>
  );
}
