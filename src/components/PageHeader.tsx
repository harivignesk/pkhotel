import { FadeIn } from "./ui-bits";

export function PageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-[color:var(--brown)] pt-32 pb-20 text-[color:var(--cream)]">
      <div className="pointer-events-none absolute inset-0 opacity-50 [background:radial-gradient(700px_300px_at_50%_0%,color-mix(in_oklab,var(--gold)_25%,transparent),transparent)]" />
      <div className="relative mx-auto max-w-4xl px-5 text-center lg:px-8">
        <FadeIn>
          <span className="section-eyebrow !text-[color:var(--gold)]">{eyebrow}</span>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h1 className="mt-6 font-display text-5xl font-bold text-balance sm:text-6xl md:text-7xl">
            {title}
          </h1>
        </FadeIn>
        {subtitle && (
          <FadeIn delay={0.2}>
            <p className="mt-6 text-balance text-[color:var(--cream)]/75">{subtitle}</p>
          </FadeIn>
        )}
      </div>
    </section>
  );
}
