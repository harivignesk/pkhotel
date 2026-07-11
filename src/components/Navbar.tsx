import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { SITE } from "../lib/site";
import { PKLogo } from "./PKLogo";

const links = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Menu", to: "/menu" },
  { label: "Gallery", to: "/gallery" },
  { label: "Party Hall", to: "/party-hall" },
  { label: "Contact", to: "/contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-xl bg-[color:var(--brown)]/85 border-b border-[color:var(--gold)]/25 py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 lg:px-8">
        <Link to="/" className="group flex items-center gap-3">
          <PKLogo size={46} className="transition-transform group-hover:scale-105" />
          <div className="hidden sm:block">
            <div className="font-sans font-black text-xl tracking-wide text-[color:var(--gold)] leading-none">
              P.K. HOTEL
            </div>
            <div className="mt-1 flex items-center gap-1.5 font-sans text-[9px] font-bold tracking-[0.2em] text-[color:var(--cream)]/90">
              <span>FAMILY RESTAURANT</span>
              <span className="rounded bg-[color:var(--destructive)] px-1 py-0.5 text-[8px] font-black text-white border border-[color:var(--gold)]/60 leading-none">A/C</span>
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="rounded-full px-4 py-2 text-sm font-medium text-[color:var(--cream)]/85 transition-colors hover:text-[color:var(--gold)]"
              activeProps={{ className: "text-[color:var(--gold)]" }}
              activeOptions={{ exact: true }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={`tel:${SITE.phone}`} className="btn-gold hidden sm:inline-flex !py-2 !px-4 !text-xs">
            <Phone className="h-4 w-4" /> Call Now
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            className="lg:hidden grid h-11 w-11 place-items-center rounded-full border border-[color:var(--gold)]/40 bg-[color:var(--maroon)]/40 text-[color:var(--cream)] backdrop-blur"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden mx-4 mt-2 rounded-2xl border border-[color:var(--gold)]/30 bg-[color:var(--brown)]/95 backdrop-blur-xl p-3 shadow-2xl animate-fade-in">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-4 py-3 text-sm font-medium text-[color:var(--cream)]/90 hover:bg-[color:var(--maroon)] hover:text-[color:var(--gold)]"
            >
              {l.label}
            </Link>
          ))}
          <a
            href={`tel:${SITE.phone}`}
            className="btn-gold mt-2 w-full"
          >
            <Phone className="h-4 w-4" /> {SITE.phoneDisplay}
          </a>
        </div>
      )}
    </header>
  );
}
