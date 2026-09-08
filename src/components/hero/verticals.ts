import type { Line } from "./screenTexture";

/**
 * Per-vertical hero content.
 *
 * The 3D object and the scroll choreography are identical everywhere; only the
 * words and the conversation on the screen change. That is the product's actual
 * claim made visible: one brain, different knowledge per business.
 */

type Stage = {
  /** Scroll position (0..1) at which this stage takes over. */
  at: number;
  /** The physical part of the phone being revealed. */
  part: string;
  title: string;
  body: string;
};

export type Vertical = {
  eyebrow: string;
  headline: readonly string[];
  business: string;
  script: Line[];
  stages: readonly Stage[];
};

const CORE_PARTS = ["Microfon", "Placă logică", "Difuzor", "Antenă"] as const;

function stages(
  opening: { title: string; body: string },
  rest: readonly { title: string; body: string }[],
): readonly Stage[] {
  return [
    { at: 0.0, part: "Apel primit", ...opening },
    ...rest.map((r, i) => ({
      at: 0.28 + i * 0.18,
      part: CORE_PARTS[i],
      ...r,
    })),
  ];
}

export const VERTICALS = {
  general: {
    eyebrow: "Activ non-stop în România",
    headline: ["Recepționerul AI", "care răspunde", "non-stop"],
    business: "Clinica DentPlus",
    script: [
      { side: "ai", text: "Bună ziua, ați sunat la", text2: "Clinica DentPlus." },
      { side: "user", text: "Aș vrea o programare", text2: "pentru o consultație." },
      { side: "ai", text: "Am liber marți la 10:00", text2: "sau joi la 14:30." },
      { side: "user", text: "Marți la 10 e perfect." },
      { side: "ai", text: "V-am programat marți,", text2: "ora 10:00. Trimit SMS." },
    ],
    stages: stages(
      {
        title: "Sună cineva la 21:40",
        body: "Nimeni nu e la recepție. Recepta răspunde de la primul apel, fără să sune în gol.",
      },
      [
        { title: "Aude", body: "Ascultă în română și engleză, inclusiv accente și zgomot de fundal." },
        { title: "Înțelege", body: "Recunoaște ce vrea clientul: o programare, o întrebare, o anulare, o urgență." },
        { title: "Răspunde", body: "Folosește doar datele afacerii tale. Nu inventează prețuri și nu promite ore libere care nu există." },
        { title: "Programează", body: "Scrie în calendar, trimite confirmarea pe WhatsApp și te anunță dacă e ceva de preluat de un om." },
      ],
    ),
  },

  clinici: {
    eyebrow: "Pentru clinici și cabinete",
    headline: ["Recepția clinicii", "care nu închide", "niciodată"],
    business: "Clinica DentPlus",
    script: [
      { side: "ai", text: "Bună ziua, ați sunat la", text2: "Clinica DentPlus." },
      { side: "user", text: "M-a apucat o durere", text2: "de măsea, e urgent." },
      { side: "ai", text: "Îmi pare rău. Am liber", text2: "mâine la 08:30." },
      { side: "user", text: "Da, vin atunci." },
      { side: "ai", text: "V-am programat mâine,", text2: "08:30, la dr. Popescu." },
    ],
    stages: stages(
      {
        title: "Un pacient sună seara târziu",
        body: "Cabinetul e închis, dar durerea nu așteaptă până luni. Recepta răspunde imediat.",
      },
      [
        { title: "Aude urgența", body: "Recunoaște cuvintele care indică o urgență dentară și le tratează cu prioritate." },
        { title: "Verifică programul", body: "Știe ce medic lucrează, în ce zile, și ce intervale sunt libere." },
        { title: "Nu dă sfaturi medicale", body: "Răspunde la întrebări administrative și lasă diagnosticul medicului. Fără improvizații." },
        { title: "Programează pacientul", body: "Scrie în calendar și trimite confirmarea, iar cazurile grave ajung direct la tine." },
      ],
    ),
  },

  saloane: {
    eyebrow: "Pentru saloane și clinici de înfrumusețare",
    headline: ["Salonul tău", "răspunde chiar", "când ai foarfeca în mână"],
    business: "Salonul Aura",
    script: [
      { side: "ai", text: "Bună ziua, ați sunat la", text2: "Salonul Aura." },
      { side: "user", text: "Cât costă un balayage", text2: "și aveți liber sâmbătă?" },
      { side: "ai", text: "Balayage este 450 RON.", text2: "Sâmbătă am 11:00 liber." },
      { side: "user", text: "Perfect, rezervați." },
      { side: "ai", text: "Gata, sâmbătă 11:00", text2: "la Ioana. Trimit SMS." },
    ],
    stages: stages(
      {
        title: "Sună cineva în timp ce lucrezi",
        body: "Nu lași clienta din scaun ca să răspunzi. Recepta preia apelul în locul tău.",
      },
      [
        { title: "Aude", body: "Funcționează și cu muzica din salon și cu uscătorul pornit în fundal." },
        { title: "Știe prețurile", body: "Răspunde cu tariful real din lista ta, nu cu o estimare inventată." },
        { title: "Răspunde", body: "Explică diferența dintre servicii, durata și ce trebuie să aducă clienta cu ea." },
        { title: "Rezervă", body: "Alege stilista potrivită, blochează intervalul și trimite confirmarea." },
      ],
    ),
  },

  restaurante: {
    eyebrow: "Pentru restaurante și cafenele",
    headline: ["Rezervările intră", "și când sala", "e plină"],
    business: "Restaurant Sare & Piper",
    script: [
      { side: "ai", text: "Bună seara, Restaurant", text2: "Sare & Piper." },
      { side: "user", text: "O masă pentru 4,", text2: "vineri pe la 20:00." },
      { side: "ai", text: "Am masă pentru 4 la", text2: "20:00. Pe ce nume?" },
      { side: "user", text: "Andrei Marin." },
      { side: "ai", text: "Rezervat, vineri 20:00,", text2: "4 persoane. Vă așteptăm." },
    ],
    stages: stages(
      {
        title: "Vineri seara, telefonul sună continuu",
        body: "Ospătarii sunt în sală. Recepta preia rezervările fără să lase pe nimeni să aștepte.",
      },
      [
        { title: "Aude", body: "Descurcă comenzile chiar și cu zgomot de restaurant în fundal." },
        { title: "Știe sala", body: "Cunoaște câte locuri ai, la ce ore, și ce mese sunt deja rezervate." },
        { title: "Răspunde", body: "Spune ce e în meniu, ce conține un preparat și dacă aveți opțiuni vegetariene." },
        { title: "Rezervă masa", body: "Notează numele, ora și numărul de persoane, și trimite confirmarea." },
      ],
    ),
  },

  "service-auto": {
    eyebrow: "Pentru service-uri și ateliere auto",
    headline: ["Programările intră", "și când ești", "sub mașină"],
    business: "Service Auto Motrix",
    script: [
      { side: "ai", text: "Bună ziua, Service Auto", text2: "Motrix." },
      { side: "user", text: "Aș vrea o revizie", text2: "la un Golf 7." },
      { side: "ai", text: "Revizia durează 3 ore.", text2: "Am liber joi la 09:00." },
      { side: "user", text: "Joi e bine." },
      { side: "ai", text: "Programat joi, 09:00.", text2: "Trimit detaliile pe SMS." },
    ],
    stages: stages(
      {
        title: "Sună un client cu mâinile tale ocupate",
        body: "Ești în canal, la o mașină. Recepta preia apelul și nu pierzi lucrarea.",
      },
      [
        { title: "Aude", body: "Funcționează și cu compresorul pornit și cu radioul din atelier." },
        { title: "Știe lucrările", body: "Cunoaște ce servicii faci, cât durează fiecare și de câte elevatoare dispui." },
        { title: "Răspunde", body: "Spune ce presupune o revizie, ce piese sunt incluse și cât durează, fără să inventeze." },
        { title: "Programează", body: "Blochează intervalul potrivit tipului de lucrare și confirmă clientului." },
      ],
    ),
  },
} as const satisfies Record<string, Vertical>;

export type VerticalKey = keyof typeof VERTICALS;
