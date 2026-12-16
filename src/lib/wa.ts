// WhatsApp straight to the chat, with no "Continue to chat" page in between (used by components/wa-direct.tsx).
/* WhatsApp straight to the chat, with no "Continue to chat" page in between: Android opens the app (the usual
   wa.me page if WhatsApp is not installed), iPhone follows the wa.me link, which iOS hands to the app, and a
   computer opens the chat in WhatsApp Web with the message typed in. Every wa.me link in the app goes this way. */
export function waTarget(href: string, ua: string, touchMac = false): { href: string; here: boolean } | null {
  let u: URL;
  try { u = new URL(href); } catch { return null; }
  if (!/^(wa\.me|api\.whatsapp\.com)$/.test(u.hostname)) return null;
  const phone = (u.hostname === "wa.me" ? u.pathname.slice(1) : u.searchParams.get("phone") ?? "").replace(/\D/g, "");
  if (!phone) return null;
  const text = u.searchParams.get("text") ?? "";
  const q = `phone=${phone}${text ? `&text=${encodeURIComponent(text)}` : ""}`;
  if (/Android/i.test(ua)) return { href: `intent://send?${q}#Intent;scheme=whatsapp;package=com.whatsapp;S.browser_fallback_url=${encodeURIComponent(u.href)};end`, here: true };
  if (/iPhone|iPad|iPod/i.test(ua) || touchMac) return { href: u.href, here: true };
  return { href: `https://web.whatsapp.com/send?${q}`, here: false };
}
