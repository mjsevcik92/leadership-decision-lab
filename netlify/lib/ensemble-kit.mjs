/* =========================================
   Small helpers for group exercises where every seat decides.
   Scenario files in netlify/lib/scenarios/ import these. They run on the
   server only, so players can't read another seat's notes or the
   feedback rules in the page code.
   ========================================= */

export function esc(text) {
  return String(text == null ? "" : text).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

// Lower-case "contains" matching, the same rule the solo exercises use.
export function has(text, phrases) {
  const lower = String(text || "").toLowerCase();
  return phrases.some(p => lower.includes(p));
}

// One feedback observation: type is "strength", "consider" or "caution".
export function obs(type, label, text) {
  return { type, label, text };
}

export function stripTags(text) {
  return String(text == null ? "" : text).replace(/<[^>]*>/g, "");
}
