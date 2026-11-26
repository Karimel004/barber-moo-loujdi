import type { Metadata } from "next";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { AVAILABILITY_HOURS } from "@/data/infos";

export const metadata: Metadata = {
  title: "Contact & Réservation",
  description: `Réservez votre coupe à domicile avec ${siteConfig.brandName} via WhatsApp ou téléphone en ${siteConfig.areaLabel} (${siteConfig.departments.join(", ")}).`,
};

const DEPARTMENTS_LIST = [
  "75 — Paris",
  "77 — Seine-et-Marne",
  "78 — Yvelines",
  "91 — Essonne",
  "92 — Hauts-de-Seine",
  "93 — Seine-Saint-Denis",
  "94 — Val-de-Marne",
  "95 — Val-d'Oise",
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 sm:py-16">
      <section className="max-w-2xl space-y-3">
        <p className="text-xs font-semibold tracking-wider text-[var(--accent-gold)] uppercase">
          Réservation à domicile
        </p>
        <h1 className="font-serif text-3xl font-bold text-[var(--text-primary)] sm:text-5xl">
          Contact &amp; disponibilités
        </h1>
        <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          Les rendez-vous se prennent directement par message WhatsApp ou téléphone. Déplacement inclus partout en Île-de-France.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        {/* Réservation WhatsApp & Téléphone */}
        <div className="space-y-5 rounded-2xl border border-[var(--accent-gold)]/50 bg-[var(--bg-surface)] p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-bold text-[var(--text-primary)]">
            Réserver en direct
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            Précisez la prestation souhaitée, votre ville / code postal en Île-de-France ainsi que vos disponibilités.
          </p>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--accent-gold)] px-5 py-3.5 text-sm font-semibold text-[#0A0A0A] transition hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Écrire sur WhatsApp</span>
            </a>

            <a
              href={siteConfig.phoneHref}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-5 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-gold)]"
            >
              <Phone className="h-4 w-4 text-[var(--accent-gold)]" />
              <span>{siteConfig.phoneDisplay}</span>
            </a>
          </div>

          <p className="text-xs text-[var(--text-secondary)]">
            Instagram :{" "}
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--accent-gold)] hover:underline"
            >
              {siteConfig.instagramHandle}
            </a>
          </p>
        </div>

        {/* Horaires indicatifs */}
        <div className="space-y-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <Clock className="h-5 w-5 text-[var(--accent-gold)]" />
            <h2 className="font-serif text-2xl font-bold text-[var(--text-primary)]">
              Créneaux &amp; horaires
            </h2>
          </div>

          <div className="divide-y divide-[var(--border-subtle)]">
            {AVAILABILITY_HOURS.map((slot) => (
              <div
                key={slot.day}
                className="flex flex-col justify-between gap-1 py-3.5 text-sm sm:flex-row sm:items-center"
              >
                <span className="font-medium text-[var(--text-primary)]">
                  {slot.day}
                </span>
                <span className="text-[var(--text-secondary)]">{slot.hours}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Zone géographique */}
      <section className="space-y-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
        <div className="flex items-center gap-2.5">
          <MapPin className="h-5 w-5 text-[var(--accent-gold)]" />
          <h2 className="font-serif text-2xl font-bold text-[var(--text-primary)]">
            Zone d&apos;intervention : {siteConfig.areaLabel}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {DEPARTMENTS_LIST.map((dept) => (
            <div
              key={dept}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-3 text-sm font-medium text-[var(--text-primary)]"
            >
              {dept}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}