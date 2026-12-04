// src/components/sections/WhyChooseUs.tsx
import {
  Compass,
  GraduationCap,
  Handshake,
  Headset,
  Layers,
  Megaphone,
  type LucideIcon,
} from "lucide-react";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { applyCta, navLinks } from "@/data/site";

/* -------------------------------------------------------------------------
   EDITABLE CONTENT: change the text here, and the cards update.
   ------------------------------------------------------------------------- */

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const features: Feature[] = [
  {
    icon: Compass,
    title: "Business Guidance",
    description:
      "Get direction from the SBS team on setting up and running your franchise.",
  },
  {
    icon: Headset,
    title: "Technical Support",
    description:
      "Reach out to our team when you need help with technology and tools.",
  },
  {
    icon: GraduationCap,
    title: "Training & Development",
    description:
      "Learn how to deliver SBS services, with training to help you and your team grow.",
  },
  {
    icon: Megaphone,
    title: "Marketing Assistance",
    description:
      "Get help promoting your franchise so more people in your area can find you.",
  },
  {
    icon: Layers,
    title: "Multiple Business Opportunities",
    description:
      "Choose from several focus areas, from IT training to digital services.",
  },
  {
    icon: Handshake,
    title: "Long-Term Partnership",
    description:
      "We aim to grow together with our franchise partners over the long run.",
  },
];

// Finds the Navbar link labelled "Why Choose Us" and uses its target as this
// section's id, so the two always match.
const sectionId =
  navLinks.find((link) => link.label === "Why Choose Us")?.href.replace("#", "") ??
  "why-choose-us";

/* ------------------------------ Component -------------------------------- */

export default function WhyChooseUs() {
  return (
    <section
      id={sectionId}
      className="section-padding relative isolate overflow-hidden bg-surface"
    >
      {/* Soft background decoration */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-10 size-96 rounded-full bg-royal-200/50 blur-3xl" />
        <div className="absolute -right-24 bottom-0 size-96 rounded-full bg-gold-300/25 blur-3xl" />
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgb(35 88 214 / 0.12) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage: "linear-gradient(to bottom, black, transparent 80%)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent 80%)",
          }}
        />
      </div>

      <div className="container-page">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Why Choose"
          highlight="SBS Technologies?"
          description="Your Journey Towards Technology Entrepreneurship Starts Here."
        />

        {/* Six feature cards */}
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <li key={feature.title}>
                <Reveal delay={index * 0.08} className="h-full">
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-2 hover:border-royal-200 hover:shadow-card-hover">
                    {/* Gold line that grows across the top on hover */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-linear-to-r from-gold-400 to-gold-500 transition-transform duration-500 group-hover:scale-x-100"
                    />

                    {/* Large faded number */}
                    <span
                      aria-hidden="true"
                      className="absolute right-6 top-4 select-none font-display text-5xl font-extrabold text-royal-100 transition-colors duration-300 group-hover:text-gold-300/70"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* Icon */}
                    <span className="relative grid size-14 place-items-center rounded-2xl bg-royal-50 text-royal-600 ring-1 ring-royal-100 transition-all duration-300 group-hover:rotate-3 group-hover:scale-110 group-hover:bg-navy-900 group-hover:text-gold-400 group-hover:ring-navy-900">
                      <Icon className="size-7" strokeWidth={1.8} />
                    </span>

                    <h3 className="mt-6">{feature.title}</h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
                      {feature.description}
                    </p>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>

        {/* Call-to-action banner */}
        <Reveal className="mt-14">
          <div className="relative overflow-hidden rounded-card bg-brand-gradient px-6 py-10 text-center shadow-card-hover sm:px-12">
            <div
              aria-hidden="true"
              className="absolute -right-16 -top-16 size-56 rounded-full bg-gold-400/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-20 -left-10 size-56 rounded-full bg-royal-500/30 blur-3xl"
            />
            <div className="relative flex flex-col items-center justify-between gap-6 md:flex-row md:text-left">
              <div className="max-w-xl">
                <h3 className="text-xl text-white sm:text-2xl">
                  Ready to explore a franchise with SBS Technologies?
                </h3>
                <p className="mt-2 text-royal-100/80">
                  Share your details and our team will get in touch to discuss your options.
                </p>
              </div>
              <Button href={applyCta.href} size="lg" withArrow className="shrink-0">
                {applyCta.label}
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}