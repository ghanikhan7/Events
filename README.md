# VÉRA Events & Experiences — Luxury Event Management Website (Demo Showcase)

A complete, bilingual (**English LTR** & **Arabic RTL**) luxury international event management website built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

> **Demo Notice**: VÉRA Events & Experiences is a fictional international event agency. All projects, team profiles, client testimonials, atelier addresses, and statistics are clearly marked as illustrative demo content.

## Features
- **Luxury Art Direction**: Ivory (`#FAF7F2`), Champagne Gold (`#C6A769`), Deep Charcoal (`#141312`), and Muted Burgundy (`#5C2230`) palette with Cormorant Garamond, Plus Jakarta Sans, IBM Plex Sans Arabic, and Tajawal typography.
- **Complete Bilingual EN / العربية Support**: Instant LTR/RTL switching, translated pages, navigation, buttons, forms, validation errors, modals, and footer.
- **Full Page Suite**:
  - `/` — Cinematic parallax hero, animated demo statistics, featured events, services overview, recent projects, why choose us, demo testimonials, and consultation CTA.
  - `/about` — Fictional company story, event planning philosophy, leadership team, and process preview.
  - `/services` — All 10 specialized event disciplines with deliverables, typical scale, and pre-filled service enquiry links.
  - `/events` & `/events/[slug]` — Interactive category filters, case study detail pages, full-screen lightbox image galleries, and interactive cinematic highlight showreels.
  - `/how-we-work` — Five-stage planning and execution methodology timeline.
  - `/contact` — Validated event enquiry form with simulated demo submission feedback and configurable WhatsApp integration.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Configuring WhatsApp Integration

Copy `.env.example` to `.env.local` and set your WhatsApp number (international digits without `+` or spaces):

```env
NEXT_PUBLIC_WHATSAPP_NUMBER=971500000000
```
