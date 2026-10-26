/**
 * Service request validation, shared by the browser and the Worker endpoint.
 * Dependency-free so it adds almost nothing to the client bundle.
 */

export const LIMITS = {
  name: 80,
  phone: 20,
  email: 120,
  company: 120,
  brandModel: 120,
  problem: 2000,
  pickupAddress: 400,
  attachmentBytes: 5 * 1024 * 1024,
} as const;

export const ATTACHMENT_TYPES = ["image/jpeg", "image/png", "image/webp", "application/pdf"] as const;
export const METHODS = ["workshop", "pickup"] as const;

export type Method = (typeof METHODS)[number];
export type FieldKey =
  | "name"
  | "phone"
  | "email"
  | "category"
  | "brandModel"
  | "problem"
  | "method"
  | "pickupAddress"
  | "attachment"
  | "consent";

export interface RequestData {
  name: string;
  phone: string;
  email: string;
  company: string;
  category: string;
  brandModel: string;
  problem: string;
  method: Method | "";
  pickupAddress: string;
  consent: boolean;
  lang: "id" | "en";
}

export interface AttachmentInfo {
  size: number;
  type: string;
}

/** Collapse whitespace and strip control characters. */
export function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/\r\n?/g, "\n")
    .trim()
    .slice(0, max);
}

/** Normalise an Indonesian phone number to 62xxxxxxxxxx. Returns "" if invalid. */
export function normalizePhone(raw: string): string {
  let digits = raw.replace(/[^\d+]/g, "");
  if (digits.startsWith("+")) digits = digits.slice(1);
  digits = digits.replace(/\D/g, "");
  if (digits.startsWith("0")) digits = "62" + digits.slice(1);
  if (digits.startsWith("8")) digits = "62" + digits;
  return /^\d{9,15}$/.test(digits) ? digits : "";
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validate(
  data: RequestData,
  categories: readonly string[],
  attachment?: AttachmentInfo | null,
): Partial<Record<FieldKey, true>> {
  const errors: Partial<Record<FieldKey, true>> = {};
  if (data.name.length < 2) errors.name = true;
  if (!normalizePhone(data.phone)) errors.phone = true;
  if (data.email && !EMAIL_RE.test(data.email)) errors.email = true;
  if (!categories.includes(data.category)) errors.category = true;
  if (data.brandModel.length < 2) errors.brandModel = true;
  if (data.problem.length < 10) errors.problem = true;
  if (!METHODS.includes(data.method as Method)) errors.method = true;
  if (data.method === "pickup" && data.pickupAddress.length < 10) errors.pickupAddress = true;
  if (!data.consent) errors.consent = true;
  if (attachment && attachment.size > 0) {
    const okType = (ATTACHMENT_TYPES as readonly string[]).includes(attachment.type);
    if (!okType || attachment.size > LIMITS.attachmentBytes) errors.attachment = true;
  }
  return errors;
}

export function readForm(form: FormData): RequestData {
  const method = clean(form.get("method"), 20);
  const lang = form.get("lang") === "en" ? "en" : "id";
  return {
    name: clean(form.get("name"), LIMITS.name),
    phone: clean(form.get("phone"), LIMITS.phone),
    email: clean(form.get("email"), LIMITS.email),
    company: clean(form.get("company"), LIMITS.company),
    category: clean(form.get("category"), 40),
    brandModel: clean(form.get("brandModel"), LIMITS.brandModel),
    problem: clean(form.get("problem"), LIMITS.problem),
    method: (METHODS as readonly string[]).includes(method) ? (method as Method) : "",
    pickupAddress: clean(form.get("pickupAddress"), LIMITS.pickupAddress),
    consent: form.get("consent") === "on" || form.get("consent") === "true",
    lang,
  };
}
