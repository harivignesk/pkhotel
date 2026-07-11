import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Check, Clock, Phone, User, Users, FileText, Info } from "lucide-react";
import { FadeIn } from "./ui-bits";
import { SITE } from "../lib/site";

export function PartyHallRegistration() {
  const [done, setDone] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    timeSlot: "",
    guests: "",
    eventType: "",
    catering: "",
    requests: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDone(true);
  };

  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      {/* Visual background accents */}
      <div className="pointer-events-none absolute inset-0 opacity-40 [background:radial-gradient(600px_400px_at_100%_0%,color-mix(in_oklab,var(--maroon)_25%,transparent),transparent),radial-gradient(600px_400px_at_0%_100%,color-mix(in_oklab,var(--gold)_20%,transparent),transparent)]" />
      
      <div className="relative mx-auto max-w-6xl px-5 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          
          {/* Left Column: Info & Details */}
          <div>
            <FadeIn>
              <span className="section-eyebrow">Luxury Banquet Hall</span>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h2 className="mt-5 font-display text-4xl font-bold text-balance sm:text-5xl md:text-6xl">
                Host your special events at our <span className="text-[color:var(--maroon)]">A/C Party Hall</span>
              </h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="mt-5 text-[color:var(--muted-foreground)] leading-relaxed">
                Whether you are celebrating a milestone birthday, hosting a family reunion, organizing a marriage reception, or arranging a corporate meet, our fully air-conditioned (A/C) party hall provides the perfect setting.
              </p>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="mt-8 space-y-4">
                {[
                  { title: "Capacity", desc: "Comfortably accommodates up to 200+ guests with flexible seating." },
                  { title: "Premium Amenities", desc: "Elegant stage, professional sound/light systems, and dressing rooms." },
                  { title: "In-House Catering", desc: "Authentic South Indian & Chinese menus (Veg & Non-Veg) prepared fresh." },
                  { title: "Prime Location", desc: "Located in the heart of Sivakasi with convenient parking access." },
                ].map((item, i) => (
                  <div key={i} className="flex gap-3">
                    <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[color:var(--gold)]/20 text-[color:var(--maroon)] font-bold text-xs">
                      ✓
                    </span>
                    <div>
                      <h4 className="font-semibold text-foreground">{item.title}</h4>
                      <p className="text-sm text-[color:var(--muted-foreground)]">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.4}>
              <a
                href={`tel:${SITE.phone}`}
                className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-[color:var(--gold)]/40 bg-[color:var(--card)] p-4 shadow-[var(--shadow-elegant)]"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[color:var(--maroon)] text-[color:var(--gold)]">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-[0.24em] text-[color:var(--muted-foreground)]">
                    Call to inquire
                  </div>
                  <div className="font-display text-xl font-semibold">{SITE.phoneDisplay}</div>
                </div>
              </a>
            </FadeIn>
          </div>

          {/* Right Column: Registration Form */}
          <FadeIn delay={0.2}>
            <form
              onSubmit={handleSubmit}
              className="relative overflow-hidden rounded-3xl border border-[color:var(--border)] bg-[color:var(--card)] p-6 shadow-[var(--shadow-elegant)] sm:p-8"
            >
              <AnimatePresence>
                {done && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 z-10 grid place-items-center bg-[color:var(--card)]/95 backdrop-blur"
                  >
                    <div className="text-center px-4">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, damping: 12 }}
                        className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[color:var(--maroon)] text-[color:var(--gold)]"
                      >
                        <Check className="h-9 w-9" strokeWidth={3} />
                      </motion.div>
                      <h3 className="mt-6 font-display text-2xl font-bold">Registration Received</h3>
                      <p className="mt-2 text-sm text-[color:var(--muted-foreground)]">
                        Your party hall booking request has been submitted. Our event team will ring you back shortly to discuss custom menus, pricing, and confirm availability.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setDone(false);
                          setFormData({
                            name: "",
                            phone: "",
                            date: "",
                            timeSlot: "",
                            guests: "",
                            eventType: "",
                            catering: "",
                            requests: "",
                          });
                        }}
                        className="mt-6 btn-outline-gold !text-[color:var(--maroon)] !border-[color:var(--maroon)]/40"
                      >
                        Book Another Event
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <h3 className="font-display text-2xl font-bold">Register Party Hall</h3>
              <div className="mt-1 gold-divider w-12" />
              <p className="mt-2 text-xs text-[color:var(--muted-foreground)]">
                Fill out details to secure your preferred date and plan your event menu.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Field icon={User} label="Your Name" required>
                  <input
                    required
                    type="text"
                    placeholder="Full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={inputCls}
                  />
                </Field>
                
                <Field icon={Phone} label="Phone Number" required>
                  <input
                    required
                    type="tel"
                    placeholder="10-digit mobile"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={inputCls}
                  />
                </Field>

                <Field icon={Calendar} label="Event Date" required>
                  <input
                    required
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className={inputCls}
                  />
                </Field>

                <Field icon={Clock} label="Session / Time Slot" required>
                  <select
                    required
                    value={formData.timeSlot}
                    onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                    className={inputCls}
                  >
                    <option value="" disabled>Select Slot</option>
                    <option value="Morning / Lunch (7 AM - 3 PM)">Morning / Lunch (7 AM - 3 PM)</option>
                    <option value="Evening / Dinner (4 PM - 11 PM)">Evening / Dinner (4 PM - 11 PM)</option>
                    <option value="Full Day (7 AM - 11 PM)">Full Day (7 AM - 11 PM)</option>
                  </select>
                </Field>

                <Field icon={Users} label="Estimated Guests" required>
                  <select
                    required
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    className={inputCls}
                  >
                    <option value="" disabled>Select count</option>
                    <option value="50-100 guests">50 - 100 guests</option>
                    <option value="100-150 guests">100 - 150 guests</option>
                    <option value="150-200 guests">150 - 200 guests</option>
                    <option value="200+ guests">200+ guests</option>
                  </select>
                </Field>

                <Field icon={Info} label="Event Type" required>
                  <select
                    required
                    value={formData.eventType}
                    onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                    className={inputCls}
                  >
                    <option value="" disabled>Select event type</option>
                    <option value="Birthday Party">Birthday Party</option>
                    <option value="Marriage / Reception">Marriage / Reception</option>
                    <option value="Family Gathering">Family Gathering</option>
                    <option value="Corporate Meeting">Corporate Meeting</option>
                    <option value="Baby Shower / Puberty Function">Baby Shower / Puberty Function</option>
                    <option value="Other Celebration">Other Celebration</option>
                  </select>
                </Field>

                <Field icon={FileText} label="Catering Requirement" required className="sm:col-span-2">
                  <select
                    required
                    value={formData.catering}
                    onChange={(e) => setFormData({ ...formData, catering: e.target.value })}
                    className={inputCls}
                  >
                    <option value="" disabled>Select catering option</option>
                    <option value="Veg Catering Menu">Veg Catering Menu</option>
                    <option value="Non-Veg Catering Menu">Non-Veg Catering Menu</option>
                    <option value="Both (Veg & Non-Veg Mixed)">Both (Veg & Non-Veg Mixed)</option>
                    <option value="Venue Only (External Catering)">Venue Only (External Catering)</option>
                  </select>
                </Field>

                <Field label="Special Requests / Custom Menu details" className="sm:col-span-2">
                  <textarea
                    rows={3}
                    placeholder="Let us know about stage decoration, audio needs, or custom food preferences..."
                    value={formData.requests}
                    onChange={(e) => setFormData({ ...formData, requests: e.target.value })}
                    className={`${inputCls} resize-none`}
                  />
                </Field>
              </div>

              <button type="submit" className="btn-gold mt-6 w-full !py-3.5">
                Register & Inquire Availability
              </button>
              <p className="mt-3 text-center text-xs text-[color:var(--muted-foreground)]">
                Our event manager will contact you within 15-30 minutes.
              </p>
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

const inputCls =
  "w-full rounded-xl border border-[color:var(--border)] bg-[color:var(--background)] px-4 py-3 text-sm outline-none transition-colors focus:border-[color:var(--maroon)] focus:ring-2 focus:ring-[color:var(--gold)]/30";

function Field({
  label,
  icon: Icon,
  children,
  required,
  className = "",
}: {
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
  required?: boolean;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[color:var(--muted-foreground)]">
        {Icon && <Icon className="h-3.5 w-3.5" />}
        {label} {required && <span className="text-[color:var(--maroon)]">*</span>}
      </span>
      {children}
    </label>
  );
}
