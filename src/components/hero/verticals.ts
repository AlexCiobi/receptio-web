import type { Line } from "./screenTexture";

/**
 * Per-vertical hero content.
 *
 * The 3D object and the scroll choreography are identical everywhere; only the
 * words and the conversation on the screen change. That is the product's actual
 * claim made visible: one brain, different knowledge per business.
 */

export type Vertical = {
  eyebrow: string;
  headline: readonly string[];
  business: string;
  lede: string;
  script: Line[];
};

export const VERTICALS = {
  general: {
    eyebrow: "Activ non-stop în România",
    headline: ["Recepționerul AI", "care răspunde", "non-stop"],
    business: "Clinica DentPlus",
    lede:
      "Preia apelurile, răspunde pe WhatsApp și pe chat-ul de pe site, face programări și trimite confirmări. În română, non-stop, fără să sune vreodată în gol.",
    script: [
      { side: "ai", text: "Bună ziua, ați sunat la", text2: "Clinica DentPlus." },
      { side: "user", text: "Aș vrea o programare", text2: "pentru o consultație." },
      { side: "ai", text: "Am liber marți la 10:00", text2: "sau joi la 14:30." },
      { side: "user", text: "Marți la 10 e perfect." },
      { side: "ai", text: "V-am programat marți,", text2: "ora 10:00. Trimit SMS." },
    ],
  },

  clinici: {
    eyebrow: "Pentru clinici și cabinete",
    headline: ["Recepția clinicii", "care nu închide", "niciodată"],
    business: "Clinica DentPlus",
    lede:
      "Preia apelurile cabinetului când recepția e ocupată sau închisă, recunoaște urgențele și programează pacienții direct în calendar.",
    script: [
      { side: "ai", text: "Bună ziua, ați sunat la", text2: "Clinica DentPlus." },
      { side: "user", text: "M-a apucat o durere", text2: "de măsea, e urgent." },
      { side: "ai", text: "Îmi pare rău. Am liber", text2: "mâine la 08:30." },
      { side: "user", text: "Da, vin atunci." },
      { side: "ai", text: "V-am programat mâine,", text2: "08:30, la dr. Popescu." },
    ],
  },

  saloane: {
    eyebrow: "Pentru saloane și clinici de înfrumusețare",
    headline: ["Salonul tău", "răspunde chiar", "când ai foarfeca în mână"],
    business: "Salonul Aura",
    lede:
      "Răspunde clientelor în timp ce tu lucrezi, spune tarifele reale din lista ta și rezervă la stilista potrivită.",
    script: [
      { side: "ai", text: "Bună ziua, ați sunat la", text2: "Salonul Aura." },
      { side: "user", text: "Cât costă un balayage", text2: "și aveți liber sâmbătă?" },
      { side: "ai", text: "Balayage este 450 RON.", text2: "Sâmbătă am 11:00 liber." },
      { side: "user", text: "Perfect, rezervați." },
      { side: "ai", text: "Gata, sâmbătă 11:00", text2: "la Ioana. Trimit SMS." },
    ],
  },

  restaurante: {
    eyebrow: "Pentru restaurante și cafenele",
    headline: ["Rezervările intră", "și când sala", "e plină"],
    business: "Restaurant Sare & Piper",
    lede:
      "Preia rezervările în orele de vârf, știe câte locuri ai libere și confirmă masa fără să lase pe nimeni în așteptare.",
    script: [
      { side: "ai", text: "Bună seara, Restaurant", text2: "Sare & Piper." },
      { side: "user", text: "O masă pentru 4,", text2: "vineri pe la 20:00." },
      { side: "ai", text: "Am masă pentru 4 la", text2: "20:00. Pe ce nume?" },
      { side: "user", text: "Andrei Marin." },
      { side: "ai", text: "Rezervat, vineri 20:00,", text2: "4 persoane. Vă așteptăm." },
    ],
  },

  "service-auto": {
    eyebrow: "Pentru service-uri și ateliere auto",
    headline: ["Programările intră", "și când ești", "sub mașină"],
    business: "Service Auto Motrix",
    lede:
      "Preia apelurile cât ești în atelier, știe cât durează fiecare lucrare și programează clientul pe intervalul potrivit.",
    script: [
      { side: "ai", text: "Bună ziua, Service Auto", text2: "Motrix." },
      { side: "user", text: "Aș vrea o revizie", text2: "la un Golf 7." },
      { side: "ai", text: "Revizia durează 3 ore.", text2: "Am liber joi la 09:00." },
      { side: "user", text: "Joi e bine." },
      { side: "ai", text: "Programat joi, 09:00.", text2: "Trimit detaliile pe SMS." },
    ],
  },
} as const satisfies Record<string, Vertical>;

export type VerticalKey = keyof typeof VERTICALS;
