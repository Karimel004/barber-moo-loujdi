export type GalleryCategory = "Toutes" | "Coupes" | "Barbe" | "Couleurs" | "Artistes";

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "Toutes">;
  imageSrc: string;
  alt: string;
  caption?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Dégradé à blanc & contours nets",
    category: "Coupes",
    imageSrc: "/images/galerie/coupe-1.jpg",
    alt: "Dégradé à blanc et contours nets réalisés à domicile par Barber Moo Loujdi",
  },
  {
    id: "gal-2",
    title: "Coupe + tracé barbe précis",
    category: "Barbe",
    imageSrc: "/images/galerie/barbe-1.jpg",
    alt: "Taille et tracé de barbe précis avec finitions soignées",
  },
  {
    id: "gal-3",
    title: "Coloration & style moderne",
    category: "Couleurs",
    imageSrc: "/images/galerie/couleur-1.jpg",
    alt: "Prestation couleur réalisée à domicile en Île-de-France",
  },
  {
    id: "gal-4",
    title: "Session artiste / studio & scène",
    category: "Artistes",
    imageSrc: "/images/artistes/artiste-1.jpg",
    alt: "Barber Moo Loujdi en prestation avec un artiste",
    caption: "Scène & studio",
  },
];