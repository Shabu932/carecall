# CareCall — Twilio Real WhatsApp Alert: Setup Guide (Trial)

Prepared 2026-12-06 evening, for the hackathon demo. Read this before creating the Twilio account — one trial limit changes how the judge demo must run.

## The one thing to fix in the plan

The user wants: judge enters their REAL number, and 20 seconds later the emergency alert arrives instantly on that phone.

On a Twilio **trial** account that does NOT work with a fresh, unprepared number:

- **WhatsApp Sandbox:** Twilio only sends to people who have **already joined your Sandbox** — by sending `join <your sandbox code>` on WhatsApp to the shared Sandbox number `+14155238886`. Anyone else fails (Twilio Error 63015). The join lasts **3 days**, then they must re-join.
- **SMS on trial:** Twilio only sends SMS to numbers already added as **Verified Caller IDs** and confirmed by OTP in the Console. A random number entered on stage will fail (Error 21608).
- **Trial WhatsApp allowance:** 100 WhatsApp messages in the trial free units; Sandbox sends at most 1 message every 3 seconds.
- **Cost (verified):** trial credit is ~$15 / $15.15, no card needed to start. WhatsApp to India, utility message: Twilio $0.005 + Meta $0.0014 = **$0.0064 (~₹0.60)** per alert. SMS to India: **$0.0832 (~₹7.74)** per segment — so use WhatsApp only for the demo.

Sources checked 2026-12-06: Twilio WhatsApp Sandbox docs (https://www.twilio.com/docs/whatsapp/sandbox), Twilio Free Trial Restrictions (https://support.twilio.com/hc/en-us/articles/360036052753-Free-Trial-Account-Restrictions-and-Limitations), and Twilio WhatsApp pricing summaries for India, Oct–Nov 2026.

**So the judge demo still works — but the join/verify step must happen BEFORE the emergency moment, not during it.** Add it as Step 0 of the demo (20 seconds, at the start, when the judge first sees the prototype).

## Step-by-step (about 5–10 minutes)

### 1. Create the trial account
1. Go to Twilio and sign up for the free trial (twilio.com/try-twilio).
2. Verify **your own** phone by SMS when asked. No credit card is needed for the trial.
3. Note the **Account SID** shown on the Console dashboard. You will share this with Muse later.

### 2. Activate the WhatsApp Sandbox
1. In the Console go to **Messaging > Try it out > Send a WhatsApp message**.
2. Acknowledge the Sandbox terms and click Confirm/Continue.
3. Copy down these three things:
   - Sandbox number: `+14155238886` (shared Twilio number)
   - Your unique **join code**, e.g. `join <two-words>` — it is different for every account
   - The QR code on that page (same join, by scanning)

### 3. Join the Sandbox — every phone that must receive an alert
Do this for your own phone first, then for the judge's phone **before the pitch starts**:
1. On that phone, open WhatsApp and send the join message (`join <your code>`) to `+14155238886` — or scan the QR code.
2. Wait for Twilio's confirmation reply ("you have joined"). That opens a 24-hour window in which free-form messages can be sent.
3. **Do it again if more than 3 days have passed** — the session expires after 3 days.

Do NOT use SMS for the judge demo unless you also do this extra step in advance: Console > **Phone Numbers > Manage > Verified Caller IDs** > add the judge's number, enter the OTP they receive. SMS is slower to set up and ~13x the cost, so WhatsApp Sandbox is the recommended route.

### 4. What to give Muse to wire the prototype
Give Muse ONLY these three things:
- Account SID
- Sandbox From number (`whatsapp:+14155238886`)
- Your Sandbox join code (so the demo script can show it)

**Never paste the Auth Token in chat.** Muse will take it through a secure credential step when the wiring is built. The token must never go into the static prototype page itself — a browser page cannot hold it safely. The wiring needs a small backend relay (serverless function / tiny server) that holds the token and calls Twilio when the Emergency button is pressed. That is the build step after the account exists.

### 5. Test before the hackathon (do not skip)
1. Join the Sandbox from your own phone (Step 3).
2. Ask Muse to send one test emergency alert to your joined number.
3. Check it arrives on WhatsApp within seconds, and check Console > **Monitor > Messaging** logs if it does not.
4. If it fails, the usual causes are: phone never joined, join expired (>3 days), or the number was typed without country code (+91 for India).

## Revised judge demo flow (for Slide 5)

1. **Step 0 — before the pitch (20 sec):** Judge scans the QR / sends `join <code>` to `+14155238886` on WhatsApp. Show the join code big on screen.
2. Check-in call flow as before.
3. Medicine reminder flow as before.
4. **Emergency demo:** "Main gir gayi" → confirm "Haan, bula do" → alert arrives **in seconds on the judge's own phone** via WhatsApp, because they already joined.
5. If the judge refuses to join, fall back honestly: show the simulated phone in the prototype + the backup demo video (per the CareCall pack's golden rule — never claim a simulated alert was real).

## Cost recap (already told to the user on 2026-12-06)
- Demo on trial: **₹0 out of pocket** (trial credit covers it; ~₹0.60 per WhatsApp alert).
- 100 demo alerts ≈ ₹60 of credit — well inside the ~$15 trial.
- Paid later (only if you upgrade): ~$1.15/month (~₹107) for a number, first recharge usually ~$20, then ~₹0.60 per alert. SMS would be ~₹7.74 per alert — avoid it.

## Still open / not yet done
- Twilio account not yet created (user said "account bana ke dunga").
- No backend relay built yet — it can only be built once the Account SID + Sandbox code exist and the Auth Token is supplied securely.
- Team name, hackathon name and a Dadi photo are still needed for the 7-slide deck (asked earlier, not yet supplied).
