"use client";

import { MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/lib/config";

export function MobileContactBar() {
  return (
    <div
      role="region"
      aria-label="Actions rapides de contact"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border-subtle)] bg-[var(--bg-page)]/95 p-2.5 backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={siteConfig.phoneHref}
          className="flex items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-gold)]"
        >
          <Phone className="h-4 w-4 text-[var(--accent-gold)]" />
          <span>Appeler</span>
        </a>

        <a
          href={siteConfig.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-xl bg-[var(--accent-gold)] px-3 py-2.5 text-sm font-semibold text-[#0A0A0A] transition hover:opacity-90"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}