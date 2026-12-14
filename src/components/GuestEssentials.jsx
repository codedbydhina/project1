import { Car, Gift, UserPlus } from 'lucide-react';
import { inviteConfig } from '../data/inviteConfig';
import { Reveal } from './Reveal';

const ESSENTIAL_ICONS = [Car, UserPlus, Gift];

export function GuestEssentials() {
  return (
    <section id="essentials" className="py-16 sm:py-24 px-5">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-champagne-dark">
              Guest Essentials
            </p>
            <h2 className="font-editorial section-heading font-semibold text-charcoal mt-2">
              Helpful Notes for Your Visit
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {inviteConfig.guestEssentials.map((item, idx) => {
            const Icon = ESSENTIAL_ICONS[idx % ESSENTIAL_ICONS.length];
            return (
              <Reveal key={item.title} delay={idx * 80}>
                <article className="glass-card hover-lift rounded-2xl p-6 h-full">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-champagne/10 text-champagne-dark">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-charcoal">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-base text-muted leading-relaxed">
                    {item.detail}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
