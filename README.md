# Barber Moo Loujdi — Coiffeur à domicile en Île-de-France

> **« Chez vous, le style vient à vous »**  
> Site vitrine moderne et responsive pour **Barber Moo Loujdi**, coiffeur et barbier à domicile pour artistes, rappeurs marocains et particuliers partout en Île-de-France (75, 77, 78, 91, 92, 93, 94, 95).

🔗 **Site en ligne :** [https://barber-moo-loujdi.vercel.app](https://barber-moo-loujdi.vercel.app)  
📸 **Instagram :** [@barber_mo.93](https://www.instagram.com/barber_mo.93)

---

## Aperçu des fonctionnalités

- **Direction artistique « Noir, or & blanc cassé »** avec bascule fluide entre mode sombre (par défaut) et mode clair via `next-themes`.
- **Sélecteur dynamique des tarifs sur l'accueil (`HomePricingShowcase`)** : prévisualisation interactive des prestations, durées estimées et génération instantanée d'un lien WhatsApp pré-rempli.
- **Grille tarifaire complète (`/tarifs`)** avec réservation directe par prestation sur WhatsApp (coupe, coupe + barbe, barbe, coupe enfant, couleurs) et déplacement inclus en Île-de-France.
- **Galerie de réalisations (`/galerie`)**, présentation du parcours (`/a-propos`), contact & disponibilités (`/contact`) et mentions légales (`/mentions-legales`).
- **Navigation fluide & UX mobile** : transitions animées entre pages (`app/template.tsx`), bouton de remontée fluide en haut de page (`ScrollToTopButton`) et barre d'action rapide mobile (`MobileContactBar`).
- **Partage social optimisé (Open Graph / Twitter Card)** avec aperçu personnalisé pour WhatsApp et les réseaux sociaux.

---

## Stack technique

- **Framework :** [Next.js](https://nextjs.org/) (App Router)
- **Langage :** [TypeScript](https://www.typescriptlang.org/)
- **Styles :** [Tailwind CSS](https://tailwindcss.com/)
- **Thème Dark / Light :** [next-themes](https://github.com/pacocoursey/next-themes)
- **Icônes :** [Lucide React](https://lucide.dev/)
- **Typographies :** `Playfair Display` & `Plus Jakarta Sans` (`next/font/google`)
- **Hébergement :** [Vercel](https://vercel.com/)

---

## Architecture du projet

```text
├── app/
│   ├── a-propos/          # Page présentation & parcours
│   ├── contact/           # Page contact, horaires & zone d'intervention
│   ├── galerie/           # Galerie des coupes & styles
│   ├── mentions-legales/  # Informations légales
│   ├── tarifs/            # Grille tarifaire & réservation WhatsApp par coupe
│   ├── globals.css        # Variables de thème, styles globaux & animations
│   ├── layout.tsx         # Layout global, SEO & métadonnées Open Graph
│   ├── page.tsx           # Page d'accueil
│   └── template.tsx       # Transitions fluides entre les routes
├── components/
│   ├── Footer.tsx               # Pied de page
│   ├── HomePricingShowcase.tsx  # Sélecteur interactif de prestations sur l'accueil
│   ├── MobileContactBar.tsx     # Barre d'appel / WhatsApp fixe sur mobile
│   ├── Navbar.tsx               # Navigation responsive + logo
│   ├── ScrollToTopButton.tsx    # Bouton de remontée fluide en haut de page
│   ├── ThemeProvider.tsx        # Gestionnaire de thème Dark/Light
│   └── ThemeSwitch.tsx          # Bouton de bascule de thème
├── data/
│   ├── galerie.ts         # Données des réalisations
│   ├── infos.ts           # Textes de présentation, avis clients & infos pratiques
│   └── tarifs.ts          # Liste des prestations, prix et durées
├── lib/
│   └── config.ts          # Configuration centrale (marque, WhatsApp, réseaux, départements)
└── public/
    └── images/            # Logo officiel & aperçu Open Graph
