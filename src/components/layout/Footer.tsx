import { Globe, Mail, MapPin, Phone } from "lucide-react";
import Logo from "@/components/ui/Logo";
import {
  footer,
  fullAddress,
  investmentPlans,
  navLinks,
  siteConfig,
} from "@/data/site";

export default function Footer() {
  const year = 2026;

  return (
    <footer className="border-t border-white/10 bg-navy-950 text-white">
      <div className="container-page py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div className="lg:col-span-1">
            <a href="#home" aria-label="Back to top">
              <Logo />
            </a>
            <p className="mt-4 text-sm font-medium text-gold-300">
              {siteConfig.subtitle} • {siteConfig.tagline}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-royal-100/75">
              {footer.about}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-base font-semibold text-white">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-royal-100/75">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition hover:text-gold-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#who-can-apply" className="transition hover:text-gold-400">
                  Who Can Apply
                </a>
              </li>
            </ul>
          </div>

          {/* Investment Tiers */}
          <div>
            <h3 className="text-base font-semibold text-white">
              Franchise Plans
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-royal-100/75">
              {investmentPlans.plans.map((plan) => (
                <li key={plan.id}>
                  <a
                    href="#plans"
                    className="flex items-center justify-between gap-2 transition hover:text-gold-400"
                  >
                    <span>{plan.name}</span>
                    <span className="font-semibold text-gold-300">
                      {plan.price}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-base font-semibold text-white">Contact Us</h3>
            <ul className="mt-4 space-y-3 text-sm text-royal-100/80">
              <li className="flex items-start gap-2.5">
                <Globe className="mt-0.5 size-4 shrink-0 text-gold-400" />
                <a
                  href={siteConfig.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-gold-400"
                >
                  {siteConfig.url}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 size-4 shrink-0 text-gold-400" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="transition hover:text-gold-400"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 size-4 shrink-0 text-gold-400" />
                <div className="flex flex-col gap-1">
                  {siteConfig.phones.map((phone) => (
                    <a
                      key={phone.tel}
                      href={`tel:${phone.tel}`}
                      className="transition hover:text-gold-400"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold-400" />
                <span>{fullAddress}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-royal-100/60 sm:flex-row">
          <p>
            © {year} {footer.copyrightHolder}. All rights reserved.
          </p>
          <p>
            {siteConfig.networkName} • {siteConfig.subtitle}
          </p>
        </div>
      </div>
    </footer>
  );
}
