"use client";

import { useState } from "react";
import { Reveal } from "./reveal";
import { Input, Button, Section, Container } from "./ui";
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
    <Section id="join" tone="bordered" spacing="tight">
      <Reveal>
        <Container className="text-center">
          <h2 className="font-display text-3xl font-black md:text-4xl">
            {dict.newsletter.title}
          </h2>
          <p className="mt-4 italic text-creme/80">{dict.newsletter.text}</p>
          {status === "done" ? (
            <p className="mt-8 font-mono text-sm text-or" role="status">
              {dict.newsletter.success}
            </p>
          ) : (
            <form onSubmit={subscribe} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={dict.newsletter.placeholder}
                aria-label={dict.newsletter.placeholder}
                autoComplete="email"
              />
              <Button type="submit" disabled={status === "sending"} className="shrink-0">
                {status === "sending" ? dict.newsletter.sending : dict.newsletter.cta}
              </Button>
            </form>
          )}
          {status === "error" && (
            <p className="mt-4 font-mono text-xs text-terra" role="alert">
              {dict.newsletter.error}
            </p>
          )}
          <p className="mt-4 ds-label tracking-wide text-creme/40">
            {dict.newsletter.legal}
          </p>
        </Container>
      </Reveal>
    </Section>
  );
}
