import type { Metadata } from "next";
import { Check, MapPin, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { SERVICES, PRICING_NOTE, type ServiceItem } from "@/data/tarifs";

export const metadata: Metadata = {
  title: "Tarifs",
  description: `Grille tarifaire ${siteConfig.brandName} à domicile en ${siteConfig.areaLabel} : coupe 30 €, coupe + barbe 35 €, barbe 10 €, coupe enfant 25 €, couleurs 60 €. Déplacement inclus.`,
};

function buildBookingWhatsappUrl(service: ServiceItem): string {
  const message = `Bonjour ${siteConfig.brandName}, je souhaite réserver la prestation "${service.name}" (${service.price} € · ${service.duration}) à domicile en ${siteConfig.areaLabel}. Ville / code postal : `;
  const separator = siteConfig.whatsappUrl.includes("?") ? "&" : "?";
  return `${siteConfig.whatsappUrl}${separator}text=${encodeURIComponent(message)}`;
}

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 sm:py-16">
      <section className="max-w-2xl space-y-3">
        <p className="text-xs font-semibold tracking-wider text-[var(--accent-gold)] uppercase">
          Grille tarifaire transparente
        </p>
        <h1 className="font-serif text-3xl font-bold text-[var(--text-primary)] sm:text-5xl">
          Tarifs des prestations
        </h1>
        <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          {PRICING_NOTE}
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service) => {
          const bookingUrl = buildBookingWhatsappUrl(service);

          return (
            <article
              key={service.id}
              className={`flex flex-col justify-between rounded-2xl border p-6 transition ${
                service.featured
                  ? "border-[var(--accent-gold)]/60 bg-[var(--bg-surface)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface)]"
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    {service.featured && (
                      <span className="mb-1.5 inline-block rounded-full bg-[var(--accent-gold)]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-gold)]">
                        Populaire
                      </span>
                    )}
                    <h2 className="font-serif text-2xl font-bold text-[var(--text-primary)]">
                      {service.name}
                    </h2>
                  </div>
                  <span className="font-serif text-3xl font-bold text-[var(--accent-gold)]">
                    {service.price} €
                  </span>
                </div>

                <p className="text-xs font-medium text-[var(--text-secondary)]">
                  Durée indicative : {service.duration}
                </p>

                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {service.description}
                </p>

                <div className="flex items-center gap-2 text-xs text-[var(--text-primary)]">
                  <Check className="h-4 w-4 shrink-0 text-[var(--accent-gold)]" />
                  <span>Déplacement à domicile inclus</span>
                </div>
              </div>

              <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
                <a
                  href={bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent-gold)] px-4 py-2.5 text-sm font-semibold text-[#0A0A0A] transition hover:opacity-90"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Réserver ({service.price} €)</span>
                </a>
              </div>
            </article>
          );
        })}
      </section>

      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
        <div className="flex items-start gap-3">
          <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-gold)]" />
          <div className="space-y-1">
            <h2 className="font-serif text-lg font-bold text-[var(--text-primary)]">
              Zone couverte sans frais supplémentaires
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Paris (75), Seine-et-Marne (77), Yvelines (78), Essonne (91), Hauts-de-Seine (92), Seine-Saint-Denis (93), Val-de-Marne (94) et Val-d&apos;Oise (95).
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}