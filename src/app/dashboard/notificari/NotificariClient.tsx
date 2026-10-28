"use client";

import { useState, useTransition } from "react";
import { EmptyState } from "@/components/dashboard/EmptyState";
import { relative } from "@/lib/dashboard/format";
import { Toast } from "../contact-modal";
import { markAllSeen, markSeen } from "./actions";

export type Notification = {
  id: string;
  kind: "programare" | "anulare" | "escaladare" | "recenzie" | "sistem";
  title: string;
  message: string;
  createdAt: string;
  seen: boolean;
};

const KIND: Record<Notification["kind"], { bg: string; color: string }> = {
  programare: { bg: "rgba(34,197,94,0.1)", color: "#22c55e" },
  anulare: { bg: "rgba(248,113,113,0.1)", color: "#f87171" },
  escaladare: { bg: "rgba(245,158,11,0.1)", color: "#f59e0b" },
  recenzie: { bg: "rgba(245,158,11,0.1)", color: "#f59e0b" },
  sistem: { bg: "rgba(129,140,248,0.1)", color: "#818cf8" },
};

export function NotificariClient({
  notifications,
  timezone,
}: {
  notifications: Notification[];
  timezone: string;
}) {
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const [toast, setToast] = useState("");
  const [, startTransition] = useTransition();

  const filtered = filter === "unread" ? notifications.filter((n) => !n.seen) : notifications;
  const unread = notifications.filter((n) => !n.seen).length;

  const show = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(""), 2500);
  };

  return (
    <div className="max-w-[1000px] mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-white">
            Notificări
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--text-dim)" }}>
            Ce s-a întâmplat, în ordinea în care s-a întâmplat.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex gap-1 p-1 rounded-lg" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
            {([["all", "Toate"], ["unread", `Necitite${unread ? ` (${unread})` : ""}`]] as const).map(([val, label]) => (
              <button
                key={val}
                onClick={() => setFilter(val)}
                className="px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200"
                style={{
                  background: filter === val ? "rgba(255,255,255,0.09)" : "transparent",
                  color: filter === val ? "var(--brand-light)" : "var(--text-dim)",
                }}
              >
                {label}
              </button>
            ))}
          </div>
          {unread > 0 ? (
            <button
              onClick={() =>
                startTransition(async () => {
                  const result = await markAllSeen();
                  show(result.ok ? "Marcate ca citite" : "Nu am putut salva");
                })
              }
              className="text-xs px-3 py-1.5 rounded-lg font-medium"
              style={{ background: "rgba(255,255,255,0.05)", color: "var(--text-dim)" }}
            >
              Marchează tot ca citit
            </button>
          ) : null}
        </div>
      </div>

      <div className="rounded-xl overflow-hidden" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
        {filtered.length === 0 ? (
          <EmptyState
            title={notifications.length === 0 ? "Nicio notificare" : "Ai citit tot"}
            hint={
              notifications.length === 0
                ? "Aici ajung programările noi, anulările și momentele în care un client cere să vorbească cu cineva."
                : "Nu a mai rămas nimic necitit."
            }
          />
        ) : (
          <div className="divide-y" style={{ borderColor: "var(--border)" }}>
            {filtered.map((n) => {
              const style = KIND[n.kind];
              return (
                <div
                  key={n.id}
                  className="px-5 py-4 flex items-start gap-4"
                  style={{ background: n.seen ? "transparent" : "rgba(255,255,255,0.024)" }}
                >
                  <span
                    className="w-8 h-8 rounded-lg shrink-0 mt-0.5"
                    style={{ background: style.bg, border: `1px solid ${style.color}22` }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-white">{n.title}</p>
                      {n.seen ? null : (
                        <span className="w-2 h-2 rounded-full shrink-0" style={{ background: "var(--brand)" }} />
                      )}
                    </div>
                    {n.message ? (
                      <p className="text-xs mt-0.5" style={{ color: "var(--text-dim)" }}>{n.message}</p>
                    ) : null}
                    <p className="text-[11px] mt-1" style={{ color: "var(--text-xdim)" }}>
                      {relative(n.createdAt, timezone)}
                    </p>
                  </div>
                  {n.seen ? null : (
                    <button
                      onClick={() =>
                        startTransition(async () => {
                          await markSeen(n.id);
                        })
                      }
                      className="text-xs px-2.5 py-1 rounded-lg shrink-0"
                      style={{ color: "var(--text-dim)" }}
                    >
                      Am citit
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <Toast message={toast} visible={!!toast} />
    </div>
  );
}
