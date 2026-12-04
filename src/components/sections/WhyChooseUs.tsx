import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import SiteIcon from "@/components/ui/SiteIcon";
import { applyCta, whySbsFranchise } from "@/data/site";

export default function WhyChooseUs() {
  return (
    <section
      id="why-sbs"
      className="section-padding relative isolate overflow-hidden bg-surface"
    >
      {/* Background decoration */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-10 size-96 rounded-full bg-royal-200/50 blur-3xl" />
        <div className="absolute -right-24 bottom-0 size-96 rounded-full bg-gold-300/25 blur-3xl" />
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgb(35 88 214 / 0.12) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage: "linear-gradient(to bottom, black, transparent 85%)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent 85%)",
          }}
        />
      </div>

      <div className="container-page">
        <SectionHeading
          eyebrow={whySbsFranchise.eyebrow}
          title={whySbsFranchise.title}
          highlight={whySbsFranchise.highlight}
          description={whySbsFranchise.description}
        />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2">
          {whySbsFranchise.points.map((point, index) => (
            <li key={point.text}>
              <Reveal delay={index * 0.04} className="h-full">
                <article className="group relative flex h-full items-center gap-4 overflow-hidden rounded-card border border-line bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-royal-200 hover:shadow-card-hover sm:p-6">
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-linear-to-b from-gold-400 to-royal-600 transition-transform duration-300 group-hover:scale-y-100"
                  />

                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-royal-50 text-royal-600 ring-1 ring-royal-100 transition-all duration-300 group-hover:bg-navy-900 group-hover:text-gold-400 group-hover:ring-navy-900">
                    <SiteIcon name={point.icon} className="size-6" strokeWidth={1.8} />
                  </span>

                  <p className="text-[0.98rem] font-medium leading-relaxed text-navy-900">
                    {point.text}
                  </p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-12 flex justify-center">
          <Button href={applyCta.href} size="lg" withArrow>
            {applyCta.label}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
