"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  CheckCircle2,
  Globe,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  applicationForm,
  finalCta,
  fullAddress,
  siteConfig,
} from "@/data/site";

const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(10, "Please enter a valid 10-digit phone number.")
    .max(16, "Phone number looks too long."),
  cityState: z
    .string()
    .trim()
    .min(2, "Please enter your city and state."),
  profile: z.string().min(1, "Please select your current profile."),
  plan: z.string().min(1, "Please select a franchise plan."),
  message: z.string().trim().optional(),
});

type EnquiryValues = z.infer<typeof enquirySchema>;

export default function ApplyContactSection() {
  const [submittedData, setSubmittedData] = useState<EnquiryValues | null>(
    null
  );

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      cityState: "",
      profile: applicationForm.profileOptions[0],
      plan: applicationForm.planOptions[0],
      message: "",
    },
  });

  useEffect(() => {
    const onPlanSelected = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      if (customEvent.detail) {
        setValue("plan", customEvent.detail, { shouldValidate: true });
      }
    };

    window.addEventListener("sbs:select-plan", onPlanSelected);
    return () => {
      window.removeEventListener("sbs:select-plan", onPlanSelected);
    };
  }, [setValue]);

  const onSubmit = (data: EnquiryValues) => {
    setSubmittedData(data);
  };

  const buildMailtoHref = (data: EnquiryValues) => {
    const subject = encodeURIComponent(
      `Franchise Enquiry – ${data.plan} (${data.fullName})`
    );
    const body = encodeURIComponent(
      [
        `Full Name: ${data.fullName}`,
        `Email: ${data.email}`,
        `Phone: ${data.phone}`,
        `City & State: ${data.cityState}`,
        `Profile: ${data.profile}`,
        `Selected Plan: ${data.plan}`,
        `Notes: ${data.message || "N/A"}`,
      ].join("\n")
    );
    return `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="apply"
      className="section-padding relative isolate overflow-hidden bg-brand-gradient text-white"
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
        {/* Final CTA Heading */}
        <SectionHeading
          theme="dark"
          eyebrow={finalCta.eyebrow}
          title={finalCta.title}
          highlight={finalCta.highlight}
          description={finalCta.subtitle}
        />

        <Reveal className="mt-8 flex flex-wrap justify-center gap-4">
          <Button href="#franchise-form" size="lg" withArrow>
            {finalCta.primaryButton}
          </Button>
          <Button href="#contact" variant="outline" size="lg">
            {finalCta.secondaryButton}
          </Button>
        </Reveal>

        {/* Application Form + Contact Details Grid */}
        <div className="mt-14 grid items-start gap-8 lg:grid-cols-12">
          {/* Franchise Enquiry Form */}
          <Reveal className="lg:col-span-7">
            <div
              id="franchise-form"
              className="rounded-card border border-line bg-white p-6 text-ink shadow-card-hover sm:p-8"
            >
              <h3 className="text-2xl font-bold text-navy-900">
                {applicationForm.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                {applicationForm.description}
              </p>

              {submittedData ? (
                <div className="mt-6 rounded-2xl border border-royal-200 bg-royal-50 p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 size-6 shrink-0 text-royal-600" />
                    <div>
                      <h4 className="font-display text-lg font-bold text-navy-900">
                        Enquiry Ready for {submittedData.fullName}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        Your details for{" "}
                        <strong className="text-navy-900">
                          {submittedData.plan}
                        </strong>{" "}
                        in{" "}
                        <strong className="text-navy-900">
                          {submittedData.cityState}
                        </strong>{" "}
                        have been validated. Send your enquiry directly via
                        email or reach our franchise desk by phone.
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button
                      href={buildMailtoHref(submittedData)}
                      variant="primary"
                      withArrow
                    >
                      Send via Email ({siteConfig.email})
                    </Button>
                    <Button
                      variant="outlineDark"
                      onClick={() => {
                        setSubmittedData(null);
                        reset();
                      }}
                    >
                      Submit Another Enquiry
                    </Button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="mt-6 space-y-5"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-sm font-semibold text-navy-900"
                      >
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        placeholder="Your full name"
                        {...register("fullName")}
                        className="mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-navy-900 outline-none transition focus:border-royal-600 focus:bg-white"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs font-medium text-red-600">
                          {errors.fullName.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-semibold text-navy-900"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        placeholder="+91 98765 43210"
                        {...register("phone")}
                        className="mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-navy-900 outline-none transition focus:border-royal-600 focus:bg-white"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs font-medium text-red-600">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-semibold text-navy-900"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        {...register("email")}
                        className="mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-navy-900 outline-none transition focus:border-royal-600 focus:bg-white"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs font-medium text-red-600">
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="cityState"
                        className="block text-sm font-semibold text-navy-900"
                      >
                        City & State *
                      </label>
                      <input
                        id="cityState"
                        type="text"
                        placeholder="e.g., Erode, Tamil Nadu"
                        {...register("cityState")}
                        className="mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-navy-900 outline-none transition focus:border-royal-600 focus:bg-white"
                      />
                      {errors.cityState && (
                        <p className="mt-1 text-xs font-medium text-red-600">
                          {errors.cityState.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="profile"
                        className="block text-sm font-semibold text-navy-900"
                      >
                        Your Profile *
                      </label>
                      <select
                        id="profile"
                        {...register("profile")}
                        className="mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-navy-900 outline-none transition focus:border-royal-600 focus:bg-white"
                      >
                        {applicationForm.profileOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.profile && (
                        <p className="mt-1 text-xs font-medium text-red-600">
                          {errors.profile.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="plan"
                        className="block text-sm font-semibold text-navy-900"
                      >
                        Preferred Franchise Plan *
                      </label>
                      <select
                        id="plan"
                        {...register("plan")}
                        className="mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-navy-900 outline-none transition focus:border-royal-600 focus:bg-white"
                      >
                        {applicationForm.planOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.plan && (
                        <p className="mt-1 text-xs font-medium text-red-600">
                          {errors.plan.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-semibold text-navy-900"
                    >
                      Business Background / Message (Optional)
                    </label>
                    <textarea
                      id="message"
                      rows={3}
                      placeholder="Tell us about your business goals, target city, or questions..."
                      {...register("message")}
                      className="mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-navy-900 outline-none transition focus:border-royal-600 focus:bg-white"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    fullWidth
                    loading={isSubmitting}
                  >
                    <Send className="size-4" />
                    Submit Franchise Enquiry
                  </Button>
                </form>
              )}
            </div>
          </Reveal>

          {/* Official Contact Card */}
          <Reveal delay={0.12} className="lg:col-span-5">
            <aside
              id="contact"
              className="glass rounded-card p-6 shadow-card-hover sm:p-8"
            >
              <span className="inline-block rounded-full bg-gold-400/20 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-gold-300">
                Contact Our Team
              </span>

              <h3 className="mt-4 font-display text-2xl font-bold uppercase tracking-tight text-white">
                {siteConfig.name}
              </h3>
              <p className="mt-1 text-base font-medium text-gold-300">
                {siteConfig.subtitle}
              </p>
              <p className="mt-1 text-sm text-royal-100/75">
                {siteConfig.tagline}
              </p>

              <ul className="mt-7 space-y-5 border-t border-white/15 pt-6">
                <li className="flex items-start gap-3.5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-gold-400">
                    <Globe className="size-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-royal-200/70">
                      Website
                    </p>
                    <a
                      href={siteConfig.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block text-base font-medium text-white transition hover:text-gold-300"
                    >
                      {siteConfig.url}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-gold-400">
                    <Mail className="size-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-royal-200/70">
                      Email
                    </p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="mt-0.5 block text-base font-medium text-white transition hover:text-gold-300"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-gold-400">
                    <Phone className="size-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-royal-200/70">
                      Phone
                    </p>
                    <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-base font-medium text-white">
                      {siteConfig.phones.map((phone, idx) => (
                        <span key={phone.tel} className="inline-flex items-center gap-2">
                          {idx > 0 && <span className="text-white/40">|</span>}
                          <a
                            href={`tel:${phone.tel}`}
                            className="transition hover:text-gold-300"
                          >
                            {phone.display}
                          </a>
                        </span>
                      ))}
                    </div>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-gold-400">
                    <MapPin className="size-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-royal-200/70">
                      Office Address
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed text-royal-100/90 sm:text-base">
                      {fullAddress}
                    </p>
                  </div>
                </li>
              </ul>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
