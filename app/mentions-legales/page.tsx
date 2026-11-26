import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";
import { LEGAL_INFO } from "@/data/infos";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: `Mentions légales et informations relatives au site de ${siteConfig.brandName}.`,
};

export default function LegalPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-10 px-4 py-12 sm:px-6 sm:py-16">
      <section className="space-y-2">
        <p className="text-xs font-semibold tracking-wider text-[var(--accent-gold)] uppercase">
          Informations légales
        </p>
        <h1 className="font-serif text-3xl font-bold text-[var(--text-primary)] sm:text-5xl">
          Mentions légales &amp; confidentialité
        </h1>
      </section>

      <section className="space-y-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
        <div className="space-y-2">
          <h2 className="font-serif text-xl font-bold text-[var(--text-primary)]">
            1. Édition du site
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            Le présent site vitrine est édité pour <strong className="text-[var(--text-primary)]">{siteConfig.brandName}</strong> — {LEGAL_INFO.activity}.
          </p>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            Responsable / exploitant : {LEGAL_INFO.manager}
          </p>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            Identifiant professionnel : {LEGAL_INFO.siret}
          </p>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            Contact : {siteConfig.phoneDisplay} · {siteConfig.instagramHandle}
          </p>
        </div>

        <div className="space-y-2 border-t border-[var(--border-subtle)] pt-6">
          <h2 className="font-serif text-xl font-bold text-[var(--text-primary)]">
            2. Hébergement
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            Le site est hébergé par : {LEGAL_INFO.hosting}.
          </p>
        </div>

        <div className="space-y-2 border-t border-[var(--border-subtle)] pt-6">
          <h2 className="font-serif text-xl font-bold text-[var(--text-primary)]">
            3. Données personnelles &amp; prise de contact
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            Ce site vitrine ne dispose pas de formulaire enregistrant vos données dans une base de données. Lorsque vous cliquez sur un lien de réservation WhatsApp, d&apos;appel téléphonique ou Instagram, l&apos;échange s&apos;effectue directement via la plateforme choisie uniquement pour organiser et suivre votre rendez-vous à domicile en {siteConfig.areaLabel}.
          </p>
        </div>

        <div className="space-y-2 border-t border-[var(--border-subtle)] pt-6">
          <h2 className="font-serif text-xl font-bold text-[var(--text-primary)]">
            4. Propriété intellectuelle
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            L&apos;ensemble des contenus présents sur ce site (textes, identité visuelle, mise en page et photographies de prestations ou d&apos;artistes) appartient à {siteConfig.brandName} ou à ses partenaires respectifs. Toute reproduction non autorisée est interdite.
          </p>
        </div>
      </section>
    </div>
  );
}