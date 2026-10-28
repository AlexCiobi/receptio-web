/**
 * Photos and loops generated with Higgsfield (Nano Banana Pro stills, Kling
 * 4.0 image-to-video, 28 Oct). Every still was converted to AVIF and WebP at
 * two widths; every loop starts and ends on its still, which is its poster.
 */

export type Still = {
  /** Base name in /assets/higgsfield, without width or extension. */
  name: string;
  widths: [number, number];
  /** Intrinsic ratio, for the layout box before the image loads. */
  width: number;
  height: number;
  alt: string;
};

export type Loop = Still & { video: string };

const BASE = "/assets/higgsfield";

export const srcFor = (name: string, width: number, ext: "avif" | "webp") => `${BASE}/${name}-${width}.${ext}`;
export const videoFor = (name: string, ext: "mp4" | "webm") => `${BASE}/${name}.${ext}`;

export const MEDIA = {
  hero: {
    name: "hero",
    video: "hero",
    widths: [1280, 2560],
    width: 2560,
    height: 1429,
    alt: "Recepția unei clinici dentare noaptea, după închidere: pe birou, un telefon primește un apel",
  },
  clinica: {
    name: "clinica",
    video: "clinica",
    widths: [800, 1400],
    width: 1400,
    height: 939,
    alt: "Recepționera unei clinici dentare vorbește zâmbind cu o pacientă la recepție",
  },
  salon: {
    name: "salon",
    video: "salon",
    widths: [800, 1400],
    width: 1400,
    height: 939,
    alt: "Salon mic văzut seara prin vitrină: o coafeză usucă părul unei cliente în fața unei oglinzi rotunde",
  },
  serviceAuto: {
    name: "service-auto",
    video: "service-auto",
    widths: [800, 1400],
    width: 1400,
    height: 939,
    alt: "Mecanic cu o tabletă în mână lângă o mașină ridicată pe elevator, într-un service auto",
  },
  restaurant: {
    name: "restaurant",
    video: "restaurant",
    widths: [800, 1400],
    width: 1400,
    height: 939,
    alt: "Ospătăriță care duce două farfurii cu mâncare tradițională printre mesele pline ale unui restaurant",
  },
  apelPierdut: {
    name: "apel-pierdut",
    widths: [1200, 2400],
    width: 2400,
    height: 1018,
    alt: "Telefon care sună pe tejgheaua unei clinici, în timp ce recepționera ajută un pacient să completeze un formular",
  },
  apelNoaptea: {
    name: "apel-noaptea",
    widths: [700, 1200],
    width: 1200,
    height: 1607,
    alt: "Telefon care primește un apel noaptea, pe biroul de la recepția unei clinici goale",
  },
  final: {
    name: "final",
    video: "final",
    widths: [1280, 1920],
    width: 1920,
    height: 1072,
    alt: "Patroana unui salon se uită liniștită la telefon după închidere, seara",
  },
  // His own AI images for the four smaller module cards (28 Oct).
  modulWhatsapp: {
    name: "modul-whatsapp",
    widths: [480, 800],
    width: 800,
    height: 450,
    alt: "Mâini care țin un telefon cu o conversație de WhatsApp deschisă",
  },
  modulChat: {
    name: "modul-chat",
    widths: [480, 800],
    width: 800,
    height: 500,
    alt: "Fereastră de chat deschisă peste pagina unui magazin online",
  },
  modulReview: {
    name: "modul-review",
    widths: [480, 800],
    width: 800,
    height: 533,
    alt: "Telefon cu formularul de recenzie Google și cinci stele",
  },
  modulEmail: {
    name: "modul-email",
    widths: [480, 800],
    width: 800,
    height: 456,
    alt: "Mâini pe tastatura unui laptop din care pleacă emailuri",
  },
} satisfies Record<string, Still | Loop>;
