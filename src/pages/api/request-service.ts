import type { APIRoute } from "astro";
import { TURNSTILE_SECRET_KEY, RESEND_API_KEY, MAIL_FROM, MAIL_TO } from "astro:env/server";
import { services } from "@/config/services";
import { site } from "@/config/site";
import { href } from "@/i18n/routes";
import { useT } from "@/i18n";
import { readForm, validate, normalizePhone, type FieldKey, type RequestData } from "@/lib/request";
import { verifyTurnstile } from "@/lib/turnstile";
import { sendRequestEmail, type Attachment } from "@/lib/mail";

export const prerender = false;

const MIN_FILL_MS = 3000;
const MAX_BODY_BYTES = 6 * 1024 * 1024;

function wantsJson(request: Request): boolean {
  return (request.headers.get("accept") ?? "").includes("application/json");
}

function respond(
  request: Request,
  lang: "id" | "en",
  status: number,
  body: { ok: boolean; fields?: FieldKey[]; message?: string },
): Response {
  const headers = new Headers({ "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" });
  if (wantsJson(request)) {
    headers.set("Content-Type", "application/json; charset=utf-8");
    return new Response(JSON.stringify(body), { status, headers });
  }
  // No-JS fallback: bounce back to the form, the :target status block explains the result.
  const anchor = body.ok ? "request-sent" : "request-failed";
  headers.set("Location", `${href("request", lang)}#${anchor}`);
  return new Response(null, { status: 303, headers });
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BODY_BYTES) {
    return respond(request, "id", 413, { ok: false, fields: ["attachment"] });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return respond(request, "id", 400, { ok: false });
  }

  const data: RequestData = readForm(form);
  const t = useT(data.lang);

  // Honeypot and minimum fill time. Bots get a quiet success so they don't retry.
  const startedAt = Number(form.get("startedAt") ?? 0);
  const honeypot = String(form.get("website") ?? "");
  if (honeypot || (startedAt > 0 && Date.now() - startedAt < MIN_FILL_MS)) {
    return respond(request, data.lang, 200, { ok: true });
  }

  const file = form.get("attachment");
  const hasFile = file instanceof File && file.size > 0;
  const errors = validate(
    data,
    services.map((s) => s.slug),
    hasFile ? { size: file.size, type: file.type } : null,
  );
  const fields = Object.keys(errors) as FieldKey[];
  if (fields.length) {
    return respond(request, data.lang, 422, { ok: false, fields, message: t.form.errorGeneric });
  }

  // Spam protection. Required in production; skipped only during local development.
  if (TURNSTILE_SECRET_KEY) {
    const token = String(form.get("cf-turnstile-response") ?? "");
    const ip = request.headers.get("cf-connecting-ip") ?? clientAddress;
    const ok = await verifyTurnstile(TURNSTILE_SECRET_KEY, token, ip);
    if (!ok) return respond(request, data.lang, 403, { ok: false, message: t.form.errors.turnstile });
  } else if (!import.meta.env.DEV) {
    console.error("[request-service] TURNSTILE_SECRET_KEY is not configured; refusing submission.");
    return respond(request, data.lang, 503, { ok: false, message: t.form.errorGeneric });
  }

  let attachment: Attachment | null = null;
  if (hasFile) {
    const bytes = new Uint8Array(await file.arrayBuffer());
    attachment = { filename: sanitizeFilename(file.name), contentType: file.type, bytes };
  }

  const category = services.find((s) => s.slug === data.category);
  const phone = normalizePhone(data.phone);

  if (!RESEND_API_KEY) {
    if (import.meta.env.DEV) {
      console.info("[request-service] DEV mode, email not sent:", { ...data, phone });
      return respond(request, data.lang, 200, { ok: true });
    }
    console.error("[request-service] RESEND_API_KEY is not configured; cannot deliver the request.");
    return respond(request, data.lang, 503, { ok: false, message: t.form.errorGeneric });
  }

  const delivered = await sendRequestEmail({
    apiKey: RESEND_API_KEY,
    from: MAIL_FROM,
    to: MAIL_TO,
    data: { ...data, phone },
    categoryLabel: category ? `${category.name.id} / ${category.name.en}` : data.category,
    whatsappLink: `https://wa.me/${phone}`,
    siteName: site.brand,
    attachment,
  });

  if (!delivered) {
    return respond(request, data.lang, 502, { ok: false, message: t.form.errorGeneric });
  }
  return respond(request, data.lang, 200, { ok: true });
};

export const ALL: APIRoute = () =>
  new Response("Method Not Allowed", { status: 405, headers: { Allow: "POST", "Cache-Control": "no-store" } });

function sanitizeFilename(name: string): string {
  const base = name.replace(/[^\w.\-]+/g, "_").replace(/^\.+/, "").slice(-80);
  return base || "lampiran";
}
