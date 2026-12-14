import { Heart } from 'lucide-react';
import { inviteConfig } from '../data/inviteConfig';
import { Reveal } from './Reveal';

export function StorySection() {
  return (
    <section id="story" className="py-16 sm:py-24 px-5">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-champagne-dark">
              Our Journey
            </p>
            <h2 className="font-editorial section-heading font-semibold text-charcoal mt-2">
              Three Chapters to Forever
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {inviteConfig.story.map((item, idx) => (
            <Reveal key={item.year} delay={idx * 90}>
              <article className="glass-card hover-lift rounded-2xl p-6 h-full flex flex-col">
                <div className="flex items-center justify-between">
                  <span className="font-editorial text-2xl font-semibold text-champagne-dark">
                    {item.year}
                  </span>
                  <Heart className="w-4 h-4 text-champagne/70" />
                </div>
                <h3 className="mt-3 text-lg font-semibold text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-2 text-base text-muted leading-relaxed">
                  {item.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
