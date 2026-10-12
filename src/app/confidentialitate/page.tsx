import type { Metadata } from "next";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Politica de confidențialitate",
};

export default function ConfidentialitatePage() {
  return (
    <PageShell>
      <section className="pt-36 pb-24">
        <div className="max-w-[800px] mx-auto px-6 md:px-12">

          <div className="mb-12">
            <h1 className="font-[family-name:var(--font-bricolage)] text-4xl md:text-5xl font-bold text-white mb-4">
              Politica de confidențialitate
            </h1>
            <p className="text-sm" style={{ color: "var(--text-xdim)" }}>
              Ultima actualizare: 1 iunie 2026
            </p>
          </div>

          <div className="flex flex-col gap-10" style={{ color: "var(--text-dim)" }}>

            <div>
              <p className="text-base leading-relaxed">
                Receptio SRL respectă și protejează confidențialitatea datelor tale cu caracter personal în
                conformitate cu Regulamentul (UE) 2016/679 (GDPR) și legislația română aplicabilă. Această
                politică explică ce date colectăm, de ce le colectăm și cum le folosim.
              </p>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-bricolage)] text-xl font-semibold text-white mb-3">
                1. Date pe care le colectăm
              </h2>
              <p className="text-sm leading-relaxed mb-3">
                Colectăm următoarele categorii de date, în funcție de modul în care interacționezi cu Receptio:
              </p>
              <ul className="flex flex-col gap-2 text-sm leading-relaxed list-disc list-inside">
                <li><strong className="text-white">Date de cont:</strong> nume, adresă de email, număr de telefon, denumirea afacerii, datele de facturare.</li>
                <li><strong className="text-white">Date de utilizare:</strong> jurnale de apeluri, transcrieri ale convorbirilor, configurații ale agentului AI, programări gestionate.</li>
                <li><strong className="text-white">Date tehnice:</strong> adrese IP, tipul și versiunea browserului, sistemul de operare, paginile accesate și durata sesiunilor.</li>
                <li><strong className="text-white">Date de plată:</strong> procesate exclusiv prin furnizori certificați PCI-DSS; nu stocăm datele cardului pe serverele noastre.</li>
                <li><strong className="text-white">Comunicări:</strong> mesajele transmise prin formularul de contact sau prin email.</li>
              </ul>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-bricolage)] text-xl font-semibold text-white mb-3">
                2. Cum folosim datele
              </h2>
              <ul className="flex flex-col gap-2 text-sm leading-relaxed list-disc list-inside">
                <li>Furnizarea, mentinerea și imbunatatirea Serviciului Receptio.</li>
                <li>Procesarea platilor și gestionarea abonamentelor.</li>
                <li>Trimiterea de notificări operationale și mesaje de suport tehnic.</li>
                <li>Analiza statisticilor agregate de utilizare pentru dezvoltarea platformei.</li>
                <li>Respectarea obligațiilor legale și fiscale aplicabile în România și UE.</li>
                <li>Prevenirea fraudelor și asigurarea securitatii platformei.</li>
              </ul>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-bricolage)] text-xl font-semibold text-white mb-3">
                3. Baza legală (GDPR Art. 6)
              </h2>
              <ul className="flex flex-col gap-2 text-sm leading-relaxed list-disc list-inside">
                <li><strong className="text-white">Executarea contractului</strong> (Art. 6(1)(b)): furnizarea Serviciului pentru care te-ai inregistrat.</li>
                <li><strong className="text-white">Interes legitim</strong> (Art. 6(1)(f)): securitatea platformei, prevenirea fraudelor, imbunatatirea Serviciului.</li>
                <li><strong className="text-white">Obligatie legală</strong> (Art. 6(1)(c)): emiterea facturilor, arhivarea contabila, respectarea normelor ANAF.</li>
                <li><strong className="text-white">Consimțământ</strong> (Art. 6(1)(a)): trimiterea comunicărilor de marketing, pentru care poți retragă consimțământul oricând.</li>
              </ul>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-bricolage)] text-xl font-semibold text-white mb-3">
                4. Partajarea datelor
              </h2>
              <p className="text-sm leading-relaxed mb-3">
                Nu vindem și nu inchiriem datele tale. Putem partaja date cu terțe părți exclusiv în urmatoarele
                situații:
              </p>
              <ul className="flex flex-col gap-2 text-sm leading-relaxed list-disc list-inside">
                <li><strong className="text-white">Furnizori de servicii:</strong> procesatori de plati, furnizori de infrastructura cloud (UE), furnizori de telefonie și SMS, servicii de analytics, toți operand sub acorduri de prelucrare a datelor (DPA).</li>
                <li><strong className="text-white">Obligații legale:</strong> atunci când suntem obligati prin lege, hotarare judecatoreasca sau cerere a autoritatilor competente.</li>
                <li><strong className="text-white">Restructurare corporativa:</strong> în caz de fuziune sau achizitie, cu notificarea prealabila a utilizatorilor afectati.</li>
              </ul>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-bricolage)] text-xl font-semibold text-white mb-3">
                5. Securitate
              </h2>
              <p className="text-sm leading-relaxed mb-3">
                Toate datele sunt stocate pe servere situate în Uniunea Europeana și sunt protejate prin:
              </p>
              <ul className="flex flex-col gap-2 text-sm leading-relaxed list-disc list-inside">
                <li>Criptare TLS 1.3 în tranzit și criptare AES-256 în repaus.</li>
                <li>Autentificare mulți-factor pentru accesul intern la sisteme.</li>
                <li>Audituri de securitate periodice și teste de penetrare.</li>
                <li>Acces la date strict limitat la personalul autorizat, pe baza principiului &ldquo;need-to-know&rdquo;.</li>
              </ul>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-bricolage)] text-xl font-semibold text-white mb-3">
                6. Drepturile tale (GDPR)
              </h2>
              <p className="text-sm leading-relaxed mb-3">
                În conformitate cu GDPR, ai urmatoarele drepturi, pe care le poți exercita contactandu-ne la
                adresa de mai jos:
              </p>
              <ul className="flex flex-col gap-2 text-sm leading-relaxed list-disc list-inside">
                <li><strong className="text-white">Dreptul de acces</strong>: poți solicita o copie a datelor pe care le deținem despre tine.</li>
                <li><strong className="text-white">Dreptul la rectificare</strong>: poți corecta datele inexacte sau incomplete.</li>
                <li><strong className="text-white">Dreptul la ștergere (&ldquo;dreptul de a fi uitat&rdquo;)</strong>: poți solicita ștergerea datelor tale, cu exceptia celor pe care suntem obligati legal să le păstrăm.</li>
                <li><strong className="text-white">Dreptul la restricționarea prelucrării</strong>: poți solicita limitarea utilizarii datelor tale în anumite circumstanțe.</li>
                <li><strong className="text-white">Dreptul la portabilitate</strong>: poți primi datele tale într-un format structurat, lizibil automat.</li>
                <li><strong className="text-white">Dreptul de opoziție</strong>: te poți opune prelucrării bazate pe interesul nostru legitim sau în scopuri de marketing.</li>
                <li><strong className="text-white">Dreptul de a retragă consimțământul</strong>: oricând, fără a afecta legalitatea prelucrării anterioare.</li>
              </ul>
              <p className="text-sm leading-relaxed mt-3">
                Răspundem la orice cerere în termen de 30 de zile calendaristice. Ai de asemenea dreptul de a
                depune o plangere la{" "}
                <strong className="text-white">ANSPDCP</strong> (Autoritatea Nationala de Supraveghere a Prelucrării Datelor
                cu Caracter Personal), www.dataprotection.ro.
              </p>
            </div>

            <div>
              <h2 id="cookie-uri" className="font-[family-name:var(--font-bricolage)] text-xl font-semibold text-white mb-3 scroll-mt-28">
                7. Cookie-uri
              </h2>
              <p className="text-sm leading-relaxed mb-3">
                Utilizam urmatoarele categorii de cookie-uri:
              </p>
              <ul className="flex flex-col gap-2 text-sm leading-relaxed list-disc list-inside">
                <li><strong className="text-white">Cookie-uri strict necesare:</strong> esentiale pentru funcționarea platformei (autentificare, sesiune, securitate CSRF).</li>
                <li><strong className="text-white">Cookie-uri de performanta:</strong> colectează date agregate și anonimizate despre modul de utilizare a site-ului.</li>
                <li><strong className="text-white">Cookie-uri de preferinte:</strong> retin setările tale (limba, tema) pentru a imbunatati experiență.</li>
              </ul>
              <p className="text-sm leading-relaxed mt-3">
                Poți gestiona sau dezactiva cookie-urile neessentiale din setările browserului tău în orice
                moment. Dezactivarea cookie-urilor strict necesare poate afecta funcționarea platformei.
              </p>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-bricolage)] text-xl font-semibold text-white mb-3">
                8. Contact DPO
              </h2>
              <p className="text-sm leading-relaxed">
                Pentru orice întrebare legata de prelucrarea datelor tale cu caracter personal sau pentru a-ti
                exercita drepturile GDPR, poți contacta responsabilul nostru cu protectia datelor (DPO) la:
              </p>
              <div
                className="rounded-2xl px-6 py-5 mt-4 text-sm leading-relaxed flex flex-col gap-1"
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                }}
              >
                <p><strong className="text-white">Email DPO:</strong>{" "}
                  <a href="mailto:dpo@receptio.ro" className="transition-colors hover:text-white" style={{ color: "var(--brand-light)" }}>
                    dpo@receptio.ro
                  </a>
                </p>
                <p><strong className="text-white">Adresa:</strong> Receptio SRL, România</p>
              </div>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-bricolage)] text-xl font-semibold text-white mb-3">
                9. Modificări ale politicii
              </h2>
              <p className="text-sm leading-relaxed">
                Aceasta politica poate fi actualizata periodic pentru a reflecta schimbari în practicile noastre
                sau în legislatia aplicabilă. Modificările substantiale vor fi comunicate prin email cu cel
                putin 14 zile înainte de intrarea în vigoare. Data ultimei actualizări este intotdeauna afisata
                la începutul acestui document.
              </p>
            </div>

          </div>
        </div>
      </section>
    </PageShell>
  );
}
