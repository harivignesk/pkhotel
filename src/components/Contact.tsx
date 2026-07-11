import { Car, Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { FadeIn, SectionHeader } from "./ui-bits";
import { SITE } from "../lib/site";

export function Contact() {
  return (
    <section id="contact" className="bg-[color:var(--brown)] py-24 md:py-32 text-[color:var(--cream)]">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <FadeIn>
            <span className="section-eyebrow !text-[color:var(--gold)]">Visit Us</span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="mt-5 font-display text-4xl font-bold text-balance sm:text-5xl md:text-6xl">
              We'd love to welcome you
            </h2>
          </FadeIn>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <FadeIn>
            <div className="grid gap-4">
              {[
                { icon: MapPin, title: "Address", value: SITE.address },
                { icon: Phone, title: "Phone", value: SITE.phoneDisplay, href: `tel:${SITE.phone}` },
                { icon: Clock, title: "Opening Hours", value: SITE.hours },
                { icon: Car, title: "Parking", value: "Free parking available" },
              ].map((c) => {
                const Wrapper = c.href ? "a" : "div";
                return (
                  <Wrapper
                    key={c.title}
                    href={c.href}
                    className="glass-dark flex items-start gap-4 rounded-2xl p-5 transition-transform hover:-translate-y-1"
                  >
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[color:var(--gold)]/15 text-[color:var(--gold)]">
                      <c.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="text-xs uppercase tracking-[0.24em] text-[color:var(--gold)]/80">{c.title}</div>
                      <div className="mt-1 font-display text-lg">{c.value}</div>
                    </div>
                  </Wrapper>
                );
              })}

              <div className="mt-2 flex flex-wrap gap-3">
                <a href={`tel:${SITE.phone}`} className="btn-gold flex-1">
                  <Phone className="h-4 w-4" /> Call
                </a>
                <a
                  href={`https://wa.me/${SITE.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline-gold flex-1"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="overflow-hidden rounded-3xl border border-[color:var(--gold)]/25 shadow-2xl">
              <iframe
                title="PK Hotel Map"
                src={`https://www.google.com/maps?q=${SITE.mapsQuery}&output=embed`}
                width="100%"
                height="480"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full"
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
