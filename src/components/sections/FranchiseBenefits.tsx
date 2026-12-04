// src/components/sections/FranchiseBenefits.tsx
import {
  BookOpen,
  Coins,
  Info,
  MonitorSmartphone,
  Megaphone,
  Shapes,
  Sprout,
  type LucideIcon,
} from "lucide-react";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { applyCta, benefits } from "@/data/site";

/* -------------------------------------------------------------------------
   EDITABLE CONTENT: change the text here, and the cards update.
   Keep descriptions general unless SBS Technologies has confirmed details.
   ------------------------------------------------------------------------- */

type Benefit = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const benefitItems: Benefit[] = [
  {
    icon: Shapes,
    title: "Flexible Business Opportunities",
    description:
      "Choose the franchise focus area that suits your interests, skills and local market.",
  },
  {
    icon: MonitorSmartphone,
    title: "Technology Support",
    description:
      "Get help from the SBS team with the technology and tools your franchise uses.",
  },
  {
    icon: BookOpen,
    title: "Professional Training",
    description:
      "Learn how to run your franchise and deliver SBS services with proper training.",
  },
  {
    icon: Megaphone,
    title: "Marketing Assistance",
    description:
      "Receive guidance on promoting your franchise and reaching customers in your area.",
  },
  {
    icon: Coins,
    title: "Multiple Revenue Opportunities",
    description:
      "Work across different services and focus areas, which can open more than one source of income.",
  },
  {
    icon: Sprout,
    title: "Business Growth Guidance",
    description:
      "Get advice from our team as you plan and grow your franchise over time.",
  },
];

/* ------------------------------ Component -------------------------------- */

export default function FranchiseBenefits() {
  return (
    <section
      id="benefits"
      className="section-padding relative isolate overflow-hidden bg-brand-gradient"
    >
      {/* Background decoration */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0 bg-grid-pattern"
          style={{
            maskImage: "radial-gradient(ellipse at center, black 20%, transparent 75%)",
            WebkitMaskImage: "radial-gradient(ellipse at center, black 20%, transparent 75%)",
          }}
        />
        <div className="absolute -left-24 top-0 size-96 rounded-full bg-royal-500/25 blur-3xl" />
        <div className="absolute -right-24 bottom-0 size-96 rounded-full bg-gold-400/15 blur-3xl" />
      </div>

      <div className="container-page">
        <SectionHeading
          theme="dark"
          eyebrow="Franchise Benefits"
          title="Benefits of Joining"
          highlight="SBS Technologies"
          description="Build Your Entrepreneurial Journey with the Right Technology Partner."
        />

        {/* Six benefit cards */}
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {benefitItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <li key={item.title}>
                <Reveal delay={index * 0.08} className="h-full">
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-white/10 bg-white/5 p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-gold-400/50 hover:bg-white/10 hover:shadow-[0_20px_50px_-15px_rgb(247_181_0/0.35)]">
                    {/* Soft gold glow in the corner on hover */}
                    <span
                      aria-hidden="true"
                      className="absolute -right-10 -top-10 size-32 rounded-full bg-gold-400/0 blur-2xl transition-colors duration-500 group-hover:bg-gold-400/25"
                    />

                    {/* Icon */}
                    <span className="relative grid size-14 place-items-center rounded-2xl bg-gold-400 text-navy-900 shadow-gold transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                      <Icon className="size-7" strokeWidth={1.9} />
                    </span>

                    <h3 className="relative mt-6 text-white">{item.title}</h3>
                    <p className="relative mt-3 text-[0.95rem] leading-relaxed text-royal-100/75">
                      {item.description}
                    </p>

                    {/* Line that grows across the bottom on hover */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-linear-to-r from-gold-400 to-royal-400 transition-transform duration-500 group-hover:scale-x-100"
                    />
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>

        {/* Disclaimer + call to action */}
        <Reveal className="mt-12">
          <div className="mx-auto flex max-w-3xl items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-left sm:p-5">
            <Info className="mt-0.5 size-5 shrink-0 text-gold-400" />
            <p className="text-sm leading-relaxed text-royal-100/80">
              {benefits.disclaimer}
            </p>
          </div>

          <div className="mt-8 flex justify-center">
            <Button href={applyCta.href} size="lg" withArrow>
              {applyCta.label}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}