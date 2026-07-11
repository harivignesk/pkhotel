import { Award } from "lucide-react";
import { FadeIn, SectionHeader } from "./ui-bits";
import s1 from "../assets/special-1.jpg";
import s2 from "../assets/special-2.jpg";
import s3 from "../assets/special-3.jpg";

const specials = [
  {
    name: "PK Special Butter Chicken",
    desc: "Slow-simmered in tomato, cashew and butter gravy. Best with garlic naan.",
    price: "₹280",
    image: s1,
    badge: "Chef Recommended",
  },
  {
    name: "Dum Mutton Biryani",
    desc: "Long-grain basmati layered with tender mutton, saffron and whole spices.",
    price: "₹320",
    image: s2,
    badge: "House Speciality",
  },
  {
    name: "Paneer Tikka Masala",
    desc: "Chargrilled paneer in creamy tomato gravy with a whisper of kasuri methi.",
    price: "₹220",
    image: s3,
    badge: "Chef Recommended",
  },
];

export function ChefsSpecial() {
  return (
    <section id="specials" className="relative overflow-hidden py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 opacity-50 [background:radial-gradient(700px_400px_at_20%_0%,color-mix(in_oklab,var(--gold)_18%,transparent),transparent),radial-gradient(700px_400px_at_100%_100%,color-mix(in_oklab,var(--maroon)_18%,transparent),transparent)]" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader
          eyebrow="Chef's Special"
          title={<>Dishes our regulars <span className="text-[color:var(--maroon)]">order again & again</span></>}
          subtitle="Hand-picked signatures the kitchen is most proud of — plated with premium care."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {specials.map((s, i) => (
            <FadeIn key={s.name} delay={i * 0.1}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-[color:var(--card)] shadow-[var(--shadow-elegant)] transition-all hover:-translate-y-2">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                  />
                  <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-[color:var(--maroon)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[color:var(--gold)]">
                    <Award className="h-3 w-3" /> {s.badge}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-2xl font-bold">{s.name}</h3>
                    <span className="whitespace-nowrap rounded-full bg-[color:var(--gold)]/15 px-3 py-1 font-display text-lg font-bold text-[color:var(--maroon)]">
                      {s.price}
                    </span>
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[color:var(--muted-foreground)]">
                    {s.desc}
                  </p>
                  <div className="mt-5 gold-divider" />
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
