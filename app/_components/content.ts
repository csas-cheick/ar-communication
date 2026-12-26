import type { StaticImageData } from "next/image";
import agadezMosquee from "@/public/photos/agadez-mosquee.jpg";
import agadezRuelle from "@/public/photos/agadez-ruelle.jpg";
import agadezVille from "@/public/photos/agadez-vieille-ville.jpg";
import air from "@/public/photos/air-montagnes-bleues.jpg";
import boubon from "@/public/photos/boubon-poterie.jpg";
import diffa from "@/public/photos/diffa-marche.jpg";
import fleuve from "@/public/photos/fleuve-niger.jpg";
import gerewol from "@/public/photos/gerewol.jpg";
import griots from "@/public/photos/griots-zinder.jpg";
import zinder from "@/public/photos/zinder-vieille-ville.jpg";

export type Photo = {
  id: string;
  image: StaticImageData;
  title: string;
  place: string;
  alt: string;
  author: string;
  license: string;
  licenseUrl: string;
  source: string;
};

const cc = (path: string) => `https://creativecommons.org/licenses/${path}`;
const commons = (file: string) =>
  `https://commons.wikimedia.org/wiki/File:${file}`;

export const photos = {
  agadezMosquee: {
    id: "agadez-mosquee",
    image: agadezMosquee,
    title: "La Grande Mosquée",
    place: "Agadez",
    alt: "Le minaret de terre de la Grande Mosquée d’Agadez dépasse d’un long mur ocre, sous un ciel bleu profond",
    author: "Aminucrus",
    license: "CC BY-SA 4.0",
    licenseUrl: cc("by-sa/4.0"),
    source: commons("Grand_Mosque_Agadez.jpg"),
  },
  agadezRuelle: {
    id: "agadez-ruelle",
    image: agadezRuelle,
    title: "Au pied du minaret",
    place: "Agadez",
    alt: "Un homme en turban blanc marche dans une ruelle de terre, face au minaret d’Agadez",
    author: "USAFRICOM",
    license: "CC BY 2.0",
    licenseUrl: cc("by/2.0"),
    source: commons(
      "Visiting_and_Learning_from_Africa%E2%80%99s_Expeditionary_Air_Bases.jpg",
    ),
  },
  agadezVille: {
    id: "agadez-ville",
    image: agadezVille,
    title: "La vieille ville vue des toits",
    place: "Agadez",
    alt: "Les maisons de terre de la vieille ville d’Agadez et son minaret, vus depuis une terrasse",
    author: "Vincent van Zeijst",
    license: "CC BY-SA 4.0",
    licenseUrl: cc("by-sa/4.0"),
    source: commons("Niger,_Agadez_(28),_grand_mosque,_old_city.jpg"),
  },
  air: {
    id: "air",
    image: air,
    title: "Les Montagnes Bleues",
    place: "Massif de l’Aïr",
    alt: "Des rochers de marbre bleu émergent du sable orange dans le massif de l’Aïr",
    author: "Jacques Taberlet",
    license: "CC BY 3.0",
    licenseUrl: cc("by/3.0"),
    source: commons("Montagnes_Bleus1.jpg"),
  },
  boubon: {
    id: "boubon",
    image: boubon,
    title: "Le marché aux poteries",
    place: "Boubon",
    alt: "Des dizaines de poteries rouges et blanches posées au sol sur le marché de Boubon",
    author: "Vincent van Zeijst",
    license: "CC BY-SA 4.0",
    licenseUrl: cc("by-sa/4.0"),
    source: commons("Niger,_Boubon_(1),_pottery_market.jpg"),
  },
  diffa: {
    id: "diffa",
    image: diffa,
    title: "L’entrée du marché central",
    place: "Diffa",
    alt: "Des motos garées devant la grande porte orange du marché central de Diffa",
    author: "Mab.black",
    license: "CC BY-SA 3.0",
    licenseUrl: cc("by-sa/3.0"),
    source: commons("Diffa_1.JPG"),
  },
  fleuve: {
    id: "fleuve",
    image: fleuve,
    title: "Pirogue sur le fleuve",
    place: "Fleuve Niger, 1997",
    alt: "Une pirogue glisse au loin sur le fleuve Niger, entre deux rives vertes",
    author: "Dan Lundberg",
    license: "CC BY-SA 2.0",
    licenseUrl: cc("by-sa/2.0"),
    source: commons("1997_270A-24_Niger_River.jpg"),
  },
  gerewol: {
    id: "gerewol",
    image: gerewol,
    title: "Danseurs wodaabe au Gerewol",
    place: "Niger, 1997",
    alt: "Quatre danseurs wodaabe, visages peints et coiffes à plumes, pendant la fête du Gerewol",
    author: "Dan Lundberg",
    license: "CC BY-SA 2.0",
    licenseUrl: cc("by-sa/2.0"),
    source: commons("1997_274-29_Gerewol.jpg"),
  },
  griots: {
    id: "griots",
    image: griots,
    title: "Les joueurs de ganga",
    place: "Zinder",
    alt: "Des joueurs de tambour en tenue rouge et blanche, coiffés de plumes, à Zinder",
    author: "Mab.black",
    license: "CC BY-SA 4.0",
    licenseUrl: cc("by-sa/4.0"),
    source: commons("Griots.jpg"),
  },
  zinder: {
    id: "zinder",
    image: zinder,
    title: "Une façade de la vieille ville",
    place: "Zinder",
    alt: "Une maison de terre aux murs ornés de motifs en relief, dans la vieille ville de Zinder",
    author: "Roland",
    license: "CC BY-SA 2.0",
    licenseUrl: cc("by-sa/2.0"),
    source: commons("Old_town_of_Zinder.jpg"),
  },
} satisfies Record<string, Photo>;

