import { Calendar, Heart, Home, MailCheck, Users } from 'lucide-react';
import { inviteConfig } from '../data/inviteConfig';

const NAV_ITEMS = [
  { id: 'hero', label: 'Home', icon: Home },
  { id: 'story', label: 'Story', icon: Heart },
  { id: 'ceremonies', label: 'Events', icon: Calendar },
  { id: 'essentials', label: 'Info', icon: Users },
  { id: 'rsvp', label: 'RSVP', icon: MailCheck },
];

export function Navbar() {
  return (
    <>
      {/* Desktop Sticky Top Navigation */}
      <header className="hidden md:flex sticky top-0 z-40 w-full border-b border-champagne/15 bg-ivory/85 backdrop-blur-md">
        <div className="max-w-5xl mx-auto w-full px-6 h-16 flex items-center justify-between">
          <a
            href="#hero"
            className="font-editorial text-2xl font-semibold tracking-wide text-charcoal"
          >
            {inviteConfig.couple.monogram}
          </a>
          <nav aria-label="Primary" className="flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-sm font-medium text-muted hover:text-champagne transition-colors py-2"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* Mobile Floating Bottom Pill Navigation Dock */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-3 inset-x-3 z-50 pb-[env(safe-area-inset-bottom)] pointer-events-none"
      >
        <div className="pointer-events-auto mx-auto max-w-md rounded-full glass-card shadow-glass-lg px-2 py-1.5 flex items-center justify-around">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="min-h-[44px] min-w-[44px] flex flex-col items-center justify-center gap-0.5 px-2.5 rounded-full text-charcoal/80 hover:text-champagne active:bg-champagne/10 transition-colors"
              >
                <Icon className="w-4 h-4" strokeWidth={1.8} />
                <span className="text-[11px] font-medium leading-none">
                  {item.label}
                </span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
