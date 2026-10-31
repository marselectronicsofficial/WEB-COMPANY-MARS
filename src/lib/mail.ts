import type { RequestData } from "./request";

export interface Attachment {
  filename: string;
  contentType: string;
  bytes: Uint8Array;
}

interface SendArgs {
  apiKey: string;
  from: string;
  to: string;
  data: RequestData;
  categoryLabel: string;
  whatsappLink: string;
  siteName: string;
  attachment: Attachment | null;
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function toBase64(bytes: Uint8Array): string {
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

const LOGO_URL = "https://marselectronics.co.id/brand/logo-horizontal-dark.png";
const C = { navy: "#212161", ink: "#14152b", muted: "#5f6378", line: "#e6e8f0", bg: "#f2f3f8", soft: "#f6f7fb", wa: "#1f8a3b" };

/** A short, human-friendly reference: MRS-YYMMDD-XXXX (date in WIB). */
function requestId(now = new Date()): string {
  const wib = new Date(now.getTime() + 7 * 3600 * 1000);
  const d = wib.toISOString().slice(2, 10).replace(/-/g, "");
  const abc = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const r = crypto.getRandomValues(new Uint8Array(4));
  return `MRS-${d}-${Array.from(r, (n) => abc[n % abc.length]).join("")}`;
}
function wibTime(now = new Date()): string {
  return new Intl.DateTimeFormat("id-ID", { timeZone: "Asia/Jakarta", dateStyle: "full", timeStyle: "short" }).format(now) + " WIB";
}
const btn = (href: string, label: string, bg: string, fg = "#ffffff", border = bg) =>
  `<a href="${escapeHtml(href)}" style="display:inline-block;background:${bg};color:${fg};border:1px solid ${border};padding:11px 18px;border-radius:999px;font-weight:700;font-size:14px;text-decoration:none;margin:0 8px 8px 0">${label}</a>`;
const chip = (label: string) =>
  `<span style="display:inline-block;background:#eef0fb;color:${C.navy};padding:5px 11px;border-radius:999px;font-size:12px;font-weight:700;margin:0 6px 6px 0">${escapeHtml(label)}</span>`;
const row = (k: string, v: string) =>
  `<tr><td style="padding:9px 0;border-bottom:1px solid ${C.line};color:${C.muted};font-size:13px;width:38%;vertical-align:top">${escapeHtml(k)}</td><td style="padding:9px 0;border-bottom:1px solid ${C.line};color:${C.ink};font-size:14px;font-weight:700;vertical-align:top">${escapeHtml(v).replace(/\n/g, "<br>")}</td></tr>`;
const section = (title: string, body: string) =>
  `<tr><td style="padding:22px 28px 0"><div style="font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:${C.muted};font-weight:700;margin:0 0 8px">${title}</div>${body}</td></tr>`;

/**
 * Delivers the service request to the business inbox through the Resend HTTP API.
 * Swap this function to change provider; the endpoint only depends on its boolean result.
 */
export async function sendRequestEmail(args: SendArgs): Promise<boolean> {
  const { data } = args;
  const id = requestId();
  const when = wibTime();
  const pickup = data.method === "pickup";
  const method = pickup ? "Antar jemput" : "Datang ke workshop";
  const category = args.categoryLabel.split(" / ")[0];
  const phone = `+${data.phone}`;

  const text = [
    `Permintaan servis baru (${id})`,
    when,
    "",
    `Nama: ${data.name}`,
    `WhatsApp: ${phone}`,
    `Email: ${data.email || "-"}`,
    `Instansi: ${data.company || "-"}`,
    `Kategori: ${category}`,
    `Merek / model: ${data.brandModel}`,
    `Metode: ${method}`,
    ...(pickup ? [`Alamat jemput: ${data.pickupAddress}`] : []),
    ...(args.attachment ? [`Foto terlampir: ${args.attachment.filename}`] : []),
    "",
    "Kendala:",
    data.problem,
    "",
    `Balas via WhatsApp: ${args.whatsappLink}`,
    "",
    `Dikirim otomatis dari formulir ${args.siteName} (halaman ${data.lang.toUpperCase()}).`,
  ].join("\n");

  const contactBtns =
    btn(args.whatsappLink, "Balas via WhatsApp", C.wa) +
    btn(`tel:${phone}`, "Telepon", "#ffffff", C.navy, "#c9cce0") +
    (data.email ? btn(`mailto:${data.email}?subject=${encodeURIComponent(`Servis ${data.brandModel} (${id})`)}`, "Kirim email", "#ffffff", C.navy, "#c9cce0") : "");

  const html = `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>Permintaan servis ${escapeHtml(id)}</title></head>
<body style="margin:0;padding:0;background:${C.bg};font-family:Arial,Helvetica,sans-serif;color:${C.ink};line-height:1.5">
<div style="display:none;max-height:0;overflow:hidden">${escapeHtml(`${category}, ${data.brandModel}: ${data.problem.slice(0, 90)}`)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.bg}"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid ${C.line}">
  <tr><td style="padding:20px 28px;border-bottom:1px solid ${C.line}">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
      <td><img src="${LOGO_URL}" width="150" alt="Mars Electronics" style="display:block;border:0;height:auto"></td>
      <td align="right" style="font-size:12px;color:${C.muted}">Formulir website</td>
    </tr></table>
  </td></tr>
  <tr><td style="font-size:0;line-height:0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>${["#04abf9", "#3cb34b", "#f39616", "#e1286f"].map((c) => `<td width="25%" style="height:4px;background:${c};font-size:0;line-height:0">&nbsp;</td>`).join("")}</tr></table></td></tr>
  <tr><td style="background:${C.navy};padding:26px 28px">
    <div style="font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#9fd9ff;font-weight:700">Permintaan servis baru</div>
    <div style="font-size:24px;font-weight:700;color:#ffffff;margin:6px 0 4px">${escapeHtml(data.brandModel)}</div>
    <div style="font-size:13px;color:#c9cbe8">${escapeHtml(id)} &middot; ${escapeHtml(when)}</div>
  </td></tr>
  <tr><td style="padding:20px 28px 0">${chip(category)}${chip(method)}${data.company ? chip(data.company) : ""}${args.attachment ? chip("Ada foto") : ""}</td></tr>
  ${section("Kendala", `<div style="background:${C.soft};border-radius:12px;padding:14px 16px;font-size:15px;white-space:pre-wrap">${escapeHtml(data.problem)}</div>`)}
  ${section("Pelanggan", `<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${row("Nama", data.name)}${row("WhatsApp", phone)}${row("Email", data.email || "-")}${row("Instansi", data.company || "-")}</table>`)}
  ${section("Perangkat", `<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${row("Kategori", category)}${row("Merek / model", data.brandModel)}${row("Metode", method)}${pickup ? row("Alamat jemput", data.pickupAddress) : ""}${args.attachment ? row("Foto", args.attachment.filename) : ""}</table>`)}
  <tr><td style="padding:22px 28px 6px">${contactBtns}</td></tr>
  <tr><td style="padding:0 28px 24px;font-size:13px;color:${C.muted}">Hubungi pelanggan pada jam operasional, jelaskan estimasi setelah perangkat dicek, dan tulis masa garansi di tanda terima.</td></tr>
  <tr><td style="padding:16px 28px;background:${C.soft};border-top:1px solid ${C.line};font-size:12px;color:${C.muted}">Dikirim otomatis dari formulir <a href="https://marselectronics.co.id/permintaan-servis/" style="color:${C.navy}">marselectronics.co.id</a> (halaman ${data.lang.toUpperCase()}). Balas email ini untuk langsung menjawab pelanggan${data.email ? "" : " (pelanggan tidak mengisi email, jadi gunakan WhatsApp)"}.</td></tr>
</table>
</td></tr></table>
</body></html>`;

  const payload: Record<string, unknown> = {
    from: args.from,
    to: [args.to],
    subject: `[Servis ${id}] ${category} · ${data.brandModel} · ${data.name}`,
    text,
    html,
    ...(data.email ? { reply_to: data.email } : {}),
  };
  if (args.attachment) {
    payload.attachments = [{ filename: args.attachment.filename, content: toBase64(args.attachment.bytes) }];
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${args.apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      console.error("[mail] Resend rejected the message", res.status, await res.text().catch(() => ""));
      return false;
    }
    return true;
  } catch (err) {
    console.error("[mail] Resend request failed", err);
    return false;
  }
}
