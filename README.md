# CareCall — Buzurg Maa-Baap ke liye sirf Awaaz wala Saathi

**CareCall** is a voice-only companion for elderly parents. It works over a simple
phone call — no app, no smartphone, no typing needed from the parent.

## Problem

Many elderly parents live alone. Their children worry every day: Did Maa take her
medicine? Is she okay? Is anyone checking in on her? Apps don't help — many elderly
parents can't or won't use smartphones.

## Solution — sirf awaaz

CareCall calls the parent and simply *talks* to her, in Hindi:

1. **Daily check-in call** — a friendly Hindi conversation every day ("Namaste Maa,
   kaisi hain aap?"), with a summary sent to the family.
2. **Medicine reminder** — reminds her about her BP/sugar medicines on time, and
   handles "baad me khaungi" with a polite snooze and a re-check.
3. **Emergency-word alert** — if she says she has fallen or calls for help, CareCall
   confirms once ("Kya main Rohit ko turant bulaun?") and then instantly alerts the
   family. If she doesn't answer at all, the family is alerted automatically.

## Website

`index.html` is the complete CareCall website — home, problem, how it works,
features, pricing, FAQ, family setup, and the full working live demo below.
`demo.html` keeps the original standalone prototype page.

The live demo includes:

- Simulated Hindi voice call (check-in, medicine reminder, emergency)
- Live family dashboard
- Family-phone mockup with a WhatsApp-style summary and a ringing emergency call
- Checker Test Box — enter any 10-digit number to test the alert flow

Open `index.html` in Chrome and allow the microphone to try the voice demo.
Note: the alerts in this prototype are simulated on the page. The real-alert plan
(Twilio WhatsApp) is documented in `docs/CareCall-Twilio-Real-Alert-Setup.md`.

## Docs

- `docs/CareCall-Hackathon-Full-Pack.md` — 3-minute pitch, 3-feature MVP, free tech
  stack, team plan, timeline and judge Q&A
- `docs/CareCall-7-Slides.md` — 7-slide pitch deck draft with speaker notes
- `docs/CareCall-Twilio-Real-Alert-Setup.md` — how to wire up real WhatsApp/SMS
  alerts with Twilio (free trial covers the hackathon demo)

## Business idea

Rs. 299/month per family — less than one pizza — for daily peace of mind.

## Status

Hackathon prototype. Demo build only; no real calls or messages are sent by this
code yet.
