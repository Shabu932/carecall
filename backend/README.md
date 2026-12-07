# CareCall Backend Relay — Real WhatsApp Alert

The website (`../index.html`) is a static GitHub Pages site. Its demo alert is
simulated. To make the Emergency alert arrive on a **real phone** over WhatsApp,
this small relay is needed: a browser page cannot hold the Twilio Auth Token
safely, so the token lives here, as a secret on a free Cloudflare Worker.

## What you need first (owner does this, ~10 minutes)

1. **Twilio free trial** — sign up at twilio.com/try-twilio (no card, ~$15 free
   credit). Verify your own phone.
2. **WhatsApp Sandbox** — Console → Messaging → Try it out → Send a WhatsApp
   message → Confirm. Note your **join code** (e.g. `join <two-words>`).
   Sandbox number is the shared `+14155238886`.
3. Share with Muse ONLY: **Account SID** and the **join code**.
   **Never paste the Auth Token in chat** — it is entered as a Cloudflare
   secret in step 5 below, or handed over through a secure step.

## Deploy the relay (Cloudflare, free, ~5 minutes)

1. Sign up at cloudflare.com (free).
2. Dashboard → **Workers & Pages** → **Create** → **Worker** → name it
   `carecall-relay` → Deploy the starter.
3. **Edit code** → delete the starter → paste all of `worker.js` → Deploy.
4. Worker → **Settings → Variables and Secrets** → add:
   - Secret `TWILIO_ACCOUNT_SID`
   - Secret `TWILIO_AUTH_TOKEN`
   - Secret `RELAY_KEY` (any long random text — the website will send it)
   - Plain text `TWILIO_WHATSAPP_FROM` = `whatsapp:+14155238886`
5. Copy the worker URL, e.g. `https://carecall-relay.<you>.workers.dev`
   and give it (plus the RELAY_KEY) to Muse to wire into the website.

## Test (do this before the hackathon)

1. From your own phone, WhatsApp `join <your code>` to `+14155238886` and wait
   for Twilio's "you have joined" reply. (Join expires in 3 days — re-join
   before the demo.)
2. Run the website's Emergency demo with your number in the Checker Test Box.
3. The alert should arrive on your WhatsApp within seconds.
   Cost on trial: ₹0 out of pocket; each alert ≈ ₹0.60 of trial credit.
   SMS is NOT used (India SMS ≈ ₹7.74/alert).

## Judge demo flow (important)

A trial Sandbox alert only reaches phones that joined first. So on stage:
**Step 0** — judge sends `join <code>` on WhatsApp to `+14155238886`
(20 seconds), then the check-in → reminder → emergency flow runs, and the
alert lands on the judge's own phone. If the judge won't join, use the
simulated phone on the page + the backup demo video, and say so honestly.

## Later (not in this phase)

Real voice **calls** to the parent (Twilio Voice + Hindi TTS) need a paid
Twilio number and a voice backend — that is the phase after the WhatsApp
alert works end to end.
