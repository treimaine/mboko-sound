"use client";

import { useState } from "react";

export function BioSubscribe() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [email, setEmail] = useState("");

  async function subscribe(e: React.FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, locale: "fr" }),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <p className="py-3 text-center font-mono text-sm text-or" role="status">
        Bienvenue dans le mouvement 🌍
      </p>
    );
  }

  return (
    <form onSubmit={subscribe} className="flex gap-2">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Ton email"
        aria-label="Ton email"
        autoComplete="email"
        className="w-full border border-creme/30 bg-transparent px-4 py-3 font-mono text-sm text-creme placeholder:text-creme/40 transition-colors focus:border-or focus:outline-none"
      />
      <button
        type="submit"
        disabled={status === "sending"}
        className="shrink-0 bg-ocre px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-noir transition-colors hover:bg-or disabled:opacity-50"
      >
        {status === "sending" ? "…" : "OK"}
      </button>
      {status === "error" && (
        <span className="sr-only" role="alert">
          Erreur, réessaie.
        </span>
      )}
    </form>
  );
}
