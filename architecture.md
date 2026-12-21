# Northway Dental Clinic — Architecture & Design

## Product shape
Northway is a single-route, static React website for a community dental clinic in Mpika, Muchinga Province, Zambia. It is intentionally separate from the Lumi Dental Clinic project. The public site is informational and conversion-focused: patients should understand the clinic, see key services and hours, find the clinic, and send an appointment enquiry to WhatsApp without an account or backend.

## Technical architecture
- **Frontend:** React + TypeScript + Vite from the managed `web-db-user` starter.
- **Routing:** Wouter with a single `/` route and the existing `/404` fallback.
- **Data:** Static clinic content in the page component; no database or server resource is needed for this public brochure site.
- **Appointment flow:** Client-side form validation builds a URL-encoded WhatsApp message and navigates to `https://wa.me/260972912208`; no enquiry data is stored by the site.
- **Icons:** `lucide-react` for consistent, accessible line icons.
- **Fonts:** A warm serif display face is represented with Georgia/system serif; a clean system sans handles UI copy for fast loading and predictable rendering.
- **Routes manifest:** `public/manus-routes.json` declares `/` before the first dev-server start.
- **Deployment:** Static build via `pnpm build:static`, with `dist/public` as the publish output.
- **Image assets:** Three locally committed free-source photographs support the hero, care gallery, and about section: `assets/photos/dental-consultation.jpg`, `assets/photos/smiling-patient.jpeg`, and `assets/photos/dental-office.jpg`. The footer credits Unsplash and Pexels.

## Style sampling
1. **Warm civic modernism** — a confident clinic identity built from deep ink, clay coral, parchment, and locally grounded map/road motifs. **Probability: 0.07**
2. **Quiet coastal wellness** — airy whites, pale aqua, rounded cards, and soft gradients for a calm spa-like experience. **Probability: 0.06**
3. **Editorial health journal** — black-and-cream typography with red accents, compact columns, and print-inspired dividers. **Probability: 0.05**

Chosen: **Warm civic modernism**.

## Design movement
Warm civic modernism: the visual language of a dependable local institution, softened with human typography and tactile color. It should feel established without feeling corporate, polished without losing the directness of a Mpika neighbourhood practice.

## Core principles
1. **Clarity before decoration:** phone, WhatsApp, hours, location, and next step remain visible and easy to scan.
2. **Warm authority:** dark blue-green ink and strong type establish trust; teal, mint, and soft coral bring approachability.
3. **Locally grounded:** copy names Mpika, Muchinga Province, Great North Road, and the clinic’s real access cues rather than using generic healthcare language.
4. **Low-friction action:** every major section offers a clear path to call, message, map, or enquire.

## Color philosophy
The refreshed palette stays distinct in layout and voice but moves into the same friendly family as Lumi: **Northway teal** (`#1F8A8A`) for action and reassurance, **deep blue-green ink** (`#173B40`) for authority, **mint** (`#E8F7F5`) for calm space, **soft coral** (`#F0A694`) for warmth, and white for clarity. This keeps the two clinics visually related without copying Lumi's exact components or page structure.

## Layout paradigm
A vertical “clinic journey” rather than a centered grid: a thin utility bar leads into a split hero, followed by an offset services rail, a team/approach story, a review band, and a two-column contact/appointment finale. Section numbers and oversized labels create editorial rhythm while cards stay asymmetric and breathable.

## Signature elements
- A teal **north-star mark**: four rounded directional petals around a coral centre, echoed in the logo, section markers, and small detail accents.
- Thin **road-line rules**: subtle horizontal lines and dashed dividers suggest the Great North Road and help the page feel navigable.
- A recurring **“Here for your next step”** micro-label that frames calls to action with warmth instead of pressure.

## Interaction philosophy
Interactions should feel like a helpful receptionist: direct, calm, and forgiving. Navigation collapses into a labeled menu on small screens; buttons have visible focus and hover states; the appointment form uses explicit labels and a live confirmation message before directing the patient to WhatsApp. No auto-rotating carousels, no surprise modals, and no required account creation.

## Animation
Use restrained motion only: section content can rise gently into place when visible, buttons translate by 1–2px on hover, and the north-star mark can make a small, once-only settle. Respect `prefers-reduced-motion` by disabling transitions and reveal movement. Never animate essential contact information.

## Typography system
- **Display:** Georgia, `"Times New Roman"`, serif; large, slightly tight headlines with sentence-case warmth.
- **UI/body:** Inter-like system stack (`ui-sans-serif`, `system-ui`, `-apple-system`, `BlinkMacSystemFont`, `"Segoe UI"`).
- **Hierarchy:** eyebrow labels in uppercase with letter spacing; H1 in a responsive clamp around 3.7–6.4rem; section titles around 2.5–4rem; body copy at 1rem–1.1rem with generous line height.

## Brand essence
**Northway is the dependable Mpika dental team for families and neighbours who want thoughtful care, clear guidance, and a more comfortable next visit.**

Personality: **caring, capable, community-minded**.

## Brand voice
Headlines and CTAs sound human, specific, and reassuring; they avoid inflated medical claims and avoid pressure.

- Example headline: “A healthier next step, close to home.”
- Example CTA: “Send an appointment enquiry on WhatsApp.”

## Wordmark & logo
The wordmark is set as `NORTHWAY` in tracked sans capitals with `DENTAL CLINIC` beneath it. The mark is a four-petal north-star formed with rounded shapes around a small gold centre, representing direction, care, and the clinic’s position off the Great North Road. It is rendered in CSS so the identity stays crisp without an image dependency.

## Accessibility & content rules
- Use semantic landmarks and one clear H1.
- Every form control has a visible label; required fields are marked in text, not color alone.
- Maintain WCAG-conscious contrast for ink on parchment and white on ink.
- Use actual phone, WhatsApp, email, Facebook, and Maps links.
- Present review information as an external Google review summary as of late 2026, never as a treatment guarantee.
- State that pricing and medical aid/insurance acceptance are not published and should be confirmed directly by phone or WhatsApp.
