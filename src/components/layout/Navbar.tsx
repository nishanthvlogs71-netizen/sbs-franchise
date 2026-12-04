"use client";

import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import { applyCta, navLinks, siteConfig } from "@/data/site";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy-950/95 backdrop-blur-lg">
      <nav
        aria-label="Primary navigation"
        className="container-page flex items-center justify-between gap-3 py-2.5 sm:py-3.5"
      >
        <a
          href="#home"
          aria-label="SBS Technologies home"
          className="shrink-0"
          onClick={() => setIsOpen(false)}
        >
          <Logo />
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-5 xl:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/80 transition hover:text-gold-400"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 xl:flex">
          <Button href={applyCta.href} size="sm" withArrow>
            Apply for Franchise
          </Button>
        </div>

        {/* Mobile / Tablet right actions */}
        <div className="flex items-center gap-2 xl:hidden">
          <Button
            href={applyCta.href}
            size="sm"
            className="px-3.5 py-2 text-xs sm:px-5 sm:text-sm"
            onClick={() => setIsOpen(false)}
          >
            Apply
          </Button>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="grid size-10 place-items-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:bg-white/10"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile / Tablet Drawer */}
      {isOpen && (
        <div className="border-t border-white/10 bg-navy-950/98 backdrop-blur-xl xl:hidden">
          <div className="container-page py-4">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="flex min-h-[44px] items-center rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm font-medium text-white/90 transition hover:border-gold-400/50 hover:bg-white/10 hover:text-gold-300"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm font-medium text-white/90 transition hover:border-gold-400/50 hover:bg-white/10 hover:text-gold-300"
              >
                Contact Us
              </a>
            </div>

            <div className="mt-4 flex flex-col gap-2.5 border-t border-white/10 pt-4 sm:flex-row">
              <Button
                href={applyCta.href}
                fullWidth
                withArrow
                onClick={() => setIsOpen(false)}
              >
                Apply for Franchise
              </Button>
              <a
                href={`tel:${siteConfig.phones[0].tel}`}
                onClick={() => setIsOpen(false)}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <Phone className="size-4 text-gold-400" />
                <span>Call {siteConfig.phones[0].display}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
