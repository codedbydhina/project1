import { useState } from 'react';
import { CheckCircle2, Mail, MessageSquareHeart, Phone, Send } from 'lucide-react';
import { inviteConfig } from '../data/inviteConfig';
import { ClickSparkButton } from './ClickSparkButton';
import { Reveal } from './Reveal';

export function RsvpSection() {
  const [name, setName] = useState('');
  const [attendance, setAttendance] = useState('Attending');
  const [guests, setGuests] = useState(2);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [blessings, setBlessings] = useState(inviteConfig.initialBlessings);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      setError('Please enter your name so our families know who is responding.');
      return;
    }

    setError('');
    const newEntry = {
      id: `b-${Date.now()}`,
      name: trimmedName,
      attendance,
      guests: attendance === 'Attending' ? Number(guests) : 0,
      note:
        note.trim() ||
        (attendance === 'Attending'
          ? 'Looking forward to celebrating with you!'
          : 'Sending warm wishes from afar!'),
      timestamp: 'Just now',
    };

    setBlessings((prev) => [newEntry, ...prev]);
    setSubmitted(true);
    setName('');
    setNote('');
  };

  return (
    <section id="rsvp" className="py-16 sm:py-24 px-5 pb-28 md:pb-24">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-champagne-dark">
              RSVP &amp; Blessings
            </p>
            <h2 className="font-editorial section-heading font-semibold text-charcoal mt-2">
              Kindly Reply by {inviteConfig.rsvp.deadline}
            </h2>
            <p className="mt-3 text-base text-muted">
              Let us know if you can join us, or leave a warm blessing for the
              couple.
            </p>

            {/* Direct One-Tap Phone & Email */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`tel:${inviteConfig.rsvp.phone.replace(/\s+/g, '')}`}
                className="min-h-[44px] inline-flex items-center gap-2 rounded-full border border-champagne/35 bg-white/80 px-4 py-2 text-sm font-semibold text-charcoal hover:border-champagne transition-colors"
              >
                <Phone className="w-4 h-4 text-champagne" />
                <span>Call {inviteConfig.rsvp.phone}</span>
              </a>
              <a
                href={`mailto:${inviteConfig.rsvp.email}`}
                className="min-h-[44px] inline-flex items-center gap-2 rounded-full border border-champagne/35 bg-white/80 px-4 py-2 text-sm font-semibold text-charcoal hover:border-champagne transition-colors"
              >
                <Mail className="w-4 h-4 text-champagne" />
                <span>Email RSVP</span>
              </a>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* RSVP Form */}
          <Reveal className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card rounded-3xl p-6 sm:p-8 shadow-glass space-y-5"
            >
              <div>
                <label
                  htmlFor="rsvp-name"
                  className="block text-sm font-semibold text-charcoal mb-1.5"
                >
                  Your Full Name *
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Priya & Karthik Menon"
                  className="w-full min-h-[44px] rounded-xl border border-champagne/30 bg-white/90 px-4 py-2.5 text-base text-charcoal placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-champagne/40"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="rsvp-attendance"
                    className="block text-sm font-semibold text-charcoal mb-1.5"
                  >
                    Attendance
                  </label>
                  <select
                    id="rsvp-attendance"
                    value={attendance}
                    onChange={(e) => setAttendance(e.target.value)}
                    className="w-full min-h-[44px] rounded-xl border border-champagne/30 bg-white/90 px-4 py-2.5 text-base text-charcoal focus:outline-none focus:ring-2 focus:ring-champagne/40"
                  >
                    <option value="Attending">Joyfully Attending</option>
                    <option value="Unable to Attend">
                      Regretfully Unable
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="rsvp-guests"
                    className="block text-sm font-semibold text-charcoal mb-1.5"
                  >
                    Number of Guests
                  </label>
                  <select
                    id="rsvp-guests"
                    value={guests}
                    disabled={attendance !== 'Attending'}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full min-h-[44px] rounded-xl border border-champagne/30 bg-white/90 px-4 py-2.5 text-base text-charcoal disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-champagne/40"
                  >
                    {[1, 2, 3, 4, 5].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="rsvp-note"
                  className="block text-sm font-semibold text-charcoal mb-1.5"
                >
                  Dietary Note or Blessing
                </label>
                <textarea
                  id="rsvp-note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Share any dietary preferences or a blessing for Shoban & Rufina..."
                  className="w-full rounded-xl border border-champagne/30 bg-white/90 px-4 py-2.5 text-base text-charcoal placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-champagne/40"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm font-medium text-red-700">
                  {error}
                </p>
              )}

              {submitted && !error && (
                <div className="flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm font-medium text-emerald-800">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>
                    Thank you! Your RSVP &amp; blessing are now on the wall.
                  </span>
                </div>
              )}

              <ClickSparkButton
                type="submit"
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-charcoal text-ivory px-6 py-3 text-base font-semibold hover:bg-champagne-dark transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>Send RSVP &amp; Blessing</span>
              </ClickSparkButton>
            </form>
          </Reveal>

          {/* Live Blessings Wall */}
          <Reveal delay={100} className="lg:col-span-6">
            <div className="glass-card rounded-3xl p-6 sm:p-8 shadow-glass">
              <div className="flex items-center justify-between pb-4 border-b border-champagne/15">
                <div className="flex items-center gap-2">
                  <MessageSquareHeart className="w-5 h-5 text-champagne" />
                  <h3 className="font-editorial text-2xl font-semibold text-charcoal">
                    Blessings Wall
                  </h3>
                </div>
                <span className="rounded-full bg-alabaster px-3 py-1 text-xs font-semibold text-champagne-dark">
                  {blessings.length} Wishes
                </span>
              </div>

              <div className="mt-5 space-y-4 max-h-[420px] overflow-y-auto pr-1">
                {blessings.map((entry) => (
                  <article
                    key={entry.id}
                    className="rounded-2xl bg-ivory/90 border border-champagne/15 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-semibold text-charcoal">
                        {entry.name}
                      </p>
                      <span className="text-xs font-medium text-champagne-dark bg-champagne/10 px-2.5 py-0.5 rounded-full">
                        {entry.attendance}
                        {entry.guests > 0 ? ` • ${entry.guests}` : ''}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-muted leading-relaxed">
                      “{entry.note}”
                    </p>
                    <p className="mt-2 text-xs text-muted/70">
                      {entry.timestamp}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
