import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Check, Clock, Phone, User, Users } from "lucide-react";
import { FadeIn, SectionHeader } from "./ui-bits";
import { SITE } from "../lib/site";

export function Reservation() {
  const [done, setDone] = useState(false);

  return (
    <section id="reservation" className="relative overflow-hidden py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 opacity-40 [background:radial-gradient(600px_400px_at_100%_0%,color-mix(in_oklab,var(--maroon)_25%,transparent),transparent),radial-gradient(600px_400px_at_0%_100%,color-mix(in_oklab,var(--gold)_20%,transparent),transparent)]" />
      <div className="relative mx-auto max-w-6xl px-5 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <FadeIn>
              <span className="section-eyebrow">Reserve a Table</span>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h2 className="mt-5 font-display text-4xl font-bold text-balance sm:text-5xl md:text-6xl">
                Save your seat at the family table
              </h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="mt-5 text-[color:var(--muted-foreground)] leading-relaxed">
                Planning a family lunch, celebration or a special evening? Reserve in a minute —
                or call us directly and we'll take care of the rest.
              </p>
            </FadeIn>

            <FadeIn delay={0.3}>
              <a
                href={`tel:${SITE.phone}`}
                className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-[color:var(--gold)]/40 bg-[color:var(--card)] p-4 shadow-[var(--shadow-elegant)]"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[color:var(--maroon)] text-[color:var(--gold)]">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-[0.24em] text-[color:var(--muted-foreground)]">
                    Call to book
                  </div>
                  <div className="font-display text-xl font-semibold">{SITE.phoneDisplay}</div>
                </div>
              </a>
            </FadeIn>
          </div>

          <FadeIn delay={0.2}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setDone(true);
              }}
              className="relative overflow-hidden rounded-3xl border border-[color:var(--border)] bg-[color:var(--card)] p-6 shadow-[var(--shadow-elegant)] sm:p-8"
            >
              <AnimatePresence>
                {done && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 z-10 grid place-items-center bg-[color:var(--card)]/95 backdrop-blur"
                  >
                    <div className="text-center">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, damping: 12 }}
                        className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[color:var(--maroon)] text-[color:var(--gold)]"
                      >
                        <Check className="h-9 w-9" strokeWidth={3} />
                      </motion.div>
                      <h3 className="mt-6 font-display text-2xl font-bold">Reservation Received</h3>
                      <p className="mt-2 text-sm text-[color:var(--muted-foreground)]">
                        We'll ring you back shortly to confirm. Thank you!
                      </p>
                      <button
                        type="button"
                        onClick={() => setDone(false)}
                        className="mt-6 btn-outline-gold !text-[color:var(--maroon)] !border-[color:var(--maroon)]/40"
                      >
                        Book Another
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <h3 className="font-display text-2xl font-bold">Book Your Table</h3>
              <div className="mt-1 gold-divider w-12" />

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Field icon={User} label="Your Name" required>
                  <input required type="text" placeholder="Full name" className={inputCls} />
                </Field>
                <Field icon={Phone} label="Phone Number" required>
                  <input required type="tel" placeholder="10-digit mobile" className={inputCls} />
                </Field>
                <Field icon={Users} label="Guests" required>
                  <select required className={inputCls} defaultValue="">
                    <option value="" disabled>Select</option>
                    {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((n) => (
                      <option key={n} value={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>
                    ))}
                  </select>
                </Field>
                <Field icon={Calendar} label="Date" required>
                  <input required type="date" className={inputCls} />
                </Field>
                <Field icon={Clock} label="Time" required>
                  <input required type="time" className={inputCls} />
                </Field>
                <Field label="Special Request" className="sm:col-span-2">
                  <textarea rows={3} placeholder="Birthday, allergies, seating..." className={`${inputCls} resize-none`} />
                </Field>
              </div>

              <button type="submit" className="btn-gold mt-6 w-full !py-3.5">
                Confirm Reservation
              </button>
              <p className="mt-3 text-center text-xs text-[color:var(--muted-foreground)]">
                We'll confirm by phone within 15 minutes.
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
