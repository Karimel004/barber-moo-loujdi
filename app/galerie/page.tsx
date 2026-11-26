"use client";

import * as React from "react";
import { MessageCircle, Sparkles } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { GALLERY_ITEMS, type GalleryCategory } from "@/data/galerie";

const CATEGORIES: GalleryCategory[] = [
  "Toutes",
  "Coupes",
  "Barbe",
  "Couleurs",
  "Artistes",
];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] =
    React.useState<GalleryCategory>("Toutes");
  const [failedImages, setFailedImages] = React.useState<Record<string, boolean>>(
    {}
  );

  const filteredItems =
    selectedCategory === "Toutes"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 sm:py-16">
      <section className="max-w-2xl space-y-3">
        <p className="text-xs font-semibold tracking-wider text-[var(--accent-gold)] uppercase">
          Portfolio visuel
        </p>
        <h1 className="font-serif text-3xl font-bold text-[var(--text-primary)] sm:text-5xl">
          Galerie coupes &amp; artistes
        </h1>
        <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          Dégradés, barbes, couleurs et sessions réalisées à domicile ainsi qu&apos;avec des artistes et rappeurs marocains.
        </p>
      </section>

      {/* Filtres */}
      <section aria-label="Filtres de la galerie" className="flex flex-wrap gap-2.5">
        {CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                isActive
                  ? "border-[var(--accent-gold)] bg-[var(--accent-gold)] text-[#0A0A0A]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </section>

      {/* Grille des photos */}
      <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item) => {
          const showFallback = Boolean(failedImages[item.id]);

          return (
            <article
              key={item.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--bg-page)]">
                {!showFallback ? (
                  <img
                    src={item.imageSrc}
                    alt={item.alt}
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                    }
                    className="h-full w-full object-cover transition duration-300 hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between bg-gradient-to-b from-[var(--bg-surface)] to-[#0A0A0A] p-5">
                    <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[var(--accent-gold)]/40 bg-[var(--bg-page)]/80 px-2.5 py-1 text-[11px] font-medium text-[var(--accent-gold)]">
                      <Sparkles className="h-3 w-3" />
                      {item.category}
                    </span>
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-[var(--accent-gold)]">
                        Photo à déposer : {item.imageSrc}
                      </p>
                      <p className="text-xs text-[var(--text-secondary)]">
                        {item.alt}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div className="space-y-1">
                  <span className="text-[11px] font-semibold tracking-wider text-[var(--accent-gold)] uppercase">
                    {item.category}
                  </span>
                  <h2 className="font-serif text-lg font-bold text-[var(--text-primary)]">
                    {item.title}
                  </h2>
                  {item.caption && (
                    <p className="text-xs text-[var(--text-secondary)]">
                      {item.caption}
                    </p>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Bloc Réservation */}
      <section className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:flex-row sm:items-center sm:p-8">
        <div>
          <h2 className="font-serif text-xl font-bold text-[var(--text-primary)]">
            Un style vous inspire ?
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Envoyez une photo de référence directement sur WhatsApp pour caler votre rendez-vous à domicile.
          </p>
        </div>
        <a
          href={siteConfig.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-gold)] px-5 py-3 text-sm font-semibold text-[#0A0A0A] transition hover:opacity-90"
        >
          <MessageCircle className="h-4 w-4" />
          <span>Réserver sur WhatsApp</span>
        </a>
      </section>
    </div>
  );
}