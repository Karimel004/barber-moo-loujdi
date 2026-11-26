"use client";

import * as React from "react";
import { ArrowUp } from "lucide-react";

export function ScrollToTopButton() {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 300);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={handleScrollTop}
      aria-label="Remonter en haut de la page"
      className="fixed right-5 bottom-24 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--accent-gold)] bg-[var(--bg-surface)] text-[var(--accent-gold)] shadow-lg transition hover:bg-[var(--accent-gold)] hover:text-[#0A0A0A] md:bottom-6"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}