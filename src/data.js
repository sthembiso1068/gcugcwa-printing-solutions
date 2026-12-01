import site from "../data/site.json";

export const defaultSite = site;

export function digitsIntl(display) {
  const digits = String(display || "").replace(/\D/g, "");
  if (!digits) return "27680887358";
  if (digits.startsWith("27")) return digits;
  if (digits.startsWith("0")) return `27${digits.slice(1)}`;
  return `27${digits}`;
}

export function phoneTel(display) {
  return `+${digitsIntl(display)}`;
}

export function whatsappLink(text, display) {
  return `https://wa.me/${digitsIntl(display)}?text=${encodeURIComponent(text)}`;
}