export const gallery: Photo[] = [
  photos.agadezRuelle,
  photos.air,
  photos.boubon,
  photos.gerewol,
  photos.fleuve,
  photos.zinder,
];

export const navigation = [
  { label: "En direct", href: "#direct" },
  { label: "Photos", href: "#photos" },
  { label: "Articles", href: "#articles" },
  { label: "Actualités", href: "#actualites" },
  { label: "À propos", href: "#a-propos" },
  { label: "Contact", href: "#contact" },
];

export const phone = { label: "+227 92 42 72 19", href: "tel:+22792427219" };

export const whatsapp = (message?: string) =>
  `https://wa.me/22792427219${message ? `?text=${encodeURIComponent(message)}` : ""}`;

/* Quand un article est publié, renseigner `href` : le lien de lecture
   remplace alors la mention « En préparation ». */
export type Article = {
  topic: string;
  title: string;
  description: string;
  photo: Photo;
  href?: string;
};

export const articles: Article[] = [
  {
    topic: "Patrimoine",
    title: "Agadez, la cité de terre qui traverse les siècles",
    description:
      "Minarets sculptés, ruelles anciennes et gestes d’artisans : une plongée au cœur d’un patrimoine vivant.",
    photo: photos.agadezVille,
  },
  {
    topic: "Culture",
    title: "La tradition orale, une mémoire qui se partage",
    description:
      "Contes, chants et récits transmis de génération en génération.",
    photo: photos.griots,
  },
  {
    topic: "Société",
    title: "Ces initiatives locales qui font grandir les idées",
    description:
      "Des femmes et des hommes font vivre des projets utiles, créatifs et solidaires.",
    photo: photos.diffa,
  },
];

export const news = [
  {
    topic: "Culture",
    title: "Les rendez-vous culturels qui font vibrer les villes du Niger",
    description:
      "Musique, rencontres et expressions artistiques : les initiatives à suivre près de chez vous.",
  },
  {
    topic: "Vie locale",
    title: "Initiatives citoyennes : des idées qui prennent racine",
    description:
      "Associations, collectifs et porteurs de projets au service de leur communauté.",
  },
  {
    topic: "Région",
    title: "Le Niger dans une région en mouvement",
    description:
      "Un éclairage accessible pour comprendre les liens, les échanges et les enjeux de notre région.",
  },
];
