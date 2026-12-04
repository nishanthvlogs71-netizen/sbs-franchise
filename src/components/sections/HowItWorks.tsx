import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import SiteIcon from "@/components/ui/SiteIcon";
import { applyCta, howItWorks } from "@/data/site";

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="section-padding relative isolate overflow-hidden bg-surface"
    >
      {/* Background decoration */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-24 top-20 size-80 rounded-full bg-gold-300/20 blur-3xl" />
        <div className="absolute -left-24 bottom-10 size-80 rounded-full bg-royal-200/40 blur-3xl" />
      </div>

      <div className="container-page">
        <SectionHeading
          eyebrow={howItWorks.eyebrow}
          title={howItWorks.title}
          highlight={howItWorks.highlight}
          description={howItWorks.description}
        />

        <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {howItWorks.steps.map((step, index) => (
            <li
              key={step.stepNumber}
              className={index === 6 ? "sm:col-span-2 lg:col-span-1" : undefined}
            >
              <Reveal delay={index * 0.06} className="h-full">
                <article className="group relative flex h-full flex-col rounded-card border border-line bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-royal-300 hover:shadow-card-hover">
                  <div className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-2xl bg-royal-50 text-royal-600 ring-1 ring-royal-100 transition-all duration-300 group-hover:bg-navy-900 group-hover:text-gold-400 group-hover:ring-navy-900">
                      <SiteIcon
                        name={step.icon}
                        className="size-6"
                        strokeWidth={1.8}
                      />
                    </span>

                    <span className="inline-flex size-8 items-center justify-center rounded-full bg-gold-400 font-display text-sm font-bold text-navy-900">
                      {step.stepNumber}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-navy-900">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[0.95rem] leading-relaxed text-muted">
                    {step.description}
                  </p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal className="mt-12 flex justify-center">
          <Button href={applyCta.href} size="lg" withArrow>
            {applyCta.label}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
