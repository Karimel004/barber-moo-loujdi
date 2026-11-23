export interface ReviewItem {
  id: string;
  author: string;
  context: string;
  comment: string;
  rating: number;
}

export const PRESENTATION_COPY = {
  headline: "Chez vous, le style vient à vous.",
  paragraphs: [
    "Coiffeur d'artistes et de rappeurs marocains, Barber Moo Loujdi met son savoir-faire et son exigence de précision au service de votre style, directement à votre domicile.",
    "Habitué aux exigences de l'image, des clips et de la scène, il transpose l'expérience d'un barbershop privé dans votre salon : dégradés millimétrés, taille de barbe structurée, coupes enfants ou colorations, le tout réalisé avec du matériel professionnel et le même souci du détail qu'en coulisses.",
    "Une prestation VIP, simple et transparente : déplacement inclus et tarifs uniques partout en Île-de-France (75, 77, 78, 91, 92, 93, 94, 95).",
  ],
};

export const AVAILABILITY_HOURS = [
  { day: "Lundi – Vendredi", hours: "09h00 – 21h00 (sur rendez-vous)" },
  { day: "Samedi – Dimanche", hours: "09h00 – 21h00 (sur rendez-vous)" },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: "rev-1",
    author: "Yassine M.",
    context: "Paris (75) · Coupe + Barbe",
    comment:
      "Ponctuel, super propre et dégradé carré à la maison. Plus besoin de perdre du temps dans les transports.",
    rating: 5,
  },
  {
    id: "rev-2",
    author: "Mehdi B.",
    context: "Seine-Saint-Denis (93) · Coupe",
    comment:
      "On sent direct l'expérience avec les artistes : finitions irréprochables et matériel nickel.",
    rating: 5,
  },
  {
    id: "rev-3",
    author: "Tariq K.",
    context: "Hauts-de-Seine (92) · Coupe enfant",
    comment:
      "Très patient et professionnel à domicile, tarif clair et déplacement compris.",
    rating: 5,
  },
];

export const LEGAL_INFO = {
  activity: "Coiffure à domicile (prestations indépendantes en Île-de-France)",
  manager: "À compléter avec l'identité / raison sociale du coiffeur",
  siret: "À compléter (numéro SIRET)",
  hosting: "Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis",
};