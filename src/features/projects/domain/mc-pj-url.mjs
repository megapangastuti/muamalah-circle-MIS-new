export function mcPjU(u) {
  u = String(u || "").trim();
  if (!u) return "";
  /^[a-z][a-z0-9+.-]*:\/\//i.test(u) || (u = "https://" + u.replace(/^\/+/, ""));
  return /^https?:\/\/[^\s\/]+\.[^\s]+/i.test(u) ? u.slice(0, 800) : "";
}
