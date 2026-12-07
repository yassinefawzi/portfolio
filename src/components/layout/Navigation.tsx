"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { navigation } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const sectionIds = navigation.map((item) => item.href.replace("#", ""));

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const offsets = sectionIds
        .map((id) => {
          const el = document.getElementById(id);
          if (!el) return null;
          return { id, top: el.getBoundingClientRect().top };
        })
        .filter(Boolean) as Array<{ id: string; top: number }>;

      const current = [...offsets]
        .reverse()
        .find((section) => section.top <= 120);

      if (current) setActive(current.id);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open ? "nav-blur" : "bg-transparent",
      )}
    >
      <div className="container flex h-[4.5rem] items-center justify-between">
        <Link
          href="#home"
          className="group focus-ring flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <span className="relative flex h-9 w-9 overflow-hidden border border-border transition-colors group-hover:border-accent">
            {siteConfig.portrait ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={siteConfig.portrait}
                alt=""
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="flex h-full w-full items-center justify-center text-sm font-medium tracking-[0.08em] text-accent">
                {siteConfig.monogram}
              </span>
            )}
          </span>
          <span className="font-display text-[1.05rem] tracking-[-0.03em]">
            {siteConfig.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {navigation.map((item) => {
            const id = item.href.replace("#", "");
            return (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "focus-ring relative text-sm transition-colors",
                  active === id
                    ? "text-text-primary"
                    : "text-text-secondary hover:text-text-primary",
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "absolute -bottom-2 left-0 h-px w-full origin-left bg-accent transition-transform duration-300",
                    active === id ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </a>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Button href="#contact" variant="secondary" className="min-h-11 px-5">
            Let&apos;s talk
          </Button>
        </div>

        <button
          type="button"
          className="focus-ring relative flex h-11 w-11 items-center justify-center border border-border lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">Menu</span>
          <span
            className={cn(
              "absolute h-px w-5 bg-text-primary transition-transform duration-300",
              open ? "translate-y-0 rotate-45" : "-translate-y-1.5",
            )}
          />
          <span
            className={cn(
              "absolute h-px w-5 bg-text-primary transition-opacity duration-200",
              open ? "opacity-0" : "opacity-100",
            )}
          />
          <span
            className={cn(
              "absolute h-px w-5 bg-text-primary transition-transform duration-300",
              open ? "translate-y-0 -rotate-45" : "translate-y-1.5",
            )}
          />
        </button>
      </div>

      <div
        id="mobile-nav"
        className={cn(
          "border-t border-border bg-bg-main lg:hidden",
          open ? "block" : "hidden",
        )}
      >
        <nav className="container flex flex-col gap-1 py-6" aria-label="Mobile">
          {navigation.map((item) => {
            const id = item.href.replace("#", "");
            return (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "focus-ring border-b border-border px-1 py-4 text-lg transition-colors",
                  active === id ? "text-accent" : "text-text-primary",
                )}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            );
          })}
          <Button
            href="#contact"
            className="mt-6 w-full"
            onClick={() => setOpen(false)}
          >
            Let&apos;s talk
          </Button>
        </nav>
      </div>
    </header>
  );
}
