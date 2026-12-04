import { Check } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import SiteIcon from "@/components/ui/SiteIcon";
import { supportPillars } from "@/data/site";

export default function SupportSection() {
  return (
    <section id="support" className="section-padding bg-white">
      <div className="container-page">
        <SectionHeading
          eyebrow={supportPillars.eyebrow}
          title={supportPillars.title}
          highlight={supportPillars.highlight}
          description={supportPillars.description}
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {supportPillars.categories.map((category, index) => (
            <Reveal key={category.title} delay={index * 0.08} className="h-full">
              <article className="group flex h-full flex-col rounded-card border border-line bg-surface p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-royal-300 hover:bg-white hover:shadow-card-hover">
                <span className="grid size-13 place-items-center rounded-2xl bg-royal-600 text-white shadow-sm transition-all duration-300 group-hover:bg-navy-900 group-hover:text-gold-400">
                  <SiteIcon
                    name={category.icon}
                    className="size-6"
                    strokeWidth={1.8}
                  />
                </span>

                <h3 className="mt-5 text-xl font-bold text-navy-900">
                  {category.title}
                </h3>

                <ul className="mt-5 space-y-2.5 border-t border-line pt-4">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-[0.94rem] leading-snug text-muted"
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-royal-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
