export interface ServiceItem {
  id: string;
  name: string;
  price: number;
  duration: string;
  description: string;
  featured?: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "coupe",
    name: "Coupe",
    price: 30,
    duration: "30–40 min",
    description:
      "Dégradé propre, contours nets et coiffage soigné réalisés directement à votre domicile.",
    featured: true,
  },
  {
    id: "coupe-barbe",
    name: "Coupe + Barbe",
    price: 35,
    duration: "45–50 min",
    description:
      "Prestation complète : coupe sur-mesure, taille et tracé précis de la barbe avec finitions.",
    featured: true,
  },
  {
    id: "barbe",
    name: "Barbe",
    price: 10,
    duration: "15–20 min",
    description:
      "Taille, structuration des contours et soin de la barbe pour une allure nette au quotidien.",
  },
  {
    id: "coupe-enfant",
    name: "Coupe enfant",
    price: 25,
    duration: "25–30 min",
    description:
      "Coupe adaptée et patiente à la maison, sans attente ni déplacement en salon.",
  },
  {
    id: "couleurs",
    name: "Couleurs",
    price: 60,
    duration: "60+ min",
    description:
      "Coloration ou nuance soignée selon le style souhaité, avec un rendu précis et maîtrisé.",
    featured: true,
  },
];

export const PRICING_NOTE =
  "Déplacement inclus · Tarifs identiques partout en Île-de-France (75, 77, 78, 91, 92, 93, 94, 95).";