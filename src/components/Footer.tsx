import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Clock } from "lucide-react";
import { PKLogo } from "./PKLogo";

const FacebookIcon = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.7c0-.9.3-1.6 1.7-1.6h1.6V3.2c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.2H7.7V13h2.6v8h3.2z"/></svg>
);
const InstagramIcon = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...p}><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
);
const YoutubeIcon = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M22 8.2c-.2-1.4-.9-2.4-2.3-2.6C17.4 5.2 12 5.2 12 5.2s-5.4 0-7.7.4C2.9 5.8 2.2 6.8 2 8.2 1.6 10.5 1.6 12 1.6 12s0 1.5.4 3.8c.2 1.4.9 2.4 2.3 2.6 2.3.4 7.7.4 7.7.4s5.4 0 7.7-.4c1.4-.2 2.1-1.2 2.3-2.6.4-2.3.4-3.8.4-3.8s0-1.5-.4-3.8zM10 15.5v-7l6 3.5-6 3.5z"/></svg>
);
import { SITE } from "../lib/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[color:var(--brown)] text-[color:var(--cream)]/85">
      <div className="pointer-events-none absolute inset-0 opacity-30 [background:radial-gradient(1200px_400px_at_50%_0%,color-mix(in_oklab,var(--gold)_20%,transparent),transparent)]" />
      <div className="relative mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <PKLogo size={46} />
              <div>
                <div className="font-sans font-black text-xl tracking-wide text-[color:var(--gold)] leading-none">
                  P.K. HOTEL
                </div>
                <div className="mt-1 flex items-center gap-1 font-sans text-[8px] font-bold tracking-[0.18em] text-[color:var(--cream)]/90 uppercase">
                  <span>FAMILY RESTAURANT</span>
                  <span className="rounded bg-[color:var(--destructive)] px-0.5 py-0.2 text-[7px] font-black text-white border border-[color:var(--gold)]/60 leading-none">A/C</span>
                </div>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-[color:var(--cream)]/70">
              A trusted family restaurant in Sivakasi serving authentic South Indian, Chinese, tandoori and biryani specialties.
            </p>
            <div className="mt-5 flex gap-3">
              {[FacebookIcon, InstagramIcon, YoutubeIcon].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="social"
                  className="grid h-10 w-10 place-items-center rounded-full border border-[color:var(--gold)]/40 text-[color:var(--gold)] transition-all hover:bg-[color:var(--gold)] hover:text-[color:var(--brown)]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg text-[color:var(--gold)]">Quick Links</h4>
            <div className="mt-4 gold-divider w-10" />
            <ul className="mt-4 space-y-2 text-sm">
              {[
                ["Home", "/"],
                ["About Us", "/about"],
                ["Our Menu", "/menu"],
                ["Gallery", "/gallery"],
                ["Party Hall Booking", "/party-hall"],
                ["Contact", "/contact"],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="transition-colors hover:text-[color:var(--gold)]"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg text-[color:var(--gold)]">Contact</h4>
            <div className="mt-4 gold-divider w-10" />
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-[color:var(--gold)]" />
                <span>{SITE.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[color:var(--gold)]" />
                <a href={`tel:${SITE.phone}`} className="hover:text-[color:var(--gold)]">
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="h-4 w-4 shrink-0 text-[color:var(--gold)]" />
                <span>{SITE.hours}</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg text-[color:var(--gold)]">Find Us</h4>
            <div className="mt-4 gold-divider w-10" />
            <div className="mt-4 overflow-hidden rounded-2xl border border-[color:var(--gold)]/25">
              <iframe
                title="PK Hotel Map"
                src={`https://www.google.com/maps?q=${SITE.mapsQuery}&output=embed`}
                width="100%"
                height="160"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 gold-divider" />
        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-xs text-[color:var(--cream)]/60 md:flex-row">
          <div>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</div>
          <div>Crafted with love in Sivakasi, Tamil Nadu.</div>
        </div>
      </div>
    </footer>
  );
}
