"use client";

import { CheckCircle2, Info, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { investmentPlans } from "@/data/site";
import { cn } from "@/lib/cn";

export default function InvestmentPlans() {
  const handleSelectPlan = (planLabel: string) => {
    window.dispatchEvent(
      new CustomEvent("sbs:select-plan", { detail: planLabel })
    );
    const applyEl = document.getElementById("apply");
    if (applyEl) {
      applyEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="plans" className="section-padding bg-surface">
      <div className="container-page">
        <SectionHeading
          eyebrow={investmentPlans.eyebrow}
          title={investmentPlans.title}
          highlight={investmentPlans.highlight}
          description={investmentPlans.description}
        />

        {/* 5 Franchise Plans Grid */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {investmentPlans.plans.map((plan, index) => {
            const isFeatured = Boolean(plan.featured);
            const planOptionLabel = `${plan.name} – ${plan.price}`;

            return (
              <Reveal
                key={plan.id}
                delay={index * 0.06}
                className={cn(
                  "h-full",
                  // On 3-column desktop grid, let the last 2 plans align nicely or span symmetrically
                  index === 3 && "lg:col-span-1",
                  index === 4 && "md:col-span-2 lg:col-span-2"
                )}
              >
                <article
                  className={cn(
                    "relative flex h-full flex-col justify-between overflow-hidden rounded-card p-7 transition-all duration-300 hover:-translate-y-1.5",
                    isFeatured
                      ? "border-2 border-gold-400 bg-brand-gradient text-white shadow-card-hover"
                      : "border border-line bg-white text-ink shadow-card hover:border-royal-300 hover:shadow-card-hover"
                  )}
                >
                  {plan.badge && (
                    <span
                      className={cn(
                        "inline-flex w-fit items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider",
                        isFeatured
                          ? "bg-gold-400 text-navy-900"
                          : "bg-royal-50 text-royal-700 ring-1 ring-royal-200"
                      )}
                    >
                      {isFeatured && <Sparkles className="size-3.5" />}
                      {plan.badge}
                    </span>
                  )}

                  <div className="mt-5">
                    <h3
                      className={cn(
                        "text-xl font-bold tracking-tight",
                        isFeatured ? "text-white" : "text-navy-900"
                      )}
                    >
                      {plan.name}
                    </h3>

                    <div className="mt-3 flex items-baseline gap-2">
                      <span
                        className={cn(
                          "font-display text-3xl font-extrabold sm:text-4xl",
                          isFeatured ? "text-gradient-gold" : "text-royal-600"
                        )}
                      >
                        {plan.price}
                      </span>
                    </div>
                  </div>

                  <ul
                    className={cn(
                      "mt-6 flex-1 space-y-3 border-t pt-6",
                      isFeatured ? "border-white/15" : "border-line"
                    )}
                  >
                    {plan.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={cn(
                            "mt-0.5 size-5 shrink-0",
                            isFeatured ? "text-gold-400" : "text-royal-600"
                          )}
                        />
                        <span
                          className={cn(
                            "text-[0.95rem] leading-snug",
                            isFeatured ? "text-royal-100/90" : "text-muted"
                          )}
                        >
                          {benefit}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <Button
                      variant={isFeatured ? "primary" : "secondary"}
                      fullWidth
                      withArrow
                      onClick={() => handleSelectPlan(planOptionLabel)}
                    >
                      Apply for {plan.name}
                    </Button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Official Disclaimer */}
        <Reveal className="mt-10">
          <div className="mx-auto flex max-w-4xl items-start gap-3 rounded-2xl border border-royal-200 bg-white p-4 shadow-sm sm:p-5">
            <Info className="mt-0.5 size-5 shrink-0 text-royal-600" />
            <p className="text-sm leading-relaxed text-muted">
              {investmentPlans.disclaimer}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
