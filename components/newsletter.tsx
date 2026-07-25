"use client";

import { useState } from "react";
import { Reveal } from "./reveal";
import { Input, Button, PosterSection, TickerBand } from "./ui";
import type { Dictionary, Locale } from "@/lib/i18n";

type Status = "idle" | "sending" | "done" | "error";

export function Newsletter({ dict, locale = "fr" }: { dict: Dictionary; locale?: Locale }) {
  const [status, setStatus] = useState<Status>("idle");
  const [email, setEmail] = useState("");

  async function subscribe(e: React.FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, locale }),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <PosterSection
      id="join"
      tone="signal"
      spacing="tight"
      ghost="Join"
    >
      <Reveal variant="clip" className="relative z-10">
        <div className="grid gap-14 lg:grid-cols-[1.15fr_.85fr] lg:items-end">
          <div>
            <p className="mb-4 font-mono text-[9px] uppercase tracking-[0.28em]">
              05 / Mboko Sound
            </p>
            <h2 className="max-w-[9ch] font-display text-[clamp(5rem,13vw,13rem)] uppercase leading-[0.73] tracking-[-0.055em]">
              {dict.newsletter.title}
            </h2>
            <p className="mt-8 max-w-xl font-editorial text-lg italic text-creme/90">
              {dict.newsletter.text}
            </p>
          </div>
          <div className="border-t-2 border-creme pt-7">
          {status === "done" ? (
            <p className="font-display text-5xl uppercase leading-none" role="status">
              {dict.newsletter.success}
            </p>
          ) : (
            <form onSubmit={subscribe} className="flex flex-col gap-5">
              <Input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={dict.newsletter.placeholder}
                aria-label={dict.newsletter.placeholder}
                autoComplete="email"
                className="border-creme text-creme placeholder:text-creme/55 focus:border-creme"
              />
              <Button
                type="submit"
                disabled={status === "sending"}
                variant="ghost"
                size="lg"
                className="w-full border-creme text-creme hover:bg-creme hover:text-noir"
              >
                {status === "sending" ? dict.newsletter.sending : dict.newsletter.cta}
                <span aria-hidden="true">→</span>
              </Button>
            </form>
          )}
          {status === "error" && (
            <p className="mt-4 font-mono text-xs text-creme" role="alert">
              {dict.newsletter.error}
            </p>
          )}
          <p className="mt-4 ds-label tracking-wide text-creme/65">
            {dict.newsletter.legal}
          </p>
          </div>
        </div>
      </Reveal>
      <div className="-mx-gutter mt-16 rotate-[-1.5deg]">
        <TickerBand items={dict.marquee} tone="paper" />
      </div>
    </PosterSection>
  );
}
