import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { SectionHeader } from "./ui-bits";

const reviews = [
  {
    name: "Priya Ramesh",
    role: "Sivakasi",
    rating: 5,
    text: "Best biryani in Sivakasi, hands down. My kids love the dosa and the service is always warm. It's our Sunday tradition!",
  },
  {
    name: "Arun Kumar",
    role: "Regular Guest",
    rating: 5,
    text: "The tandoori platter and butter chicken are outstanding. Clean, spacious and the staff genuinely cares. Highly recommended.",
  },
  {
    name: "Meena Selvaraj",
    role: "Family Diner",
    rating: 5,
    text: "Authentic South Indian breakfast that reminds me of my grandmother's kitchen. Filter coffee is perfect every single time.",
  },
  {
    name: "Karthik R.",
    role: "Foodie",
    rating: 5,
    text: "From Schezwan noodles to chicken tikka, everything is fresh and full of flavour. Great value for the quality you get.",
  },
];

export function Reviews() {
  const [i, setI] = useState(0);
  const next = () => setI((v) => (v + 1) % reviews.length);
  const prev = () => setI((v) => (v - 1 + reviews.length) % reviews.length);
  useEffect(() => {
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="reviews" className="relative overflow-hidden bg-[color:var(--cream)] py-24 md:py-32 dark:bg-[color:var(--card)]">
      <div className="mx-auto max-w-5xl px-5 lg:px-8">
        <SectionHeader
          eyebrow="Guest Love"
          title={<>What our <span className="text-[color:var(--maroon)]">guests say</span></>}
        />

        <div className="relative mt-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
              className="glass-card mx-auto max-w-3xl rounded-3xl p-8 sm:p-12 text-center shadow-[var(--shadow-elegant)]"
            >
              <Quote className="mx-auto h-10 w-10 text-[color:var(--gold)]" />
              <p className="mt-6 font-display text-xl italic leading-relaxed sm:text-2xl">
                "{reviews[i].text}"
              </p>
              <div className="mt-6 flex justify-center gap-1">
                {Array.from({ length: reviews[i].rating }).map((_, k) => (
                  <Star key={k} className="h-4 w-4 fill-[color:var(--gold)] text-[color:var(--gold)]" />
                ))}
              </div>
              <div className="mt-4">
                <div className="font-semibold">{reviews[i].name}</div>
                <div className="text-xs uppercase tracking-[0.24em] text-[color:var(--muted-foreground)]">
                  {reviews[i].role}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              onClick={prev}
              aria-label="Previous"
              className="grid h-11 w-11 place-items-center rounded-full border border-[color:var(--border)] bg-[color:var(--card)] transition-colors hover:bg-[color:var(--maroon)] hover:text-[color:var(--gold)]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex gap-2">
              {reviews.map((_, k) => (
                <button
                  key={k}
                  onClick={() => setI(k)}
                  aria-label={`Review ${k + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    k === i ? "w-8 bg-[color:var(--maroon)]" : "w-2 bg-[color:var(--border)]"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              aria-label="Next"
              className="grid h-11 w-11 place-items-center rounded-full border border-[color:var(--border)] bg-[color:var(--card)] transition-colors hover:bg-[color:var(--maroon)] hover:text-[color:var(--gold)]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
