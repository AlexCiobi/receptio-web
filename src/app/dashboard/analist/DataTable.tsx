"use client";

import { useMemo, useState } from "react";
import type { Cell, TableItem } from "./types";

/** Rows shown before "Arată toate". */
const FIRST_ROWS = 25;

const ISO = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2}(\.\d+)?)?([+-]\d{2}:\d{2}|Z)?)?$/;

/** Columns the owner never needs to read: internal ids. */
function hidden(column: string): boolean {
  return column === "id" || column.endsWith("_id");
}

function label(column: string): string {
  const words = column.replace(/_/g, " ").trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

function show(value: Cell, timezone: string): string {
  if (value === null || value === undefined) return "-";
  if (typeof value === "boolean") return value ? "da" : "nu";
  if (typeof value === "number") return value.toLocaleString("ro-RO", { maximumFractionDigits: 2 });
  if (typeof value === "string" && ISO.test(value)) {
    // With an offset it is a moment, shown in the firm's time; without one it
    // is already a local wall-clock time (SQL `AT TIME ZONE`), shown as written.
    const withTime = value.length > 10;
    const zoned = /([+-]\d{2}:\d{2}|Z)$/.test(value);
    const date = new Date(!withTime ? `${value}T12:00:00Z` : zoned ? value : `${value}Z`);
    if (!Number.isNaN(date.getTime())) {
      return new Intl.DateTimeFormat("ro-RO", {
        day: "numeric",
        month: "short",
        year: "numeric",
        ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
        timeZone: withTime && zoned ? timezone : "UTC",
      }).format(date);
    }
  }
  if (Array.isArray(value)) return value.map((v) => show(v, timezone)).join(", ");
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

function compare(a: Cell, b: Cell): number {
  if (a === null || a === undefined) return 1;
  if (b === null || b === undefined) return -1;
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a).localeCompare(String(b), "ro");
}

/** CSV the way Romanian Excel opens it: `;` between fields, decimal comma, BOM for diacritics. */
function csv(columns: string[], rows: Cell[][], timezone: string): string {
  const visible = columns.map((c, i) => [c, i] as const).filter(([c]) => !hidden(c));
  const field = (v: Cell) => {
    const text = typeof v === "number" ? String(v).replace(".", ",") : show(v, timezone) === "-" ? "" : show(v, timezone);
    return /[;"\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  };
  const lines = [
    visible.map(([c]) => field(label(c))).join(";"),
    ...rows.map((r) => visible.map(([, i]) => field(r[i])).join(";")),
  ];
  return "﻿" + lines.join("\r\n");
}

export function DataTable({ table, timezone }: { table: TableItem; timezone: string }) {
  const [sort, setSort] = useState<{ index: number; desc: boolean } | null>(null);
  const [all, setAll] = useState(false);

  const visible = table.columns.map((c, i) => [c, i] as const).filter(([c]) => !hidden(c));
  const rows = useMemo(() => {
    if (!sort) return table.rows;
    const sorted = [...table.rows].sort((a, b) => compare(a[sort.index], b[sort.index]));
    return sort.desc ? sorted.reverse() : sorted;
  }, [table.rows, sort]);
  const shown = all ? rows : rows.slice(0, FIRST_ROWS);

  function download() {
    const blob = new Blob([csv(table.columns, rows, timezone)], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${table.title.replace(/[^\p{L}\p{N}]+/gu, "_").slice(0, 60) || "tabel"}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <figure className="my-4 rounded-xl overflow-hidden" style={{ border: "1px solid var(--border)", background: "rgba(255,255,255,0.03)" }}>
      <figcaption className="px-4 pt-3 pb-2">
        <p className="text-sm font-semibold text-white">{table.title}</p>
        {table.note ? <p className="text-xs mt-0.5" style={{ color: "var(--text-dim)" }}>{table.note}</p> : null}
      </figcaption>
      <div className="overflow-x-auto max-h-[480px] overflow-y-auto">
        <table className="w-full text-[13px] border-collapse">
          <thead className="sticky top-0" style={{ background: "#231a52" }}>
            <tr>
              {visible.map(([c, i]) => (
                <th
                  key={c}
                  onClick={() => setSort((s) => (s?.index === i ? { index: i, desc: !s.desc } : { index: i, desc: false }))}
                  className="text-left font-medium px-3 py-2 whitespace-nowrap cursor-pointer select-none"
                  style={{ color: "var(--text-dim)", borderBottom: "1px solid var(--border)" }}
                  title="Sortează"
                >
                  {label(c)}
                  {sort?.index === i ? (sort.desc ? " ↓" : " ↑") : ""}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {shown.map((r, k) => (
              <tr key={k} className="hover:bg-[rgba(167,139,250,0.06)]">
                {visible.map(([c, i]) => (
                  <td
                    key={c}
                    className={`px-3 py-1.5 align-top ${typeof r[i] === "number" ? "text-right tabular-nums whitespace-nowrap" : ""}`}
                    style={{ color: "var(--text)", borderBottom: "1px solid rgba(167,139,250,0.07)" }}
                  >
                    {show(r[i], timezone)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs" style={{ color: "var(--text-xdim)", borderTop: "1px solid var(--border)" }}>
        <span>
          {table.row_count} {table.row_count === 1 ? "rând" : "rânduri"} · set „{table.title}”
          {table.truncated ? " · primele 1.000" : ""}
        </span>
        <span className="flex items-center gap-3">
          {rows.length > FIRST_ROWS ? (
            <button onClick={() => setAll((v) => !v)} className="hover:text-white transition-colors">
              {all ? "Arată mai puține" : `Arată toate (${rows.length})`}
            </button>
          ) : null}
          <button onClick={download} className="hover:text-white transition-colors" title="Descarcă pentru Excel">
            ⤓ CSV
          </button>
        </span>
      </div>
    </figure>
  );
}
