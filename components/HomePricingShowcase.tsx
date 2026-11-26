"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { SERVICES, PRICING_NOTE } from "@/data/tarifs";

export function HomePricingShowcase() {
  const [selectedId, setSelectedId] = React.useState<string>(
    SERVICES[0]?.id ?? "coupe"
  );

  const activeService =
    SERVICES.find((service) => service.id === selectedId) ?? SERVICES[0];

  const baseWhatsappUrl = siteConfig.whatsappUrl.split("?")[0];
  const dynamicWhatsappUrl = `${baseWhatsappUrl}?text=${encodeURIComponent(
    `Bonjour Barber Moo Loujdi, je souhaiterais réserver la prestation "${activeService.name}" (${activeService.price} €) à domicile.`
  )}`;

  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <p className="text-xs font-semibold tracking-wider text-[var(--accent-gold)] uppercase">
            Prestations &amp; tarifs dynamiques
          </p>
          <h2 className="font-serif text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
            Choisissez votre prestation
          </h2>
        </div>

        <Link
          href="/tarifs"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-gold)] hover:underline"
        >
          <span>Voir la grille complète</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Sélecteur dynamique des prestations */}
      <div
        role="tablist"
        aria-label="Sélectionner une prestation"
        className="mt-6 flex flex-wrap gap-2.5"
      >
        {SERVICES.map((service) => {
          const isSelected = service.id === activeService.id;
          return (
            <button
              key={service.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(service.id)}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                isSelected
                  ? "border-[var(--accent-gold)] bg-[var(--accent-gold)] text-[#0A0A0A]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)]"
              }`}
            >
              {service.name} · {service.price} €
            </button>
          );
        })}
      </div>

      {/* Carte dynamique de la prestation sélectionnée */}
      <div className="mt-6 rounded-2xl border border-[var(--accent-gold)]/50 bg-[var(--bg-surface)] p-6 sm:p-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="space-y-3 lg:col-span-8">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h3 className="font-serif text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                {activeService.name}
              </h3>
              <span className="font-serif text-3xl font-bold text-[var(--accent-gold)]">
                {activeService.price} €
              </span>
            </div>

            <p className="text-xs font-medium text-[var(--text-secondary)] sm:text-sm">
              Durée estimée : {activeService.duration}
            </p>

            <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {activeService.description}
            </p>

            <div className="flex items-center gap-2 pt-1 text-xs font-medium text-[var(--text-primary)]">
              <Check className="h-4 w-4 shrink-0 text-[var(--accent-gold)]" />
              <span>Déplacement à domicile inclus en Île-de-France</span>
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-5 lg:col-span-4">
            <p className="text-xs font-semibold tracking-wider text-[var(--accent-gold)] uppercase">
              Réservation directe
            </p>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              Le message WhatsApp sera pré-rempli avec la prestation{" "}
              <strong className="text-[var(--text-primary)]">
                {activeService.name} ({activeService.price} €)
              </strong>
              .
            </p>
            <a
              href={dynamicWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent-gold)] px-4 py-3 text-sm font-semibold text-[#0A0A0A] transition hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Réserver ({activeService.price} €)</span>
            </a>
          </div>
        </div>
      </div>

      <p className="mt-4 text-xs text-[var(--text-secondary)]">{PRICING_NOTE}</p>
    </section>
  );
}