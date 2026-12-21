# Northway Dental Clinic — Requirements

## Identity & scope
- Build a **new, separate managed website** for **Northway Dental Clinic**; do not modify the existing Lumi Dental Clinic site.
- Location: Mpika, Muchinga Province, Zambia.
- Address: Plot No 1415, Off St Andrews Road (Location Area, behind New Zambeef), Great N Rd, Mpika 10101, Zambia.
- Visual identity: warm, confident, community-oriented, and professional; distinct from Lumi.

## Contact
- Primary phone / WhatsApp: `+260 97 291 2208` (`260972912208` for WhatsApp URL).
- Secondary WhatsApp: `+260 96 211 4705` (`260962114705` for WhatsApp URL).
- Email: `info@nw-dental.com`.
- Facebook label: Northway Dental Clinic.
- Google Maps: `https://share.google/6sgbxnQqjgSEWhmcE`.

## Clinic information
- Services: consultations, cleanings, fillings, extractions, root canals, crowns, bridges, dentures, braces, teeth whitening.
- Hours: Monday–Thursday 8:00 AM–5:00 PM; Friday 8:00 AM–4:00 PM; Saturday not listed; Sunday 8:00 AM–12:30 PM.
- Appointments are recommended.
- Free lot/street parking and a restroom are available.
- Pricing and medical aid/insurance acceptance are not published; visitors should confirm directly by phone or WhatsApp.

## Team & trust content
- Dr. James Prosper Simukonda, BDS (Copperbelt University), Director since June 2024.
- Patient feedback: 5/5 across 5 Google reviews as of late 2026, with reviewers mentioning caring staff, painless treatment, and affordable pricing.
- This is an external review summary, not a guarantee.

## Required page sections
- Hero with clinic positioning and direct contact actions.
- Services.
- About / team.
- Patient feedback.
- Hours, location, access notes, and contact details.
- Appointment enquiry section.

## Appointment enquiry behavior
- Responsive and accessible form collecting: name, phone/WhatsApp, email, preferred day/time, service, and message.
- On submit, open a pre-filled WhatsApp message directly to the primary clinic number.
- Make the secondary WhatsApp option visible without hiding it in the form.
- Include an on-page confirmation/status message before navigation when possible.

## Link requirements
- Clickable `tel:` links for both phone numbers.
- Clickable WhatsApp links for both numbers.
- Clickable `mailto:` link.
- Clickable Facebook link.
- Clickable Google Maps link.

## Delivery & platform
- Create `architecture.md` and `requirements.md` in the project root.
- Register `public/manus-routes.json` before starting the dev server.
- Inspect and use the host-managed diagnostics registration.
- Run the managed dev server and verify readiness over HTTP.
- Visually verify desktop and mobile layouts.
- Save a canonical checkpoint to `origin/main`.
- Publish the site and report the published URL plus its visibility.
- Keep Northway's layout and clinic voice distinct from Lumi while using a visually related teal/mint/coral/white palette.
- If photos are used, source them from free providers, store them locally in the project, and add a small source credit in the footer.

## Out of scope
- No pricing claims, insurance acceptance claims, medical guarantees, patient data storage, login, database, or custom backend.
- Do not use paid or uncredited imagery; free-source photos are allowed when they strengthen the clinic story.
