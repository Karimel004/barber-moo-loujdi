import type { Metadata } from "next";
import Link from "next/link";
import { Award, Home, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { PRESENTATION_COPY } from "@/data/infos";

export const metadata: Metadata = {
  title: "À propos",
  description: `Découvrez le parcours et l'univers de ${siteConfig.brandName}, ${siteConfig.roleBadge.toLowerCase()}, à domicile en ${siteConfig.areaLabel}.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 py-12 sm:px-6 sm:py-16">
      {/* En-tête */}
      <section className="max-w-3xl space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-gold)]/40 bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--accent-gold)]">
          <Sparkles className="h-3.5 w-3.5" />
          <span>{siteConfig.roleBadge}</span>
        </div>

        <h1 className="font-serif text-3xl font-bold text-[var(--text-primary)] sm:text-5xl">
          {PRESENTATION_COPY.headline}
        </h1>

        <div className="space-y-4 pt-2 text-base leading-relaxed text-[var(--text-secondary)]">
          {PRESENTATION_COPY.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </section>

      {/* Piliers */}
      <section className="grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
          <Award className="h-6 w-6 text-[var(--accent-gold)]" />
          <h2 className="mt-4 font-serif text-lg font-bold text-[var(--text-primary)]">
            Univers artistes &amp; scène
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            Une habitude des standards élevés, de la précision du geste et de la tenue de l&apos;image au quotidien.
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
          <Home className="h-6 w-6 text-[var(--accent-gold)]" />
          <h2 className="mt-4 font-serif text-lg font-bold text-[var(--text-primary)]">
            Confort à domicile
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            Intervention dans toute l&apos;Île-de-France ({siteConfig.departments.join(", ")}) avec déplacement inclus dans le tarif.
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
          <ShieldCheck className="h-6 w-6 text-[var(--accent-gold)]" />
          <h2 className="mt-4 font-serif text-lg font-bold text-[var(--text-primary)]">
            Rigueur &amp; finitions
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            Outils entretenus, hygiène soignée et écoute attentive pour chaque coupe, barbe ou coloration.
          </p>
        </div>
      </section>

      {/* Emplacements photos (coiffeur en action & artistes) */}
      <section className="space-y-6">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold tracking-wider text-[var(--accent-gold)] uppercase">
            En coulisses &amp; à domicile
          </p>
          <h2 className="font-serif text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
            Le coiffeur en action
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Emplacements réservés pour vos photos en intervention et moments partagés avec les artistes.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex aspect-[4/3] flex-col justify-end rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
            <span className="text-xs font-semibold text-[var(--accent-gold)] uppercase">
              Photo action #1
            </span>
            <p className="mt-1 font-serif text-base font-semibold text-[var(--text-primary)]">
              Préparation &amp; précision à domicile
            </p>
          </div>

          <div className="flex aspect-[4/3] flex-col justify-end rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
            <span className="text-xs font-semibold text-[var(--accent-gold)] uppercase">
              Photo artistes #2
            </span>
            <p className="mt-1 font-serif text-base font-semibold text-[var(--text-primary)]">
              Collaborations artistes &amp; rappeurs marocains
            </p>
          </div>

          <div className="flex aspect-[4/3] flex-col justify-end rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:col-span-2 lg:col-span-1">
            <span className="text-xs font-semibold text-[var(--accent-gold)] uppercase">
              Photo matériel #3
            </span>
            <p className="mt-1 font-serif text-base font-semibold text-[var(--text-primary)]">
              Matériel professionnel &amp; finitions
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:flex-row sm:items-center sm:p-8">
        <div>
          <h2 className="font-serif text-xl font-bold text-[var(--text-primary)]">
            Envie de réserver un créneau ?
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Consultez la grille tarifaire ou écrivez directement sur WhatsApp.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/tarifs"
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-gold)]"
          >
            Voir les tarifs
          </Link>
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-gold)] px-4 py-2.5 text-sm font-semibold text-[#0A0A0A] transition hover:opacity-90"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>
        </div>
      </section>
    </div>
  );
}