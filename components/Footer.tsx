import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { CurrentYear } from "@/components/CurrentYear";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] pb-24 pt-12 md:pb-12">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {/* Marque & positionnement */}
        <div className="space-y-3">
          <p className="font-serif text-xl font-bold text-[var(--text-primary)]">
            {siteConfig.brandName}
          </p>
          <p className="text-sm text-[var(--accent-gold)]">{siteConfig.tagline}</p>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {siteConfig.roleBadge}. Service exclusivement à domicile, déplacement inclus.
          </p>
        </div>

        {/* Navigation */}
        <div className="space-y-3">
          <h2 className="text-xs font-semibold tracking-wider text-[var(--text-primary)] uppercase">
            Navigation
          </h2>
          <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
            {siteConfig.navLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition hover:text-[var(--accent-gold)]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/mentions-legales"
                className="transition hover:text-[var(--accent-gold)]"
              >
                Mentions légales &amp; confidentialité
              </Link>
            </li>
          </ul>
        </div>

        {/* Zone d'intervention */}
        <div className="space-y-3">
          <h2 className="text-xs font-semibold tracking-wider text-[var(--text-primary)] uppercase">
            Zone d&apos;intervention
          </h2>
          <div className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-gold)]" />
            <div>
              <p className="font-medium text-[var(--text-primary)]">{siteConfig.areaLabel}</p>
              <p className="mt-1 text-xs leading-relaxed">
                Départements : {siteConfig.departments.join(" · ")}
              </p>
            </div>
          </div>
        </div>

        {/* Contact direct */}
        <div className="space-y-3">
          <h2 className="text-xs font-semibold tracking-wider text-[var(--text-primary)] uppercase">
            Contact direct
          </h2>
          <div className="space-y-2.5 text-sm text-[var(--text-secondary)]">
            <a
              href={siteConfig.phoneHref}
              className="flex items-center gap-2 transition hover:text-[var(--accent-gold)]"
            >
              <Phone className="h-4 w-4 text-[var(--accent-gold)]" />
              <span>{siteConfig.phoneDisplay}</span>
            </a>
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 transition hover:text-[var(--accent-gold)]"
            >
              <InstagramIcon className="h-4 w-4 text-[var(--accent-gold)]" />
              <span>{siteConfig.instagramHandle}</span>
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-[var(--border-subtle)] px-4 pt-6 text-xs text-[var(--text-secondary)] sm:flex-row sm:px-6">
        <p>
          © <CurrentYear /> {siteConfig.brandName}. Tous droits réservés.
        </p>
        <p>Coiffure à domicile — {siteConfig.areaLabel}</p>
      </div>
    </footer>
  );
}