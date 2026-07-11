import { Leaf, Sparkles, ChefHat, Users } from "lucide-react";
import { FadeIn, SectionHeader } from "./ui-bits";
import chefImg from "../assets/gallery-chef.jpg";
import interiorImg from "../assets/gallery-interior.jpg";

const pillars = [
  { icon: Leaf, title: "Fresh Ingredients", text: "Sourced daily from local markets and farms." },
  { icon: ChefHat, title: "Authentic Recipes", text: "Traditional South Indian & Chinese, made from scratch." },
  { icon: Sparkles, title: "Hygienic Kitchen", text: "Spotless, well-maintained kitchen and dining." },
  { icon: Users, title: "Family Hospitality", text: "Warm welcome for every guest, every time." },
];

export function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <FadeIn>
              <span className="section-eyebrow">Our Story</span>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h2 className="mt-5 font-display text-4xl font-bold text-balance sm:text-5xl md:text-6xl">
                A trusted family kitchen in the <span className="text-[color:var(--maroon)]">heart of Sivakasi</span>
              </h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="mt-6 text-[color:var(--muted-foreground)] leading-relaxed">
                PK Hotel has been serving the families of Sivakasi with love, care and taste that
                feels like home. Our chefs blend authentic South Indian traditions with beloved
                Chinese, tandoori and biryani favorites — all prepared using quality ingredients
                in a hygienic kitchen you can trust.
              </p>
            </FadeIn>
            <FadeIn delay={0.3}>
              <p className="mt-4 text-[color:var(--muted-foreground)] leading-relaxed">
                Whether it's a hot morning tiffin, a family lunch or a memorable dinner outing,
                every plate is a promise of authentic flavour, warm hospitality and consistent
                quality.
              </p>
            </FadeIn>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {pillars.map((p, i) => (
                <FadeIn key={p.title} delay={0.1 * i}>
                  <div className="group flex items-start gap-4 rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)] p-5 transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-elegant)]">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[color:var(--maroon)]/10 text-[color:var(--maroon)] transition-colors group-hover:bg-[color:var(--maroon)] group-hover:text-[color:var(--gold)]">
                      <p.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="font-display text-lg font-semibold">{p.title}</div>
                      <div className="mt-1 text-sm text-[color:var(--muted-foreground)]">{p.text}</div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          {/* Image collage */}
          <FadeIn delay={0.2}>
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <img
                  src={interiorImg}
                  alt="PK Hotel dining interior"
                  loading="lazy"
                  className="col-span-2 aspect-[16/10] w-full rounded-3xl object-cover shadow-[var(--shadow-elegant)]"
                />
                <img
                  src={chefImg}
                  alt="Chef preparing signature dishes"
                  loading="lazy"
                  className="aspect-[3/4] w-full rounded-3xl object-cover shadow-[var(--shadow-elegant)]"
                />
                <div className="glass-card grid place-items-center rounded-3xl p-6 text-center">
                  <div>
                    <div className="font-display text-5xl font-bold gold-text">25+</div>
                    <div className="mt-2 text-xs uppercase tracking-[0.28em] text-[color:var(--muted-foreground)]">
                      Years serving Sivakasi
                    </div>
                    <div className="mt-4 gold-divider mx-auto w-8" />
                    <div className="mt-4 text-sm text-[color:var(--muted-foreground)]">
                      From breakfast tiffins to late-night biryani.
                    </div>
                  </div>
                </div>
              </div>
              <div className="pointer-events-none absolute -inset-8 -z-10 rounded-[3rem] bg-[color:var(--gold)]/10 blur-3xl" />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
