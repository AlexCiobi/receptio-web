import type { Metadata } from "next";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Termeni și condiții",
};

export default function TermeniPage() {
  return (
    <PageShell>
      <section className="pt-36 pb-24">
        <div className="max-w-[800px] mx-auto px-6 md:px-12">

          <div className="mb-12">
            <h1 className="font-[family-name:var(--font-bricolage)] text-4xl md:text-5xl font-bold text-white mb-4">
              Termeni și condiții
            </h1>
            <p className="text-sm" style={{ color: "var(--text-xdim)" }}>
              Ultima actualizare: 1 iunie 2026
            </p>
          </div>

          <div className="flex flex-col gap-10" style={{ color: "var(--text-dim)" }}>

            <div>
              <p className="text-base leading-relaxed">
                Prezenții Termeni și Condiții guvernează accesul și utilizarea platformei Receptio, disponibilă
                la adresa receptio.ro, oferită de Receptio SRL, cu sediul în România. Prin accesarea sau utilizarea
                Serviciului, ești de acord cu acești termeni în integralitatea lor. Dacă nu ești de acord, te
                rugăm să nu utilizezi Serviciul.
              </p>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-bricolage)] text-xl font-semibold text-white mb-3">
                1. Definiții
              </h2>
              <ul className="flex flex-col gap-2 text-sm leading-relaxed">
                <li><strong className="text-white">&ldquo;Serviciul&rdquo;</strong>: platforma software Receptio, inclusiv agentul vocal AI, modulul WhatsApp, chat-ul pe site și orice alte module disponibile.</li>
                <li><strong className="text-white">&ldquo;Utilizatorul&rdquo; / &ldquo;Clientul&rdquo;</strong>: orice persoană fizică sau juridică care creează un cont și utilizează Serviciul.</li>
                <li><strong className="text-white">&ldquo;Receptio SRL&rdquo;</strong>: societatea comercială care oferă Serviciul, denumită în continuare &ldquo;noi&rdquo; sau &ldquo;Receptio&rdquo;.</li>
                <li><strong className="text-white">&ldquo;Conținut&rdquo;</strong>: orice date, texte, informații sau configurații introduse de Utilizator în platformă.</li>
                <li><strong className="text-white">&ldquo;Apel&rdquo;</strong>: o convorbire telefonică preluată de agentul vocal Receptio în numele Utilizatorului.</li>
              </ul>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-bricolage)] text-xl font-semibold text-white mb-3">
                2. Serviciul
              </h2>
              <p className="text-sm leading-relaxed mb-3">
                Receptio furnizează un serviciu de recepționist virtual bazat pe inteligența artificială, care
                preia apeluri telefonice, gestionează programări și interacționează cu clienții finali în numele
                Utilizatorului. Serviciul este disponibil conform planului ales și este supus limitărilor tehnice
                descrise în documentația platformei.
              </p>
              <p className="text-sm leading-relaxed">
                Ne rezervăm dreptul de a modifica, suspenda sau întrerupe orice funcționalitate a Serviciului,
                cu notificare prealabilă de minimum 14 zile calendaristice, cu excepția situațiilor de urgență
                tehnică sau de securitate.
              </p>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-bricolage)] text-xl font-semibold text-white mb-3">
                3. Conturi
              </h2>
              <p className="text-sm leading-relaxed mb-3">
                Pentru a utiliza Serviciul, trebuie să creezi un cont cu informații corecte și complete. Ești
                responsabil pentru menținerea confidențialității credențialelor contului și pentru toate
                activitățile desfășurate prin intermediul acestuia.
              </p>
              <ul className="flex flex-col gap-2 text-sm leading-relaxed list-disc list-inside">
                <li>Trebuie să ai cel puțin 18 ani sau capacitate juridică deplină pentru a încheia un contract.</li>
                <li>Un cont poate fi utilizat de o singură entitate (persoană fizică sau juridică).</li>
                <li>Ne rezervăm dreptul de a suspenda conturile care încalcă prezenții termeni.</li>
                <li>Ești responsabil pentru toate activitățile desfășurate prin contul tău.</li>
              </ul>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-bricolage)] text-xl font-semibold text-white mb-3">
                4. Plăți și facturare
              </h2>
              <p className="text-sm leading-relaxed mb-3">
                Serviciul este facturat lunar, în avans, conform ofertei acceptate. Prețurile sunt cele din oferta transmisă clientului, în RON,
                cu TVA inclus, cu excepția cazurilor în care se specifică altfel. Factura este generată automat
                la începutul fiecărei perioade de facturare.
              </p>
              <ul className="flex flex-col gap-2 text-sm leading-relaxed list-disc list-inside">
                <li>Plata se efectuează prin card bancar sau transfer bancar, conform opțiunii alese la înregistrare.</li>
                <li>În caz de neplată, Serviciul poate fi suspendat după o notificare de 5 zile lucrătoare.</li>
                <li>Receptio poate oferi, la discreția sa, o sesiune demo gratuită pentru prezentarea Serviciului. Aceasta nu constituie un abonament activ și nu implică obligații de plată.</li>
                <li>Nu oferim rambursări pentru perioadele de facturare deja consumate, cu excepția cazurilor de eroare tehnică dovedită din partea noastră.</li>
              </ul>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-bricolage)] text-xl font-semibold text-white mb-3">
                5. Proprietate intelectuală
              </h2>
              <p className="text-sm leading-relaxed mb-3">
                Platforma Receptio, inclusiv codul sursă, designul, algoritmii, brandingul și documentația, este
                proprietatea exclusivă a Receptio SRL și este protejată de legislația românească și europeană
                privind drepturile de autor și proprietatea intelectuală.
              </p>
              <p className="text-sm leading-relaxed">
                Utilizatorului i se acordă o licență limitată, neexclusivă și netransmisibilă de utilizare a
                Serviciului exclusiv în scopuri proprii de business, pe durata abonamentului activ. Orice
                reproducere, distribuție sau utilizare comercială a platformei fără acordul nostru scris este
                strict interzisă.
              </p>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-bricolage)] text-xl font-semibold text-white mb-3">
                6. Limitarea răspunderii
              </h2>
              <p className="text-sm leading-relaxed mb-3">
                Serviciul este furnizat &ldquo;ca atare&rdquo;, fără garanții de orice fel, exprese sau implicite, în
                limitele permise de legea aplicabilă. Receptio SRL nu garantează funcționarea neîntreruptă a
                Serviciului și nu își asumă răspunderea pentru:
              </p>
              <ul className="flex flex-col gap-2 text-sm leading-relaxed list-disc list-inside">
                <li>Pierderi de profit, venituri sau date rezultate din utilizarea sau imposibilitatea utilizării Serviciului.</li>
                <li>Erori în transcrierile sau răspunsurile generate de agentul AI.</li>
                <li>Întreruperi cauzate de furnizori terți (rețele de telefonie, furnizori cloud, operatori de internet).</li>
              </ul>
              <p className="text-sm leading-relaxed mt-3">
                Răspunderea totală a Receptio SRL față de orice Utilizator nu va depăși suma plătită de acesta
                în ultimele 3 luni calendaristice.
              </p>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-bricolage)] text-xl font-semibold text-white mb-3">
                7. Reziliere
              </h2>
              <p className="text-sm leading-relaxed mb-3">
                Utilizatorul poate rezilia contractul oricând, fără penalități, direct din dashboard-ul platformei.
                Rezilierea produce efecte de la sfârșitul perioadei de facturare curente. Datele contului sunt
                stocate timp de 30 de zile după reziliere, după care sunt șterse definitiv.
              </p>
              <p className="text-sm leading-relaxed">
                Receptio SRL își rezervă dreptul de a rezilia imediat accesul oricărui Utilizator care încalcă
                prezenții termeni, utilizează Serviciul în scopuri ilegale sau prejudiciază alți utilizatori ori
                terți.
              </p>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-bricolage)] text-xl font-semibold text-white mb-3">
                8. Modificări ale termenilor
              </h2>
              <p className="text-sm leading-relaxed">
                Ne rezervăm dreptul de a modifica prezenții termeni în orice moment. Modificările substanțiale
                vor fi comunicate prin email cu cel puțin 14 zile înainte de intrarea în vigoare. Continuarea
                utilizării Serviciului după data efectivă a modificărilor constituie acceptarea noilor termeni.
              </p>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-bricolage)] text-xl font-semibold text-white mb-3">
                9. Legea aplicabilă
              </h2>
              <p className="text-sm leading-relaxed">
                Prezenții termeni sunt guvernați de legislația română. Orice litigiu care nu poate fi soluționat
                pe cale amiabilă va fi supus jurisdicției exclusive a instanțelor competente din România. Înainte
                de a iniția orice procedură judiciară, părțile se angajează să încerce soluționarea disputei
                prin negociere directă timp de cel puțin 30 de zile.
              </p>
            </div>

            <div
              className="rounded-2xl px-6 py-5 text-sm leading-relaxed"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                color: "var(--text-dim)",
              }}
            >
              Pentru întrebări legate de acești termeni, ne poți contacta la{" "}
              <a
                href="mailto:contact@receptio.ro"
                className="transition-colors hover:text-white"
                style={{ color: "var(--brand-light)" }}
              >
                contact@receptio.ro
              </a>
              .
            </div>

          </div>
        </div>
      </section>
    </PageShell>
  );
}
