import { useEffect, useState } from 'react';
import { ArrowDown, CalendarHeart, MapPin } from 'lucide-react';
import { inviteConfig } from '../data/inviteConfig';

function getCountdown(targetIso) {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, isPast: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  return { days, hours, minutes, isPast: false };
}

export function Hero() {
  const { couple } = inviteConfig;
  const [countdown, setCountdown] = useState(() =>
    getCountdown(couple.weddingIsoStart)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getCountdown(couple.weddingIsoStart));
    }, 60000);
    return () => clearInterval(timer);
  }, [couple.weddingIsoStart]);

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] w-full bg-[#FAF6F1] flex justify-center overflow-hidden"
    >
      {/* Centered 9:16 portrait frame on desktop, full-bleed on mobile */}
      <div
        className="relative w-full md:max-w-[540px] min-h-[100dvh] bg-cover bg-bottom bg-no-repeat flex flex-col items-center justify-center px-5 pt-[20dvh] pb-[38dvh] text-center"
        style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
      >
        <div className="relative z-10 max-w-md mx-auto flex flex-col items-center">
          <span
            style={{ animationDelay: '60ms' }}
            className="animate-blur-in inline-flex items-center gap-2 rounded-full border border-champagne/30 bg-white/80 backdrop-blur-sm px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-champagne-dark"
          >
            Wedding Invitation
          </span>

          <h1
            style={{ animationDelay: '160ms' }}
            className="animate-blur-in font-editorial hero-names font-semibold text-charcoal mt-5"
          >
            {couple.partnerOne}{' '}
            <span className="italic font-normal text-champagne">&amp;</span>{' '}
            {couple.partnerTwo}
          </h1>

          <p
            style={{ animationDelay: '260ms' }}
            className="animate-blur-in mt-3 text-base text-muted"
          >
            {couple.tagline}
          </p>

          {/* Primary Date, Day & Venue Pill */}
          <div
            style={{ animationDelay: '360ms' }}
            className="animate-blur-in mt-6 glass-card rounded-2xl px-5 py-3.5 shadow-glass flex flex-col items-center gap-1.5 text-sm sm:text-base"
          >
            <div className="flex items-center gap-2 font-medium text-charcoal">
              <CalendarHeart className="w-4 h-4 text-champagne shrink-0" />
              <span>{couple.primaryDateDisplay}</span>
            </div>
            <div className="flex items-center gap-2 text-muted text-sm">
              <MapPin className="w-4 h-4 text-champagne shrink-0" />
              <span>{couple.primaryVenueShort}</span>
            </div>
          </div>

          {/* Countdown Pill */}
          <div
            style={{ animationDelay: '440ms' }}
            className="animate-blur-in mt-4 inline-flex items-center gap-3 rounded-full bg-white/80 border border-champagne/20 px-4 py-1.5 text-xs sm:text-sm text-charcoal"
          >
            {countdown.isPast ? (
              <span className="font-medium text-champagne-dark">
                Celebrating Today
              </span>
            ) : (
              <>
                <span>
                  <strong className="font-semibold text-champagne-dark">
                    {countdown.days}
                  </strong>{' '}
                  Days
                </span>
                <span className="text-champagne/40">|</span>
                <span>
                  <strong className="font-semibold text-champagne-dark">
                    {countdown.hours}
                  </strong>{' '}
                  Hrs
                </span>
                <span className="text-champagne/40">|</span>
                <span>
                  <strong className="font-semibold text-champagne-dark">
                    {countdown.minutes}
                  </strong>{' '}
                  Mins
                </span>
              </>
            )}
          </div>

          {/* Primary CTA */}
          <div
            style={{ animationDelay: '520ms' }}
            className="animate-blur-in mt-6"
          >
            <a
              href="#ceremonies"
              className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-charcoal text-ivory px-6 py-3 text-sm font-semibold hover:bg-champagne-dark transition-colors shadow-glass"
            >
              <span>View Ceremonies &amp; RSVP</span>
              <ArrowDown className="w-4 h-4 text-champagne-light" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
