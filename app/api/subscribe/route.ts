import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const locale = body?.locale === "en" ? "en" : "fr";

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: "invalid_email" }, { status: 400 });
  }

  const apiKey = process.env.BREVO_API_KEY;
  const listId = Number(process.env.BREVO_LIST_ID ?? 0);

  if (!apiKey) {
    console.warn("[newsletter] BREVO_API_KEY manquant — contact non enregistré:", email);
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const res = await fetch("https://api.brevo.com/v3/contacts", {
    method: "POST",
    headers: {
      "api-key": apiKey,
      "Content-Type": "application/json",
      accept: "application/json",
    },
    body: JSON.stringify({
      email,
      updateEnabled: true,
      ...(listId ? { listIds: [listId] } : {}),
      attributes: { LOCALE: locale, SOURCE: "site" },
    }),
  });

  if (res.ok) return NextResponse.json({ ok: true });

  const data = await res.json().catch(() => null);
  if (data?.code === "duplicate_parameter") return NextResponse.json({ ok: true });

  console.error("[newsletter] Brevo error", res.status, data);
  return NextResponse.json({ ok: false, error: "brevo_error" }, { status: 502 });
}
