// CareCall backend relay — Cloudflare Worker (free tier)
//
// Why this exists: the CareCall website is a static page. It cannot hold the
// Twilio Auth Token safely (anyone could read it from the page source).
// This tiny relay holds the token as a Cloudflare secret and calls Twilio
// when the website's Emergency flow fires.
//
// Secrets to set in the Cloudflare dashboard (Settings > Variables and Secrets).
// NEVER write real values in this file:
//   TWILIO_ACCOUNT_SID   (secret)
//   TWILIO_AUTH_TOKEN    (secret)
//   RELAY_KEY            (secret, optional but recommended — the website
//                         sends it as the X-Relay-Key header)
// Plain variable:
//   TWILIO_WHATSAPP_FROM = whatsapp:+14155238886   (Twilio Sandbox number)
//
// Endpoint:  POST /alert   { "to": "9876543210", "text": "🚨 ..." }
// Sends one WhatsApp message via the Twilio Sandbox and returns { ok, sid }.

const ALLOWED_ORIGIN = "https://shabu932.github.io";

function json(obj, status, cors) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "Content-Type": "application/json", ...cors },
  });
}

export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, X-Relay-Key",
    };

    if (request.method === "OPTIONS") return new Response(null, { headers: cors });

    const url = new URL(request.url);
    if (url.pathname === "/" && request.method === "GET") {
      return json({ ok: true, service: "carecall-relay" }, 200, cors);
    }
    if (url.pathname !== "/alert" || request.method !== "POST") {
      return json({ ok: false, error: "Use POST /alert" }, 404, cors);
    }

    if (env.RELAY_KEY && request.headers.get("X-Relay-Key") !== env.RELAY_KEY) {
      return json({ ok: false, error: "unauthorized" }, 401, cors);
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return json({ ok: false, error: "bad json" }, 400, cors);
    }

    // Accept 10-digit Indian numbers or full international digits.
    const digits = String(body.to || "").replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) {
      return json({ ok: false, error: "invalid 'to' number" }, 400, cors);
    }
    const to = "whatsapp:+" + (digits.length === 10 ? "91" + digits : digits);
    const text = String(
      body.text ||
        "🚨 CareCall Emergency Alert: Maa ko turant madad chahiye. Kripya abhi call karein."
    ).slice(0, 900);

    const form = new URLSearchParams({
      From: env.TWILIO_WHATSAPP_FROM || "whatsapp:+14155238886",
      To: to,
      Body: text,
    });

    const resp = await fetch(
      `https://api.twilio.com/2010-04-01/Accounts/${env.TWILIO_ACCOUNT_SID}/Messages.json`,
      {
        method: "POST",
        headers: {
          Authorization:
            "Basic " + btoa(`${env.TWILIO_ACCOUNT_SID}:${env.TWILIO_AUTH_TOKEN}`),
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: form.toString(),
      }
    );

    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      // Common trial errors: 63015 = phone never joined the Sandbox,
      // 21608 = number not verified (SMS), 20003 = bad SID/token.
      return json(
        { ok: false, error: data.message || "Twilio error", code: data.code || resp.status },
        502,
        cors
      );
    }
    return json({ ok: true, sid: data.sid, status: data.status }, 200, cors);
  },
};
