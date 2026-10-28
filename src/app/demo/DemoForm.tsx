"use client";

import { useState } from "react";
import { Check } from "lucide-react";

const inputClass =
  "w-full bg-[rgba(255,255,255,0.03)] border border-[var(--border)] rounded-xl px-4 py-3 text-white focus:border-[var(--brand)] focus:outline-none transition placeholder:text-[var(--text-xdim)] text-sm";

const labelClass = "block text-sm font-medium mb-2 text-white";

const moduleOptions = [
  "Agent vocal",
  "WhatsApp",
  "Chat pe site",
  "Review-uri",
  "Email",
];

type FormState = {
  firma: string;
  domeniu: string;
  apeluri: string;
  module: string[];
  numeContact: string;
  telefon: string;
  email: string;
};

const initialState: FormState = {
  firma: "",
  domeniu: "",
  apeluri: "",
  module: [],
  numeContact: "",
  telefon: "",
  email: "",
};

export default function DemoForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckbox = (mod: string) => {
    setForm((prev) => ({
      ...prev,
      module: prev.module.includes(mod)
        ? prev.module.filter((m) => m !== mod)
        : [...prev.module, mod],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        className="rounded-2xl p-10 text-center flex flex-col items-center gap-5"
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
        }}
      >
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center"
          style={{
            background: "rgba(34,197,94,0.1)",
            border: "1px solid rgba(34,197,94,0.2)",
            color: "var(--emerald)",
          }}
        >
          <Check size={30} strokeWidth={2} />
        </div>
        <div>
          <h3 className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-white mb-2">
            Cerere trimisă cu succes!
          </h3>
          <p className="text-sm max-w-[380px] mx-auto" style={{ color: "var(--text-dim)" }}>
            Te vom contacta în maximum 24 de ore pentru a stabili detaliile configurării.
            Verifică și folderul de spam.
          </p>
        </div>
        <button
          onClick={() => {
            setForm(initialState);
            setSubmitted(false);
          }}
          className="text-sm font-medium transition-colors hover:text-white"
          style={{ color: "var(--brand-light)" }}
        >
          Trimite altă cerere
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl p-8 md:p-10 flex flex-col gap-6"
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
      }}
    >
      {/* Row 1: Firma + Domeniu */}
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="firma" className={labelClass}>
            Numele firmei
          </label>
          <input
            id="firma"
            name="firma"
            type="text"
            placeholder="ex. Clinica DentSmile"
            value={form.firma}
            onChange={handleChange}
            required
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="domeniu" className={labelClass}>
            Domeniu de activitate
          </label>
          <select
            id="domeniu"
            name="domeniu"
            value={form.domeniu}
            onChange={handleChange}
            required
            className={inputClass}
            style={{
              appearance: "none",
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1l5 5 5-5' stroke='rgba(255,255,255,0.4)' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
              backgroundRepeat: "no-repeat",
              backgroundPosition: "right 16px center",
              paddingRight: "40px",
            }}
          >
            <option value="" disabled>
              Alege domeniul
            </option>
            <option value="clinica-dentara">Clinică dentară</option>
            <option value="salon-beauty">Salon beauty</option>
            <option value="restaurant">Restaurant</option>
            <option value="service-auto">Service auto</option>
            <option value="altele">Altele</option>
          </select>
        </div>
      </div>

      {/* Row 2: Apeluri */}
      <div>
        <label htmlFor="apeluri" className={labelClass}>
          Număr estimat de apeluri / lună
        </label>
        <select
          id="apeluri"
          name="apeluri"
          value={form.apeluri}
          onChange={handleChange}
          required
          className={inputClass}
          style={{
            appearance: "none",
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1l5 5 5-5' stroke='rgba(255,255,255,0.4)' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "right 16px center",
            paddingRight: "40px",
          }}
        >
          <option value="" disabled>
            Alege intervalul
          </option>
          <option value="sub-50">Sub 50</option>
          <option value="50-100">50 – 100</option>
          <option value="100-300">100 – 300</option>
          <option value="peste-300">Peste 300</option>
        </select>
      </div>

      {/* Row 3: Module checkboxes */}
      <div>
        <p className={labelClass}>Module de interes</p>
        <div className="flex flex-wrap gap-3">
          {moduleOptions.map((mod) => {
            const checked = form.module.includes(mod);
            return (
              <button
                key={mod}
                type="button"
                onClick={() => handleCheckbox(mod)}
                className="px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200"
                style={{
                  background: checked ? "rgba(255,255,255,0.084)" : "rgba(255,255,255,0.03)",
                  border: checked
                    ? "1px solid rgba(255,255,255,0.21)"
                    : "1px solid var(--border)",
                  color: checked ? "var(--brand-light)" : "var(--text-dim)",
                }}
              >
                {mod}
              </button>
            );
          })}
        </div>
      </div>

      {/* Row 4: Contact info */}
      <div className="grid sm:grid-cols-3 gap-5">
        <div>
          <label htmlFor="numeContact" className={labelClass}>
            Nume contact
          </label>
          <input
            id="numeContact"
            name="numeContact"
            type="text"
            placeholder="ex. Ion Popescu"
            value={form.numeContact}
            onChange={handleChange}
            required
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="telefon" className={labelClass}>
            Telefon
          </label>
          <input
            id="telefon"
            name="telefon"
            type="tel"
            placeholder="ex. 0740 000 000"
            value={form.telefon}
            onChange={handleChange}
            required
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="ex. contact@firma.ro"
            value={form.email}
            onChange={handleChange}
            required
            className={inputClass}
          />
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full sm:w-auto self-start inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-[color:var(--on-brand)] transition-all duration-300 hover:-translate-y-1"
        style={{
          background: "linear-gradient(135deg, var(--brand), var(--brand-dark))",
          boxShadow: "0 0 24px rgba(255,255,255,0.21), 0 4px 16px rgba(255,255,255,0.12)",
        }}
      >
        Trimite cererea
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path
            d="M3 8h10M9 4l4 4-4 4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </form>
  );
}
