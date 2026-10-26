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

/**
 * Delivers the service request to the business inbox through the Resend HTTP API.
 * Swap this function to change provider; the endpoint only depends on its boolean result.
 */
export async function sendRequestEmail(args: SendArgs): Promise<boolean> {
  const { data } = args;
  const method = data.method === "pickup" ? "Antar jemput / Pickup & delivery" : "Datang ke workshop / Workshop visit";
  const rows: [string, string][] = [
    ["Nama", data.name],
    ["WhatsApp", `+${data.phone}`],
    ["Email", data.email || "-"],
    ["Instansi", data.company || "-"],
    ["Kategori", args.categoryLabel],
    ["Merek / model", data.brandModel],
    ["Metode", method],
    ...(data.method === "pickup" ? ([["Alamat jemput", data.pickupAddress]] as [string, string][]) : []),
    ["Bahasa halaman", data.lang.toUpperCase()],
  ];

  const text = [
    `Permintaan servis baru dari website ${args.siteName}`,
    "",
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    "Kendala:",
    data.problem,
    "",
    `Balas via WhatsApp: ${args.whatsappLink}`,
  ].join("\n");

  const html = `<!doctype html><html><body style="font-family:Arial,sans-serif;color:#14152b;line-height:1.5">
<h2 style="margin:0 0 12px;color:#212161">Permintaan servis baru</h2>
<table cellpadding="6" style="border-collapse:collapse">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="color:#5f6378;vertical-align:top">${escapeHtml(k)}</td><td><strong>${escapeHtml(v).replace(/\n/g, "<br>")}</strong></td></tr>`,
    )
    .join("")}</table>
<h3 style="margin:18px 0 6px">Kendala</h3>
<p style="white-space:pre-wrap;margin:0">${escapeHtml(data.problem)}</p>
<p style="margin-top:20px"><a href="${escapeHtml(args.whatsappLink)}" style="background:#23843a;color:#fff;padding:10px 16px;border-radius:6px;text-decoration:none">Balas via WhatsApp</a></p>
</body></html>`;

  const payload: Record<string, unknown> = {
    from: args.from,
    to: [args.to],
    subject: `[Servis] ${data.brandModel} · ${data.name}`,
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
