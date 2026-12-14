import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StorySection } from './components/StorySection';
import { HostsSection } from './components/HostsSection';
import { CeremoniesSection } from './components/CeremoniesSection';
import { GuestEssentials } from './components/GuestEssentials';
import { RsvpSection } from './components/RsvpSection';
import { inviteConfig } from './data/inviteConfig';

export default function App() {
  return (
    <div className="min-h-screen bg-ivory text-charcoal">
      <Navbar />
      <main>
        <Hero />
        <StorySection />
        <HostsSection />
        <CeremoniesSection />
        <GuestEssentials />
        <RsvpSection />
      </main>
      <footer className="border-t border-champagne/15 py-8 px-5 text-center text-sm text-muted pb-24 md:pb-8">
        <p className="font-editorial text-xl text-charcoal">
          {inviteConfig.couple.partnerOne} &amp; {inviteConfig.couple.partnerTwo}
        </p>
        <p className="mt-1">
          {inviteConfig.couple.primaryDateDisplay} •{' '}
          {inviteConfig.couple.primaryVenueShort}
        </p>
      </footer>
    </div>
  );
}
