import { FadeIn, SectionHeader } from "./ui-bits";
import southindian from "../assets/menu-southindian.jpg";
import chinese from "../assets/menu-chinese.jpg";
import biryani from "../assets/menu-biryani.jpg";
import tandoori from "../assets/menu-tandoori.jpg";
import snacks from "../assets/menu-snacks.jpg";
import beverages from "../assets/menu-beverages.jpg";

export const CATEGORIES = [
  {
    name: "South Indian",
    tag: "Morning Classics",
    image: southindian,
    items: ["Idli", "Dosa Varieties", "Poori", "Pongal", "Meals", "Mini Tiffin"],
  },
  {
    name: "Chinese",
    tag: "Wok Favourites",
    image: chinese,
    items: ["Fried Rice", "Noodles", "Manchurian", "Chilli Chicken", "Gobi", "Schezwan"],
  },
  {
    name: "Biryani",
    tag: "House Speciality",
    image: biryani,
    items: ["Chicken Biryani", "Mutton Biryani", "Egg Biryani", "Veg Biryani"],
  },
  {
    name: "Tandoori",
    tag: "From the Clay Oven",
    image: tandoori,
    items: ["Tandoori Chicken", "Chicken Tikka", "Kebabs", "Reshmi Kebab"],
  },
  {
    name: "Snacks",
    tag: "Evening Bites",
    image: snacks,
    items: ["Samosa", "Bajji", "Vada", "Cutlets", "Bonda"],
  },
  {
    name: "Beverages",
    tag: "Fresh & Cooling",
    image: beverages,
    items: ["Fresh Juices", "Filter Coffee", "Masala Tea", "Milkshakes", "Soft Drinks"],
  },
];

export function MenuCategories() {
  return (
    <section id="menu" className="relative bg-[color:var(--cream)] py-24 md:py-32 dark:bg-[color:var(--card)]">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader
          eyebrow="Signature Menu"
          title={<>A menu built on <span className="text-[color:var(--maroon)]">tradition & taste</span></>}
          subtitle="Six curated categories, hundreds of loved dishes — vegetarian and non-vegetarian, prepared fresh to order."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c, i) => (
            <FadeIn key={c.name} delay={i * 0.08}>
              <article className="group relative overflow-hidden rounded-3xl bg-[color:var(--brown)] shadow-[var(--shadow-elegant)] transition-all duration-500 hover:-translate-y-2">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={c.image}
                    alt={c.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full border border-[color:var(--gold)]/60 bg-black/40 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-[color:var(--gold)] backdrop-blur">
                    {c.tag}
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-display text-3xl font-bold text-[color:var(--cream)]">{c.name}</h3>
                  <div className="mt-2 gold-divider w-10" />
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {c.items.map((it) => (
                      <li
                        key={it}
                        className="rounded-full border border-[color:var(--gold)]/30 bg-white/5 px-3 py-1 text-xs text-[color:var(--cream)]/85 backdrop-blur"
                      >
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
