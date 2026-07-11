import { motion } from "framer-motion";
import { Phone, UtensilsCrossed, Calendar } from "lucide-react";
import { Link } from "@tanstack/react-router";
import heroImg from "../assets/hero-feast.jpg";
import { SITE } from "../lib/site";

export function Hero() {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden bg-[color:var(--brown)]">
      {/* Background image with ken burns (video placeholder). If a hero video is added later, swap this for <video autoPlay muted loop playsInline poster={heroImg}> */}
      <div className="absolute inset-0 ken-burns">
        <img
          src={heroImg}
          alt="Signature South Indian feast at PK Hotel"
          className="h-full w-full object-cover"
          width={1920}
          height={1200}
          fetchPriority="high"
        />
      </div>
      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-[color:var(--brown)]" />
      <div className="absolute inset-0 [background:radial-gradient(1200px_600px_at_50%_40%,transparent,rgba(0,0,0,0.55))]" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-5 pt-28 pb-16 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <div className="section-eyebrow !text-[color:var(--gold)]">Sivakasi's Family Kitchen</div>
          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.02] text-[color:var(--cream)] sm:text-6xl md:text-7xl lg:text-[88px]">
            <span className="block">Welcome to</span>
            <span className="block gold-text">{SITE.name}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-balance text-base leading-relaxed text-[color:var(--cream)]/85 sm:text-lg">
            {SITE.tagline}
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/menu" className="btn-gold">
              <UtensilsCrossed className="h-4 w-4" /> View Menu
            </Link>
            <Link to="/reservation" className="btn-outline-gold">
              <Calendar className="h-4 w-4" /> Reserve Table
            </Link>
            <a href={`tel:${SITE.phone}`} className="btn-outline-gold">
              <Phone className="h-4 w-4" /> Order Now
            </a>
          </div>

          <motion.a
            href={`tel:${SITE.phone}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-10 inline-flex items-center gap-3 rounded-full border border-[color:var(--gold)]/40 bg-black/30 px-5 py-3 backdrop-blur-md"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[color:var(--gold)] text-[color:var(--brown)]">
              <Phone className="h-4 w-4" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[10px] tracking-[0.28em] text-[color:var(--gold)]">CALL FOR RESERVATION</span>
              <span className="font-display text-xl font-semibold text-[color:var(--cream)]">{SITE.phoneDisplay}</span>
            </span>
          </motion.a>
        </motion.div>

        {/* Floating stat cards */}
        <div className="pointer-events-none mt-16 hidden gap-4 md:mt-24 md:grid md:grid-cols-4">
          {[
            ["25+", "Years of Taste"],
            ["120+", "Signature Dishes"],
            ["50K+", "Happy Families"],
            ["4.8★", "Google Rating"],
          ].map(([n, l], i) => (
            <motion.div
              key={l}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.1, duration: 0.6 }}
              className="glass-dark pointer-events-auto rounded-2xl px-5 py-4"
            >
              <div className="font-display text-3xl font-bold gold-text">{n}</div>
              <div className="mt-1 text-xs uppercase tracking-[0.2em] text-[color:var(--cream)]/70">{l}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom fade to next section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[color:var(--background)]" />
    </section>
  );
}
