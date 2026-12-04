import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import SiteIcon from "@/components/ui/SiteIcon";
import { applyCta, softwarePortfolio } from "@/data/site";

export default function SoftwarePortfolio() {
  return (
    <section
      id="portfolio"
      className="section-padding relative isolate overflow-hidden bg-brand-gradient"
    >
      {/* Background decoration */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0 bg-grid-pattern"
          style={{
            maskImage:
              "radial-gradient(ellipse at center, black 20%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black 20%, transparent 75%)",
          }}
        />
        <div className="absolute -left-24 top-0 size-96 rounded-full bg-royal-500/25 blur-3xl" />
        <div className="absolute -right-24 bottom-0 size-96 rounded-full bg-gold-400/15 blur-3xl" />
      </div>

      <div className="container-page">
        <SectionHeading
          theme="dark"
          eyebrow={softwarePortfolio.eyebrow}
          title={softwarePortfolio.title}
          highlight={softwarePortfolio.highlight}
          description={softwarePortfolio.description}
        />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {softwarePortfolio.products.map((product, index) => (
            <li key={product.name}>
              <Reveal delay={index * 0.04} className="h-full">
                <article className="group relative flex h-full items-start gap-4 overflow-hidden rounded-card border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-400/50 hover:bg-white/10 hover:shadow-[0_20px_50px_-15px_rgb(247_181_0/0.3)]">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gold-400 text-navy-900 shadow-gold transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
                    <SiteIcon
                      name={product.icon}
                      className="size-6"
                      strokeWidth={1.9}
                    />
                  </span>

                  <div>
                    <span className="inline-block text-[0.7rem] font-semibold uppercase tracking-widest text-gold-300">
                      {product.category}
                    </span>
                    <h3 className="mt-1 text-lg font-semibold text-white">
                      {product.name}
                    </h3>
                  </div>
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
