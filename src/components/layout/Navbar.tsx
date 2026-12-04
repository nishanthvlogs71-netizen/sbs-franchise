"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import { applyCta, navLinks } from "@/data/site";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy-950/95 backdrop-blur-lg">
      <nav
        aria-label="Primary navigation"
        className="container-page flex items-center justify-between py-3.5"
      >
        <a href="#home" aria-label="SBS Technologies home" className="shrink-0">
          <Logo />
        </a>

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

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#contact"
            className="text-sm font-medium text-white/80 transition hover:text-gold-400 xl:hidden"
          >
            Contact
          </a>
          <Button href={applyCta.href} size="sm" withArrow>
            Apply for Franchise
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="grid size-10 place-items-center rounded-lg text-white hover:bg-white/10 xl:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-white/10 bg-navy-950 px-5 py-5 xl:hidden">
          <div className="container-page flex flex-col gap-4 px-0">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-sm font-medium text-white/85 transition hover:text-gold-400"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="text-sm font-medium text-white/85 transition hover:text-gold-400"
            >
              Contact Us
            </a>
            <div className="pt-2">
              <Button
                href={applyCta.href}
                fullWidth
                withArrow
                onClick={() => setIsOpen(false)}
              >
                Apply for Franchise
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
