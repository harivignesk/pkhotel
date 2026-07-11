import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { FadeIn, SectionHeader } from "./ui-bits";
import g1 from "../assets/gallery-interior.jpg";
import g2 from "../assets/gallery-chef.jpg";
import g3 from "../assets/gallery-family.jpg";
import g4 from "../assets/gallery-curry.jpg";
import g5 from "../assets/gallery-dosa.jpg";
import g6 from "../assets/gallery-tandoor.jpg";
import g7 from "../assets/menu-biryani.jpg";
import g8 from "../assets/special-1.jpg";
import g9 from "../assets/menu-tandoori.jpg";

const shots = [
  { src: g1, alt: "Dining interior", span: "lg:col-span-2 lg:row-span-2" },
  { src: g5, alt: "Dosa being made", span: "" },
  { src: g4, alt: "Chettinad curry", span: "" },
  { src: g2, alt: "Chef flambe", span: "lg:row-span-2" },
  { src: g7, alt: "Biryani pot", span: "" },
  { src: g6, alt: "Tandoor cooking", span: "lg:col-span-2" },
  { src: g3, alt: "Family dining", span: "lg:col-span-2" },
  { src: g8, alt: "Butter chicken", span: "" },
  { src: g9, alt: "Tandoori chicken", span: "" },
];

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="gallery" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader
          eyebrow="Gallery"
          title={<>A peek into <span className="text-[color:var(--maroon)]">our kitchen & table</span></>}
          subtitle="Interiors, signature plates, our chefs at work — the little details behind every great meal."
        />

        <div className="mt-16 grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] md:grid-cols-3 lg:grid-cols-4 lg:auto-rows-[200px]">
          {shots.map((s, i) => (
            <FadeIn key={i} delay={i * 0.04} className={`${s.span} h-full`}>
              <button
                onClick={() => setOpen(i)}
                className="group relative block h-full w-full overflow-hidden rounded-2xl"
              >
                <img
                  src={s.src}
                  alt={s.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <span className="absolute bottom-3 left-3 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                  {s.alt}
                </span>
              </button>
            </FadeIn>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] grid place-items-center bg-black/90 p-4"
            onClick={() => setOpen(null)}
          >
            <motion.img
              key={open}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              src={shots[open].src}
              alt={shots[open].alt}
              className="max-h-[85vh] max-w-[95vw] rounded-2xl object-contain shadow-2xl"
            />
            <button
              onClick={() => setOpen(null)}
              className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white backdrop-blur hover:bg-white/20"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
