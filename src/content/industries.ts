/**
 * The smaller industry pages.
 *
 * Four verticals have full pages of their own (clinici, saloane, restaurante,
 * service-auto). Everything else used to send visitors straight to the demo
 * form, which told them nothing about their own trade. These render from one
 * template: short, specific, and visually theirs.
 */

export type Industry = {
  slug: string;
  /** Menu and card label. */
  name: string;
  title: string;
  /** Page metadata description. */
  meta: string;
  eyebrow: string;
  /** Headline, last line takes the accent colour. */
  headline: readonly [string, string];
  lede: string;
  accent: string;
  /** Three props from `IndustryProps`, by export name. */
  props: readonly [string, string, string];
  /** What goes wrong today, in their words. */
  problems: readonly { title: string; body: string }[];
  /** What the receptionist actually does for this trade. */
  handles: readonly string[];
  /** One line of proof, specific to the trade. */
  note: string;
};

export const INDUSTRIES: readonly Industry[] = [
  {
    slug: "clinici-private",
    name: "Clinici private și cabinete medicale",
    title: "Recepționer AI pentru clinici private",
    meta: "Recepționerul preia apelurile cabinetului, programează pacienții și recunoaște urgențele, non-stop, fără să lase pe nimeni fără răspuns.",
    eyebrow: "Pentru clinici private și cabinete medicale",
    headline: ["Pacienții sună", "și când recepția e ocupată"],
    lede: "Preia apelurile când recepția e la telefon sau plecată, programează pacienții pe medicul potrivit și te anunță imediat când e ceva urgent.",
    accent: "#5eead4",
    props: ["Stethoscope", "Cross", "Clipboard"],
    problems: [
      { title: "Apeluri pierdute între consultații", body: "Recepția e cu un pacient în față. Telefonul sună în gol, iar pacientul sună la următoarea clinică din listă." },
      { title: "Aceleași întrebări, toată ziua", body: "„Ce program aveți?”, „Lucrați cu asigurarea?”, „Cât costă un consult?” Răspunsuri repetate de zeci de ori pe zi." },
      { title: "Programe pe mai mulți medici", body: "Fiecare medic are alt program și alte zile. Ținut manual, se greșește." },
    ],
    handles: [
      "Programează pe medicul și specialitatea potrivită",
      "Recunoaște urgențele și te anunță imediat",
      "Răspunde despre program, locație și acte necesare",
      "Trimite confirmarea și reamintirea pacientului",
    ],
    note: "Nu dă diagnostice și nu interpretează analize. Răspunde administrativ și lasă medicina medicului.",
  },
  {
    slug: "hoteluri",
    name: "Hoteluri și pensiuni",
    title: "Recepționer AI pentru hoteluri și pensiuni",
    meta: "Preia rezervările și întrebările oaspeților non-stop, inclusiv noaptea și în extrasezon, în română și engleză.",
    eyebrow: "Pentru hoteluri și pensiuni",
    headline: ["Recepția care", "nu doarme niciodată"],
    lede: "Preia rezervări și întrebări la orice oră, în română și engleză, și trece la un coleg atunci când oaspetele are nevoie de un om.",
    accent: "#fbbf24",
    props: ["ServiceBell", "Key", "Suitcase"],
    problems: [
      { title: "Apeluri la 2 noaptea", body: "Recepția de noapte e singură sau lipsește. Un oaspete blocat la ușă sau o rezervare de ultim moment rămân fără răspuns." },
      { title: "Turiști care sună în engleză", body: "Nu toată lumea din tură vorbește engleză la telefon. Rezervarea se pierde din nesiguranță." },
      { title: "Aceleași întrebări despre facilități", body: "Parcare, mic dejun, check-in târziu, animale de companie. Zeci de apeluri pe zi pentru lucruri scrise deja." },
    ],
    handles: [
      "Preia rezervări și le trece în sistemul tău",
      "Răspunde în română și engleză",
      "Explică facilitățile, orele de check-in și regulile casei",
      "Trece la recepție când oaspetele cere un om",
    ],
    note: "Funcționează și în extrasezon, când recepția e redusă la un singur om.",
  },
  {
    slug: "financiar",
    name: "Instituții financiare și asigurări",
    title: "Recepționer AI pentru servicii financiare și asigurări",
    meta: "Preia apelurile, califică cererile și programează consultanții, fără să atingă date sensibile ale clienților.",
    eyebrow: "Pentru servicii financiare și asigurări",
    headline: ["Fiecare lead preluat,", "nu doar cei din program"],
    lede: "Preia apelurile în afara programului, află ce caută clientul și programează consultantul potrivit, fără să ceară date sensibile.",
    accent: "#60a5fa",
    props: ["CoinStack", "Shield", "Card"],
    problems: [
      { title: "Lead-uri pierdute după ora 17", body: "Oamenii se interesează de credite și polițe seara, după program. Dimineața au sunat deja la altcineva." },
      { title: "Consultanți întrerupți constant", body: "Fiecare apel de informare rupe o întâlnire în desfășurare." },
      { title: "Cereri necalificate", body: "Se pierde timp cu apeluri care nu ajung nicăieri, în loc de cele serioase." },
    ],
    handles: [
      "Află ce produs caută clientul și pentru ce sumă",
      "Programează consultantul potrivit",
      "Răspunde despre acte necesare și pași",
      "Trimite confirmarea întâlnirii",
    ],
    note: "Nu cere și nu stochează CNP, date de card sau alte date sensibile. Colectează doar numele, telefonul și subiectul.",
  },
  {
    slug: "imobiliare",
    name: "Agenții imobiliare",
    title: "Recepționer AI pentru agenții imobiliare",
    meta: "Preia apelurile de pe anunțuri, califică cumpărătorii și programează vizionările, chiar și în weekend.",
    eyebrow: "Pentru agenții imobiliare",
    headline: ["Apelurile de pe anunț", "nu mai sună în gol"],
    lede: "Preia apelurile venite de pe anunțuri, află ce caută clientul și bugetul, și programează vizionarea în calendarul agentului.",
    accent: "#34d399",
    props: ["House", "Key", "Document"],
    problems: [
      { title: "Te sună în timpul unei vizionări", body: "Agentul e cu un client în apartament. Apelul următor, poate cel bun, se pierde." },
      { title: "Weekendul e ora de vârf", body: "Sâmbăta se caută cel mai mult, exact când biroul e închis." },
      { title: "Aceleași întrebări despre anunț", body: "Etaj, an, comision, dacă se acceptă credit. Repetate la fiecare apel." },
    ],
    handles: [
      "Află ce caută clientul: zonă, buget, tip de proprietate",
      "Răspunde din datele anunțului, fără să inventeze",
      "Programează vizionarea în calendarul agentului",
      "Trimite adresa și ora pe WhatsApp",
    ],
    note: "Nu negociază prețul și nu promite comisioane. Califică și programează.",
  },
  {
    slug: "avocatura",
    name: "Birouri de avocatură și cabinete notariale",
    title: "Recepționer AI pentru avocați și notari",
    meta: "Preia apelurile, află tipul cauzei și programează consultațiile, fără să dea sfaturi juridice.",
    eyebrow: "Pentru birouri de avocatură și cabinete notariale",
    headline: ["Clienții sună", "când tu ești în instanță"],
    lede: "Preia apelurile cât ești în ședință, află tipul cauzei și programează consultația, fără să ofere vreo opinie juridică.",
    accent: "#c4b5fd",
    props: ["Gavel", "Scales", "Document"],
    problems: [
      { title: "Ore întregi în instanță", body: "Telefonul nu poate suna acolo. Clienții noi sună o dată și trec mai departe." },
      { title: "Întrebări despre acte", body: "„Ce documente aduc pentru o succesiune?” Aceeași listă, explicată de zeci de ori." },
      { title: "Programări care se suprapun", body: "Fără o recepție dedicată, consultațiile ajung peste termene." },
    ],
    handles: [
      "Află tipul cauzei și urgența ei",
      "Programează consultația în intervalele libere",
      "Spune ce acte trebuie aduse",
      "Preia mesajul când e nevoie de tine personal",
    ],
    note: "Nu dă sfaturi juridice și nu se pronunță pe fondul cauzei. Programează și informează procedural.",
  },
  {
    slug: "contabilitate",
    name: "Firme de contabilitate",
    title: "Recepționer AI pentru firme de contabilitate",
    meta: "Preia apelurile în perioadele de vârf fiscal și programează discuțiile, ca echipa să lucreze fără întreruperi.",
    eyebrow: "Pentru firme de contabilitate",
    headline: ["Sezonul de declarații", "fără telefonul sunând continuu"],
    lede: "Preia apelurile în perioadele aglomerate, răspunde la întrebările repetitive despre termene și acte, și programează discuțiile serioase.",
    accent: "#38bdf8",
    props: ["Calculator", "Document", "CoinStack"],
    problems: [
      { title: "Termenele aglomerează totul", body: "În preajma declarațiilor, telefonul sună continuu exact când echipa are cel mai mult de lucru." },
      { title: "Aceleași întrebări despre acte", body: "Ce documente, până când, în ce format. Explicate iar și iar." },
      { title: "Clienți noi pierduți", body: "Un apel de la o firmă nouă se pierde între zeci de apeluri de rutină." },
    ],
    handles: [
      "Răspunde despre termene, acte și proceduri",
      "Programează discuțiile cu contabilul",
      "Preia cererile clienților noi",
      "Trimite lista de documente pe WhatsApp sau email",
    ],
    note: "Nu dă consultanță fiscală. Spune procedura și termenul, restul rămâne la contabil.",
  },
  {
    slug: "spa-wellness",
    name: "Centre spa și wellness",
    title: "Recepționer AI pentru centre spa și wellness",
    meta: "Preia rezervările la tratamente și răspunde despre proceduri și durate, fără să întrerupă sesiunile.",
    eyebrow: "Pentru centre spa și wellness",
    headline: ["Rezervările intră", "și în timpul tratamentelor"],
    lede: "Preia rezervările cât terapeuții lucrează, explică ce presupune fiecare tratament și cât durează, și blochează intervalul potrivit.",
    accent: "#f0abfc",
    props: ["StoneStack", "Candle", "Leaf"],
    problems: [
      { title: "Telefonul strică liniștea", body: "Într-un spa, un telefon care sună în recepție se aude în sala de tratament." },
      { title: "Terapeuții sunt în sesiune", body: "Nimeni nu poate răspunde o oră întreagă, exact când sună clienții." },
      { title: "Tratamente greu de explicat", body: "Durata, contraindicațiile, ce se include în pachet. Fiecare client întreabă la fel." },
    ],
    handles: [
      "Explică tratamentele, durata și ce include fiecare",
      "Rezervă la terapeutul și în sala potrivită",
      "Răspunde despre pachete și abonamente",
      "Trimite confirmarea și recomandările dinaintea ședinței",
    ],
    note: "Preia apelul fără sonerie în recepție, deci liniștea din sală rămâne intactă.",
  },
  {
    slug: "fitness",
    name: "Centre fitness și săli de sport",
    title: "Recepționer AI pentru săli de fitness",
    meta: "Răspunde despre abonamente, program și clase, și programează ședințele cu antrenorul personal.",
    eyebrow: "Pentru centre fitness și săli de sport",
    headline: ["Răspunsuri despre abonamente,", "fără să-ți iei ochii de la sală"],
    lede: "Răspunde despre abonamente, orarul claselor și accesul în sală, și programează ședințele cu antrenorul personal.",
    accent: "#a3e635",
    props: ["Dumbbell", "Stopwatch", "Bottle"],
    problems: [
      { title: "Recepția e și vânzare, și supraveghere", body: "Un singur om la recepție nu poate răspunde la telefon și primi membrii în același timp." },
      { title: "Întrebări despre prețuri, nonstop", body: "Tipuri de abonament, perioade, reduceri. Explicate de zeci de ori pe zi." },
      { title: "Orarul claselor se schimbă", body: "Membrii sună să confirme ora, iar informația nu e mereu la zi." },
    ],
    handles: [
      "Explică tipurile de abonament și ce include fiecare",
      "Spune orarul claselor la zi",
      "Programează ședințe cu antrenorul personal",
      "Preia cererile de înghețare sau reînnoire",
    ],
    note: "Funcționează și la orele de vârf, când recepția are coadă la intrare.",
  },
  {
    slug: "laboratoare",
    name: "Laboratoare de analize și imagistică",
    title: "Recepționer AI pentru laboratoare de analize",
    meta: "Programează recoltările și investigațiile, explică pregătirea necesară și spune când sunt gata rezultatele.",
    eyebrow: "Pentru laboratoare de analize și centre de imagistică",
    headline: ["Programări și pregătire,", "explicate corect de fiecare dată"],
    lede: "Programează recoltările și investigațiile, explică exact cum se pregătește pacientul și când sunt gata rezultatele.",
    accent: "#67e8f9",
    props: ["TestTube", "PetriDish", "Clipboard"],
    problems: [
      { title: "Pacienți veniți nepregătiți", body: "Au mâncat înainte de un test à jeun. Drumul e pierdut și programul se strică." },
      { title: "Apeluri despre rezultate", body: "„Sunt gata?” Zeci de apeluri pe zi care blochează linia pentru programări noi." },
      { title: "Vârf de dimineață", body: "Recoltarea se face devreme, exact când sună toată lumea să se programeze." },
    ],
    handles: [
      "Programează recoltarea în intervalul potrivit",
      "Explică pregătirea: post, hidratare, medicație",
      "Spune termenul de eliberare a rezultatelor",
      "Trimite confirmarea cu instrucțiunile pe WhatsApp",
    ],
    note: "Nu comunică și nu interpretează rezultate. Spune doar dacă și când sunt disponibile.",
  },
  {
    slug: "turism",
    name: "Agenții de turism",
    title: "Recepționer AI pentru agenții de turism",
    meta: "Preia cererile de ofertă, află destinația, perioada și bugetul, și programează discuția cu agentul.",
    eyebrow: "Pentru agenții de turism",
    headline: ["Cererile de ofertă", "nu se mai pierd seara"],
    lede: "Preia cererile în afara programului, află destinația, perioada și bugetul, și lasă agentului o cerere gata calificată.",
    accent: "#fb923c",
    props: ["Globe", "Plane", "Suitcase"],
    problems: [
      { title: "Oamenii caută vacanțe seara", body: "Se uită după oferte după program și în weekend, când agenția e închisă." },
      { title: "Agenții sunt la telefon cu furnizorii", body: "Linia e ocupată exact când sună clientul." },
      { title: "Cereri vagi", body: "„Vreau ceva la mare” nu ajută. Fără detalii, prima discuție se pierde." },
    ],
    handles: [
      "Află destinația, perioada, numărul de persoane și bugetul",
      "Răspunde despre acte, transferuri și tipuri de pachete",
      "Programează discuția cu agentul",
      "Trimite rezumatul cererii pe email",
    ],
    note: "Nu inventează prețuri și nu confirmă disponibilitate. Strânge cererea și o predă agentului.",
  },
  {
    slug: "psihologie",
    name: "Cabinete de psihologie",
    title: "Recepționer AI pentru cabinete de psihologie",
    meta: "Preia programările discret, în afara ședințelor, cu un ton calm și fără să pună întrebări intruzive.",
    eyebrow: "Pentru cabinete de psihologie și psihoterapie",
    headline: ["Programări preluate", "discret, între ședințe"],
    lede: "Preia programările cât ești în ședință, cu un ton calm și fără întrebări intruzive despre motivul solicitării.",
    accent: "#c4b5fd",
    props: ["Armchair", "Hourglass", "Leaf"],
    problems: [
      { title: "Ședințele nu se întrerup", body: "50 de minute în care telefonul nu poate fi ridicat. Cine sună, sună o dată." },
      { title: "Primul contact e delicat", body: "Un mesaj rece sau o căsuță vocală plină descurajează exact când omul și-a făcut curaj." },
      { title: "Reprogramări frecvente", body: "Anulări și mutări care, fără cineva la telefon, lasă ore libere neocupate." },
    ],
    handles: [
      "Programează ședințe în intervalele libere",
      "Răspunde despre durată, tarif și modul de desfășurare",
      "Preia reprogramările și anulările",
      "Trimite confirmarea discret, pe canalul ales",
    ],
    note: "Nu întreabă despre motivul solicitării și nu oferă sfaturi. Ton calm, strictul necesar pentru programare.",
  },
  {
    slug: "farmacii",
    name: "Farmacii",
    title: "Recepționer AI pentru farmacii",
    meta: "Răspunde despre program, stoc și rezervări, fără să dea sfaturi despre medicamente.",
    eyebrow: "Pentru farmacii",
    headline: ["Întrebările despre stoc,", "preluate de la tejghea"],
    lede: "Răspunde despre program și disponibilitate, preia rezervările de produse și lasă farmacistul la tejghea, cu clientul din față.",
    accent: "#4ade80",
    props: ["Capsule", "Mortar", "Cross"],
    problems: [
      { title: "Telefonul sună cu clientul în față", body: "Farmacistul e la tejghea. Ori lasă clientul să aștepte, ori pierde apelul." },
      { title: "„Aveți în stoc?”", body: "Cea mai frecventă întrebare din zi, repetată la nesfârșit." },
      { title: "Program variabil", body: "Gărzi, sărbători, program de weekend. Oamenii sună să confirme înainte să vină." },
    ],
    handles: [
      "Răspunde despre program, inclusiv gărzi și sărbători",
      "Preia rezervările de produse",
      "Confirmă dacă un produs poate fi comandat",
      "Trece la farmacist când e nevoie de un om",
    ],
    note: "Nu recomandă medicamente, nu dă doze și nu înlocuiește sfatul farmacistului.",
  },
] as const;

export const INDUSTRY_SLUGS = INDUSTRIES.map((i) => i.slug);

export function industryBySlug(slug: string) {
  return INDUSTRIES.find((i) => i.slug === slug);
}
