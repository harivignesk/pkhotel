import { motion } from "framer-motion";
import { Leaf, Sparkles, ChefHat, Users, Clock, Heart, Award, Car } from "lucide-react";
import { FadeIn, SectionHeader } from "./ui-bits";

const features = [
  { icon: Heart, title: "Authentic Taste", text: "Recipes rooted in South Indian tradition." },
  { icon: Leaf, title: "Fresh Ingredients", text: "Sourced daily, prepared to order." },
  { icon: Sparkles, title: "Hygienic Kitchen", text: "Clean, monitored and quality-checked." },
  { icon: Users, title: "Family Friendly", text: "Spacious, welcoming and safe for kids." },
  { icon: Clock, title: "Quick Service", text: "Hot food, fast — no compromise." },
  { icon: Award, title: "Affordable Prices", text: "Premium quality without the premium bill." },
  { icon: Car, title: "Ample Parking", text: "Easy access with dedicated parking." },
  { icon: ChefHat, title: "Experienced Chefs", text: "Decades of taste, plated for you." },
];

export function WhyChoose() {
  return (
    <section id="why" className="bg-[color:var(--brown)] py-24 md:py-32 text-[color:var(--cream)]">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <FadeIn>
            <span className="section-eyebrow !text-[color:var(--gold)]">Why PK Hotel</span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="mt-5 font-display text-4xl font-bold text-balance sm:text-5xl md:text-6xl">
              Eight reasons families choose us, again & again
            </h2>
          </FadeIn>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="group relative overflow-hidden rounded-2xl border border-[color:var(--gold)]/20 bg-[color:var(--maroon)]/25 p-6 backdrop-blur transition-all hover:-translate-y-1 hover:border-[color:var(--gold)]/60 hover:bg-[color:var(--maroon)]/50"
            >
              <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[color:var(--gold)]/10 blur-2xl transition-opacity opacity-0 group-hover:opacity-100" />
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-[color:var(--gold)]/15 text-[color:var(--gold)] transition-transform group-hover:scale-110">
                <f.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-[color:var(--cream)]/70">{f.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
