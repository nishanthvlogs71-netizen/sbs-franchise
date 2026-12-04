"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { faq } from "@/data/site";
import { cn } from "@/lib/cn";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-padding bg-surface">
      <div className="container-page">
        <SectionHeading
          eyebrow={faq.eyebrow}
          title={faq.title}
          highlight={faq.highlight}
          description={faq.description}
        />

        <div className="mx-auto mt-12 max-w-3xl space-y-3.5">
          {faq.items.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <Reveal key={item.question} delay={index * 0.04}>
                <div
                  className={cn(
                    "overflow-hidden rounded-card border bg-white transition-all duration-300",
                    isOpen
                      ? "border-royal-300 shadow-card-hover"
                      : "border-line shadow-card hover:border-royal-200"
                  )}
                >
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-display text-base font-semibold text-navy-900 sm:text-lg">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={cn(
                        "size-5 shrink-0 text-royal-600 transition-transform duration-300",
                        isOpen && "rotate-180 text-gold-600"
                      )}
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="border-t border-line px-6 pb-5 pt-4 text-[0.98rem] leading-relaxed text-muted"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
