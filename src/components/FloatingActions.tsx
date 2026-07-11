import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle, Phone, UtensilsCrossed } from "lucide-react";
import { SITE } from "../lib/site";

export function FloatingActions() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Left cluster: WhatsApp + Call */}
      <div className="fixed bottom-5 left-5 z-40 flex flex-col gap-3">
        <a
          href={`https://wa.me/${SITE.whatsapp}`}
          target="_blank"
          rel="noreferrer"
          aria-label="WhatsApp"
          className="grid h-13 w-13 h-13 place-items-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform hover:scale-110 float-slow"
          style={{ height: 52, width: 52 }}
        >
          <MessageCircle className="h-6 w-6" />
        </a>
        <a
          href={`tel:${SITE.phone}`}
          aria-label="Call"
          className="grid place-items-center rounded-full bg-[color:var(--maroon)] text-[color:var(--gold)] shadow-xl transition-transform hover:scale-110"
          style={{ height: 52, width: 52 }}
        >
          <Phone className="h-5 w-5" />
        </a>
      </div>

      {/* Right cluster: Order Now + Scroll top */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
        {show && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Scroll to top"
            className="grid place-items-center rounded-full border border-[color:var(--gold)]/40 bg-[color:var(--brown)] text-[color:var(--gold)] shadow-xl transition-transform hover:scale-110"
            style={{ height: 44, width: 44 }}
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        )}
        <a
          href={`tel:${SITE.phone}`}
          className="btn-gold !py-3 !px-5 shadow-2xl"
        >
          <UtensilsCrossed className="h-4 w-4" /> Order Now
        </a>
      </div>
    </>
  );
}
