"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { PhoneIcon } from "@/components/Icons";
import { navLinks, site } from "@/lib/content";

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[var(--header-h)] max-w-[1150px] items-center justify-between px-5">
        <a href="#hero" aria-label="VB Concrete & ICF Structures home" onClick={() => setOpen(false)}>
          <Image
            src="/images/logo.png"
            alt="VB Concrete & ICF Structures"
            width={80}
            height={80}
            className="size-12 md:size-20"
            priority
          />
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="text-[14px] text-muted transition-colors hover:text-foreground">
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full bg-accent px-4 py-2 text-[14px] font-medium text-white transition-colors hover:bg-accent-hover"
          >
            Contact Us
          </a>
        </nav>

        <div className="flex items-center gap-1 md:hidden">
          <a
            href={site.phoneHref}
            aria-label={`Call ${site.phone}`}
            className="flex size-11 items-center justify-center text-accent"
          >
            <PhoneIcon className="size-5" />
          </a>
          <button
            type="button"
            className="flex size-11 items-center justify-center"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3.5 w-6">
              <span
                className={`absolute left-0 h-0.5 w-6 bg-foreground transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 h-0.5 w-6 bg-foreground transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`}
              />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col border-t border-black/5 bg-white px-5 py-3 md:hidden" aria-label="Mobile">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="flex min-h-11 items-center text-base text-foreground"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-1 flex min-h-11 w-fit items-center rounded-full bg-accent px-5 text-sm font-medium text-white"
          >
            Contact Us
          </a>
        </nav>
      )}
    </header>
  );
}
