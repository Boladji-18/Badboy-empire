// BAD BOY - Empire Check Ban — Netlify Function
// Relaie la vérification vers TON serveur Baileys (variable d'environnement BAN_API_URL).
// Un site statique ne peut pas parler directement à WhatsApp : il faut une session WhatsApp
// active côté serveur. Sans BAN_API_URL, la fonction répond "unknown" (L'EMPIRE HÉSITE)
// au lieu d'inventer un verdict.
//
// Réponse attendue de ton serveur (JSON) :
//   { "status": "alive" | "banned" | "unknown", "global": { total, alive, banned } (optionnel) }
// Les valeurs "active"/"ok"/"not_banned" et "ban"/"blocked" sont aussi acceptées.

const HEADERS = {
  "Content-Type": "application/json",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const reply = (code, body) => ({ statusCode: code, headers: HEADERS, body: JSON.stringify(body) });

function mapStatus(raw) {
  const s = String(raw ?? "").toLowerCase();
  if (["alive", "active", "ok", "not_banned", "notbanned", "valid", "registered"].includes(s)) return "alive";
  if (["banned", "ban", "blocked", "suspended", "exiled"].includes(s)) return "banned";
  return "unknown";
}

exports.handler = async (event) => {
  if (event.httpMethod === "OPTIONS") return reply(204, {});
  if (event.httpMethod !== "POST") return reply(405, { status: "unknown", reason: "method" });

  let number = "";
  try { number = String(JSON.parse(event.body || "{}").number || "").replace(/\D/g, ""); } catch {}
  if (!/^\d{8,15}$/.test(number)) return reply(200, { status: "unknown", reason: "invalid" });

  const api = process.env.BAN_API_URL;
  if (!api) return reply(200, { status: "unknown", reason: "no_backend" });

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 12000);
  try {
    const res = await fetch(api, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.BAN_API_KEY ? { Authorization: `Bearer ${process.env.BAN_API_KEY}` } : {}),
      },
      body: JSON.stringify({ number }),
      signal: ctrl.signal,
    });
    if (res.status === 429) return reply(200, { status: "unknown", reason: "rate_limited" });
    const data = await res.json().catch(() => ({}));
    const status = mapStatus(data.status ?? (data.banned === true ? "banned" : data.banned === false ? "alive" : ""));
    return reply(200, { status, reason: data.reason || null, global: data.global || null });
  } catch (e) {
    return reply(200, { status: "unknown", reason: e.name === "AbortError" ? "timeout" : "network" });
  } finally {
    clearTimeout(timer);
  }
};
