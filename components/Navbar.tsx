"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { ThemeSwitch } from "@/components/ThemeSwitch";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    if (pathname === href) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--border-subtle)] bg-[var(--bg-page)]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          onClick={() => handleNavClick("/")}
          className="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-gold)]"
        >
          <img
            src="/images/logo-barber-moo-loujdi.jpg"
            alt="Logo Barber Moo Loujdi"
            className="h-10 w-10 rounded-full border border-[var(--accent-gold)]/60 object-cover"
          />
          <span className="flex flex-col leading-tight">
            <span className="font-serif text-lg font-bold tracking-wide text-[var(--text-primary)] sm:text-xl">
              {siteConfig.brandName}
            </span>
            <span className="text-[11px] font-medium tracking-wider text-[var(--accent-gold)] uppercase">
              {siteConfig.areaLabel}
            </span>
          </span>
        </Link>

        {/* Navigation Desktop */}
        <nav aria-label="Navigation principale" className="hidden items-center gap-7 md:flex">
          {siteConfig.navLinks.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => handleNavClick(item.href)}
                className={`text-sm font-medium transition ${
                  isActive
                    ? "text-[var(--accent-gold)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions droites */}
        <div className="flex items-center gap-2.5">
          <ThemeSwitch />

          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-[var(--accent-gold)] px-4 py-2 text-xs font-semibold text-[#0A0A0A] transition hover:opacity-90 md:inline-flex"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {mobileOpen && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-4 md:hidden">
          <nav aria-label="Navigation mobile" className="flex flex-col gap-3">
            {siteConfig.navLinks.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={`rounded-lg px-3 py-2 text-base font-medium transition ${
                    isActive
                      ? "bg-[var(--bg-surface)] text-[var(--accent-gold)]"
                      : "text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}