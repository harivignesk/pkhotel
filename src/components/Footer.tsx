import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, MapPin, Phone, Clock, Youtube } from "lucide-react";
import { SITE } from "../lib/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[color:var(--brown)] text-[color:var(--cream)]/85">
      <div className="pointer-events-none absolute inset-0 opacity-30 [background:radial-gradient(1200px_400px_at_50%_0%,color-mix(in_oklab,var(--gold)_20%,transparent),transparent)]" />
      <div className="relative mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-full border border-[color:var(--gold)]/50 bg-[color:var(--maroon)]/40">
                <span className="font-display text-xl font-bold gold-text">PK</span>
              </div>
              <div>
                <div className="font-display text-xl font-bold text-[color:var(--cream)]">{SITE.name}</div>
                <div className="text-[10px] tracking-[0.28em] text-[color:var(--gold)]">SINCE FAMILY DINING</div>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-[color:var(--cream)]/70">
              A trusted family restaurant in Sivakasi serving authentic South Indian, Chinese, tandoori and biryani specialties.
            </p>
            <div className="mt-5 flex gap-3">
              {[Facebook, Instagram, Youtube].map((Icon, i) => (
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
                ["Reserve a Table", "/reservation"],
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
