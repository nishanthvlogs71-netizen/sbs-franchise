// src/components/sections/HowItWorks.tsx
import {
  ClipboardCheck,
  FileSignature,
  FileText,
  Info,
  MessagesSquare,
  Rocket,
  type LucideIcon,
} from "lucide-react";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { applyCta } from "@/data/site";

/* -------------------------------------------------------------------------
   EDITABLE CONTENT: change the text here, and the timeline updates.
   Add exact timelines or requirements only after SBS Technologies confirms them.
   ------------------------------------------------------------------------- */

type Step = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const steps: Step[] = [
  {
    icon: FileText,
    title: "Submit Application",
    description: "Fill in the franchise application form with your details.",
  },
  {
    icon: MessagesSquare,
    title: "Initial Discussion",
    description: "Our team contacts you to understand your goals and answer your questions.",
  },
  {
    icon: ClipboardCheck,
    title: "Business Evaluation",
    description: "We review your location, budget and preferred franchise type together.",
  },
  {
    icon: FileSignature,
    title: "Agreement & Training",
    description: "Complete the franchise agreement and begin your training.",
  },
  {
    icon: Rocket,
    title: "Launch Your Franchise",
    description: "Open your franchise with guidance from the SBS team.",
  },
];

const note =
  "The steps above describe the general process. The SBS team will explain the details for your franchise type during the initial discussion.";

/* ------------------------------ Component -------------------------------- */

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="section-padding relative isolate overflow-hidden bg-white"
    >
      {/* Background decoration */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-72 bg-linear-to-b from-royal-50 to-transparent" />
        <div className="absolute -right-24 top-20 size-80 rounded-full bg-gold-300/20 blur-3xl" />
        <div className="absolute -left-24 bottom-10 size-80 rounded-full bg-royal-200/40 blur-3xl" />
      </div>

      <div className="container-page">
        <SectionHeading
          eyebrow="How It Works"
          title="Your Franchise Journey in"
          highlight="5 Simple Steps"
          description="From your first application to opening day, here is how the process works."
        />

        {/* Timeline */}
        <ol className="relative mt-16 grid gap-8 lg:grid-cols-5 lg:gap-6">
          {/* Horizontal connecting line (desktop) */}
          <span
            aria-hidden="true"
            className="absolute left-[10%] right-[10%] top-8 hidden h-0.5 bg-linear-to-r from-royal-200 via-gold-400 to-royal-200 lg:block"
          />
          {/* Vertical connecting line (mobile and tablet) */}
          <span
            aria-hidden="true"
            className="absolute bottom-8 left-8 top-8 w-0.5 -translate-x-1/2 bg-linear-to-b from-royal-200 via-gold-400 to-royal-200 lg:hidden"
          />

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <li key={step.title}>
                <Reveal
                  delay={index * 0.1}
                  className="group relative h-full pl-24 lg:pl-0 lg:text-center"
                >
                  {/* Numbered icon circle */}
                  <div className="absolute left-0 top-0 z-10 lg:relative lg:mx-auto lg:w-fit">
                    <span className="grid size-16 place-items-center rounded-full bg-white text-royal-600 shadow-card ring-4 ring-royal-100 transition-all duration-300 group-hover:scale-110 group-hover:bg-navy-900 group-hover:text-gold-400 group-hover:ring-gold-300">
                      <Icon className="size-7" strokeWidth={1.8} />
                    </span>
                    <span className="absolute -right-1 -top-1 grid size-6 place-items-center rounded-full bg-gold-400 font-display text-xs font-bold text-navy-900 ring-2 ring-white">
                      {index + 1}
                    </span>
                  </div>

                  {/* Step card */}
                  <div className="rounded-card border border-line bg-white p-5 shadow-card transition-all duration-300 group-hover:-translate-y-1 group-hover:border-royal-200 group-hover:shadow-card-hover lg:mt-6">
                    <h3 className="text-lg">{step.title}</h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>

        {/* Note + call to action */}
        <Reveal className="mt-14">
          <div className="mx-auto flex max-w-3xl items-start gap-3 rounded-2xl border border-royal-100 bg-royal-50 p-4 sm:p-5">
            <Info className="mt-0.5 size-5 shrink-0 text-royal-600" />
            <p className="text-sm leading-relaxed text-muted">{note}</p>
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