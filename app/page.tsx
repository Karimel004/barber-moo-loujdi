import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Sparkles,
  Star,
} from "lucide-react";
import { siteConfig } from "@/lib/config";
import { SERVICES, PRICING_NOTE } from "@/data/tarifs";
import { GALLERY_ITEMS } from "@/data/galerie";
import { PRESENTATION_COPY, REVIEWS } from "@/data/infos";

export default function HomePage() {
  const featuredServices = SERVICES.filter((service) => service.featured);
  const previewGallery = GALLERY_ITEMS.slice(0, 4);

  return (
    <div className="space-y-20 pb-16 sm:space-y-24">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-page)] pt-14 pb-16 sm:pt-20 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[var(--accent-gold)]/15 blur-3xl sm:h-96 sm:w-96"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-gold)]/40 bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--accent-gold)]">
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              <span>{siteConfig.roleBadge}</span>
            </div>

            <h1 className="font-serif text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-6xl">
              {siteConfig.tagline}
            </h1>

            <p className="text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {PRESENTATION_COPY.paragraphs[0]}
            </p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent-gold)] px-6 py-3.5 text-sm font-semibold text-[#0A0A0A] transition hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Réserver sur WhatsApp</span>
              </a>

              <Link
                href="/tarifs"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-gold)]"
              >
                <span>Voir les tarifs</span>
                <ArrowRight className="h-4 w-4 text-[var(--accent-gold)]" />
              </Link>
            </div>

            <p className="flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)] sm:text-sm">
              <MapPin className="h-4 w-4 shrink-0 text-[var(--accent-gold)]" />
              <span>
                Déplacement inclus partout en {siteConfig.areaLabel} (
                {siteConfig.departments.join(" · ")})
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* 2. Identité & Univers Artistes */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-3 lg:items-center">
            <div className="space-y-3 lg:col-span-2">
              <p className="text-xs font-semibold tracking-wider text-[var(--accent-gold)] uppercase">
                Exigence scène &amp; domicile
              </p>
              <h2 className="font-serif text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                Un barbershop privé directement chez vous
              </h2>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {PRESENTATION_COPY.paragraphs[1]}
              </p>
            </div>

            <div className="space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-5">
              <p className="text-xs font-semibold tracking-wider text-[var(--accent-gold)] uppercase">
                Les engagements
              </p>
              <ul className="space-y-2.5 text-sm text-[var(--text-primary)]">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent-gold)]" />
                  <span>Matériel professionnel &amp; hygiène stricte</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent-gold)]" />
                  <span>Déplacement inclus en Île-de-France</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent-gold)]" />
                  <span>Tarifs fixes sans surprise</span>
                </li>
              </ul>
              <div className="pt-2">
                <Link
                  href="/a-propos"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-gold)] hover:underline"
                >
                  <span>Découvrir son parcours</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Aperçu des Prestations Phares */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-wider text-[var(--accent-gold)] uppercase">
              Prestations &amp; tarifs
            </p>
            <h2 className="font-serif text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              Les formules incontournables
            </h2>
          </div>
          <Link
            href="/tarifs"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-gold)] hover:underline"
          >
            <span>Voir toutes les prestations (5)</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {featuredServices.map((service) => (
            <article
              key={service.id}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition hover:border-[var(--accent-gold)]/70"
            >
              <div className="space-y-3">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-xl font-bold text-[var(--text-primary)]">
                    {service.name}
                  </h3>
                  <span className="font-serif text-2xl font-bold text-[var(--accent-gold)]">
                    {service.price} €
                  </span>
                </div>
                <p className="text-xs font-medium text-[var(--text-secondary)]">
                  Durée estimée : {service.duration}
                </p>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-gold)] hover:underline"
                >
                  <span>Réserver cette prestation</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-4 text-xs text-[var(--text-secondary)]">{PRICING_NOTE}</p>
      </section>

      {/* 4. Aperçu Galerie */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-wider text-[var(--accent-gold)] uppercase">
              Réalisations
            </p>
            <h2 className="font-serif text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              Aperçu des coupes &amp; styles
            </h2>
          </div>
          <Link
            href="/galerie"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-gold)] hover:underline"
          >
            <span>Accéder à la galerie complète</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {previewGallery.map((item) => (
            <div
              key={item.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
            >
              <div className="flex aspect-[4/5] w-full flex-col justify-between bg-gradient-to-b from-[var(--bg-surface)] via-[var(--bg-page)] to-[#0A0A0A] p-5">
                <span className="w-fit rounded-full border border-[var(--accent-gold)]/40 bg-[var(--bg-page)]/80 px-2.5 py-1 text-[11px] font-medium text-[var(--accent-gold)]">
                  {item.category}
                </span>
                <div className="space-y-1">
                  <p className="font-serif text-base font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {item.caption ?? "À domicile · Île-de-France"}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Avis Clients & CTA Final */}
      <section className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6">
        <div className="space-y-2">
          <p className="text-xs font-semibold tracking-wider text-[var(--accent-gold)] uppercase">
            Retours clients
          </p>
          <h2 className="font-serif text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
            Ils font confiance à {siteConfig.brandName}
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-[var(--accent-gold)]" aria-label={`${review.rating} étoiles sur 5`}>
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  &laquo; {review.comment} &raquo;
                </p>
              </div>

              <div className="mt-5 border-t border-[var(--border-subtle)] pt-3">
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  {review.author}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">{review.context}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Bannière Contact finale */}
        <div className="rounded-2xl border border-[var(--accent-gold)]/40 bg-[var(--bg-surface)] p-6 text-center sm:p-10">
          <h2 className="font-serif text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
            Prêt pour votre prochaine coupe à domicile ?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Réservation rapide via WhatsApp ou prise de contact directe pour toute l&apos;Île-de-France.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent-gold)] px-6 py-3.5 text-sm font-semibold text-[#0A0A0A] transition hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Réserver sur WhatsApp</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-6 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-gold)]"
            >
              <span>Page contact &amp; disponibilités</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}