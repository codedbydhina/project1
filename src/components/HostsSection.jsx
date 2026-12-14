import { Users } from 'lucide-react';
import { inviteConfig } from '../data/inviteConfig';
import { Reveal } from './Reveal';

export function HostsSection() {
  const { hosts } = inviteConfig;

  return (
    <section className="py-12 px-5">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <div className="glass-card rounded-3xl p-6 sm:p-10 text-center shadow-glass">
            <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-champagne/10 text-champagne-dark mb-4">
              <Users className="w-5 h-5" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-champagne-dark">
              {hosts.heading}
            </p>
            <h2 className="font-editorial section-heading font-semibold text-charcoal mt-2">
              With Blessings From Both Families
            </h2>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {hosts.families.map((family) => (
                <div
                  key={family.side}
                  className="rounded-2xl border border-champagne/20 bg-ivory/70 px-5 py-5"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-champagne-dark">
                    {family.side}
                  </p>
                  <p className="mt-1.5 font-editorial text-2xl font-semibold text-charcoal">
                    {family.names}
                  </p>
                  <p className="mt-1 text-sm text-muted">{family.city}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
