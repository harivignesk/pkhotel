import { Link } from "@tanstack/react-router";
import { FadeIn } from "./ui-bits";
import { ShieldCheck, Music, Sparkles, Coffee, Calendar } from "lucide-react";
import interiorImg from "../assets/gallery-interior.jpg";

export function PartyHallSection() {
  const highlights = [
    { icon: ShieldCheck, title: "Fully Air Conditioned", text: "100% centralized A/C for a comfortable climate." },
    { icon: Sparkles, title: "Elegant Stage & Setup", text: "Ready stage setup suitable for all celebrations." },
    { icon: Music, title: "Modern Audio/Visuals", text: "Professional speakers, mic and lighting systems." },
    { icon: Coffee, title: "Custom Feast & Catering", text: "Flexible South Indian and Chinese catering packages." },
  ];

  return (
    <section id="party-hall-section" className="relative py-24 md:py-32 bg-[color:var(--cream)] overflow-hidden">
      {/* Background radial highlight */}
      <div className="pointer-events-none absolute inset-0 opacity-20 [background:radial-gradient(800px_400px_at_50%_100%,color-mix(in_oklab,var(--gold)_40%,transparent),transparent)]" />
      
      <div className="mx-auto max-w-7xl px-5 lg:px-8 relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          
          {/* Image Collage/Visual */}
          <FadeIn>
            <div className="relative">
              <img
                src={interiorImg}
                alt="PK Hotel Party Hall Setup"
                className="aspect-[16/10] w-full rounded-3xl object-cover shadow-[var(--shadow-elegant)]"
                loading="lazy"
              />
              <div className="absolute -bottom-6 -right-6 glass-card rounded-2xl p-5 shadow-2xl max-w-xs hidden sm:block">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-[color:var(--maroon)] text-[color:var(--gold)]">
                    <Sparkles className="h-5 w-5" />
                  </span>
                  <div>
                    <h4 className="font-semibold text-foreground text-sm">Elegant Celebrations</h4>
                    <p className="text-xs text-[color:var(--muted-foreground)]">Capacity: 200+ guests</p>
                  </div>
                </div>
              </div>
              <div className="pointer-events-none absolute -inset-8 -z-10 rounded-[3rem] bg-[color:var(--gold)]/10 blur-3xl" />
            </div>
          </FadeIn>

          {/* Text Content */}
          <div>
            <FadeIn>
              <span className="section-eyebrow">Event Space</span>
            </FadeIn>
            
            <FadeIn delay={0.1}>
              <h2 className="mt-5 font-display text-4xl font-bold text-balance sm:text-5xl">
                Make your celebrations memorable at our <span className="text-[color:var(--maroon)]">Party Hall</span>
              </h2>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <p className="mt-5 text-[color:var(--muted-foreground)] leading-relaxed">
                Planning a special event in Sivakasi? Our fully equipped A/C Party Hall is ideal for birthday celebrations, marriage receptions, corporate meetings, family reunions, and other occasions. We handle everything from premium setups to a mouth-watering custom feast.
              </p>
            </FadeIn>

            {/* Quick Grid Specs */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {highlights.map((h, i) => (
                <FadeIn key={h.title} delay={0.1 * i}>
                  <div className="flex gap-3">
                    <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[color:var(--maroon)]/5 text-[color:var(--maroon)]">
                      <h.icon className="h-4 w-4" />
                    </span>
                    <div>
                      <h4 className="text-sm font-semibold text-foreground">{h.title}</h4>
                      <p className="text-xs text-[color:var(--muted-foreground)] mt-0.5">{h.text}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>

            <FadeIn delay={0.4} className="mt-10">
              <div className="flex flex-wrap gap-4">
                <Link to="/party-hall" className="btn-gold">
                  <Calendar className="h-4 w-4" /> Register Party Hall
                </Link>
                <a href="tel:8940033305" className="btn-outline-gold !text-[color:var(--maroon)] !border-[color:var(--maroon)]/40">
                  Call Event Planner
                </a>
              </div>
            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  );
}
