# Project memory

## Product intent & audience

- Single-page marketing site for **Gyan Sagar Coaching**, a coaching centre in Muzaffarpur, Bihar (Kalibari Rd, Malighat).
- Primary audience: local students (Class 6–12) and their parents; secondary: JEE/NEET aspirants.
- Goals: establish trust (5.0 Google rating), showcase courses, capture enquiries, drive demo-class bookings.

## Brand personality & voice

- Trustworthy, warm, academic-yet-encouraging; parent-assuring tone.
- Highlights credibility signals: 5.0 Google rating, real reviews, small batches.
- Social presence: Instagram @_gyansagarcoaching; contact email displayed on site.

## Visual design & UX direction

- Palette: deep green + amber accents on a light background; cohesive single-landing-page layout.
- Built with Vite + React (JSX), Tailwind CSS, lucide-react icons; `@/` path alias for imports.
- Page sections: sticky header, hero (rating + demo CTA), stats strip, six course cards ("Most popular" badge on one), "Why us" trust points, testimonials, FAQ accordion, enquiry form, footer with address/hours/social.
- Photography used for hero/atmosphere; responsive layout.

## Decisions, constraints & rationale

- Enquiry form (name, phone, course interest) persists to a Supabase database table; shows confirmation on submit — chosen so no lead is lost.
- Contact email `gyansagar9934@gmail.com` added to the contact section (clickable mailto with envelope icon, above Instagram link) and footer (clickable email button alongside Instagram).
- No phone number displayed yet (none in Google listing); placeholders avoided pending owner input.
- No extra UI/icon packages beyond Tailwind + lucide-react unless requested.
- No authentication requirements; enquiry table is public-write via the form.

## Open questions & assumptions

- Owner's phone number still needed to add contact CTAs throughout the site.
- Course list (Foundation 6–10, 11–12 Science, Board Excellence, JEE/NEET foundation, Spoken English, crash courses) was inferred — confirm actual offerings, fees, and batch timings.
- Exact open hours (listing says opens 7 AM Mon) not fully confirmed.
- Whether owner wants Google Ads link or a separate results/faculty page later.