import { useState } from 'react';
import {
  Calendar,
  CalendarPlus,
  Check,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  Shirt,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { inviteConfig } from '../data/inviteConfig';
import { downloadCeremonyIcs } from '../utils/calendar';
import { ClickSparkButton } from './ClickSparkButton';
import { Reveal } from './Reveal';

export function CeremoniesSection() {
  const [copiedId, setCopiedId] = useState(null);
  const coupleTitle = `${inviteConfig.couple.partnerOne} & ${inviteConfig.couple.partnerTwo} Wedding`;

  const handleCopyAddress = async (ceremony) => {
    const fullText = `${ceremony.venueName}, ${ceremony.address}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopiedId(ceremony.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

  return (
    <section id="ceremonies" className="py-16 sm:py-24 px-5">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-champagne-dark">
              Ceremony Schedule
            </p>
            <h2 className="font-editorial section-heading font-semibold text-charcoal mt-2">
              Three Celebrations of Love
            </h2>
            <p className="mt-3 text-base text-muted">
              Every ceremony includes timings, venue directions, dress code, and
              one-tap calendar export.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 space-y-6">
          {inviteConfig.ceremonies.map((ceremony, idx) => {
            const isCopied = copiedId === ceremony.id;
            return (
              <Reveal key={ceremony.id} delay={idx * 80}>
                <article className="glass-card hover-lift rounded-3xl p-6 sm:p-8 shadow-glass">
                  {/* 1. Event Name & Purpose */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-5 border-b border-champagne/15">
                    <div>
                      <span className="inline-block rounded-full bg-champagne/10 px-3 py-1 text-xs font-semibold text-champagne-dark">
                        {ceremony.purpose}
                      </span>
                      <h3 className="font-editorial text-3xl font-semibold text-charcoal mt-2">
                        {ceremony.name}
                      </h3>
                    </div>

                    {/* 5. Per-Ceremony Host Attribution */}
                    <div className="inline-flex items-center gap-2 text-sm text-muted">
                      <UserCheck className="w-4 h-4 text-champagne shrink-0" />
                      <span>{ceremony.hosts}</span>
                    </div>
                  </div>

                  {/* 2. Date & Day + 3. Time + 4. Venue & Address */}
                  <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <Calendar className="w-5 h-5 text-champagne shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                            Date &amp; Day
                          </p>
                          <p className="text-base font-medium text-charcoal">
                            {ceremony.dateDisplay}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Clock className="w-5 h-5 text-champagne shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                            Time
                          </p>
                          <p className="text-base font-medium text-charcoal">
                            {ceremony.timeDisplay}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-champagne shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                            Venue &amp; Address
                          </p>
                          <p className="text-base font-semibold text-charcoal">
                            {ceremony.venueName}
                          </p>
                          <p className="text-sm text-muted mt-0.5">
                            {ceremony.address}
                          </p>
                          <span className="mt-2 inline-block rounded-md bg-alabaster px-2.5 py-1 text-xs font-medium text-charcoal">
                            Landmark: {ceremony.landmark}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* 7. Dress Code & Special Notes */}
                    <div className="space-y-4">
                      <div className="rounded-2xl bg-alabaster/80 border border-champagne/15 p-4">
                        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-champagne-dark">
                          <Shirt className="w-4 h-4" />
                          <span>Dress Code</span>
                        </div>
                        <p className="mt-1.5 text-base font-medium text-charcoal">
                          {ceremony.dressCode}
                        </p>
                      </div>

                      <div className="rounded-2xl bg-ivory border border-champagne/15 p-4">
                        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-champagne-dark">
                          <Sparkles className="w-4 h-4" />
                          <span>Special Note</span>
                        </div>
                        <p className="mt-1.5 text-sm text-muted leading-relaxed">
                          {ceremony.specialNote}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Actions: Google Maps, Copy Address, .ics Calendar */}
                  <div className="mt-6 pt-5 border-t border-champagne/15 flex flex-wrap items-center gap-3">
                    <a
                      href={ceremony.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-charcoal text-ivory px-5 py-2.5 text-sm font-semibold hover:bg-champagne-dark transition-colors"
                    >
                      <MapPin className="w-4 h-4" />
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopyAddress(ceremony)}
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full border border-champagne/35 bg-white/80 text-charcoal px-4 py-2.5 text-sm font-semibold hover:border-champagne transition-colors"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-700" />
                          <span>Address Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-champagne" />
                          <span>Copy Address</span>
                        </>
                      )}
                    </button>

                    <ClickSparkButton
                      onClick={() => downloadCeremonyIcs(ceremony, coupleTitle)}
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full border border-champagne/35 bg-champagne/10 text-champagne-dark px-4 py-2.5 text-sm font-semibold hover:bg-champagne/20 transition-colors"
                    >
                      <CalendarPlus className="w-4 h-4" />
                      <span>Add to Calendar (.ics)</span>
                    </ClickSparkButton>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
