import { ArrowRight, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import OfficeIllustration from "@/components/illustrations/OfficeIllustration";
import { hero } from "@/data/site";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-brand-gradient py-16 text-white sm:py-20 lg:py-24"
    >
      {/* Background decoration */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0 bg-grid-pattern"
          style={{
            maskImage:
              "radial-gradient(ellipse at 50% 35%, black 25%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at 50% 35%, black 25%, transparent 75%)",
          }}
        />
        <div className="absolute -left-24 top-10 size-96 rounded-full bg-royal-500/30 blur-3xl" />
        <div className="absolute -right-24 bottom-0 size-96 rounded-full bg-gold-400/20 blur-3xl" />
      </div>

      <div className="container-page grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left copy */}
        <div className="lg:col-span-7">
          <Reveal>
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-gold-300 backdrop-blur-md">
              <Sparkles className="size-3.5 text-gold-400" />
              <span>{hero.brandBadge}</span>
              <span className="text-white/40">•</span>
              <span className="text-white">{hero.tagline}</span>
            </div>

            <h1 className="mt-6 text-white">
              {hero.title}{" "}
              <span className="text-gradient-gold">{hero.titleHighlight}</span>
            </h1>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-royal-100/85 sm:text-lg">
              {hero.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <p className="mt-6 border-l-4 border-gold-400 pl-4 font-display text-base font-semibold tracking-wide text-gold-300 sm:text-lg">
              {hero.slogan}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button href={hero.primaryCta.href} size="lg" withArrow>
                {hero.primaryCta.label}
              </Button>
              <Button href={hero.secondaryCta.href} variant="outline" size="lg">
                {hero.secondaryCta.label}
                <ArrowRight className="size-4" />
              </Button>
            </div>
          </Reveal>
        </div>

        {/* Right visual card */}
        <div className="lg:col-span-5">
          <Reveal delay={0.15} direction="left">
            <div className="glass relative rounded-card p-5 shadow-card-hover sm:p-6">
              <div className="overflow-hidden rounded-2xl">
                <OfficeIllustration />
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {hero.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-white/10 bg-navy-950/60 p-3.5"
                  >
                    <p className="text-xs font-medium uppercase tracking-wider text-royal-200/70">
                      {item.label}
                    </p>
                    <p className="mt-1 font-display text-sm font-bold text-gold-300 sm:text-base">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
