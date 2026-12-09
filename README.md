# Burnout to Brilliance — Landing Page (React)

A React rebuild of the approved Burnout to Brilliance landing-page design prototype
for Sarah Mansell, integrative nutritional therapist in Topsham, Devon, UK.

Built with **Vite 6 + React 18 + JavaScript**, plain CSS only. No Tailwind, no extra
libraries.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:5173/

```bash
npm run build   # production build into dist/
npm run preview # preview the production build
```

## Structure

```
burnout-to-brilliance-react-final/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── logo.png            # phoenix logo, also used as favicon
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css           # design tokens, buttons, reveal animation
    ├── assets/             # all images (logo, hero, photos)
    ├── data/
    │   ├── services.js     # transform pills, benefits, steps, packages, hours
    │   └── testimonials.js # Deb Bridges, Alan Long, Sheila Cox
    ├── hooks/
    │   └── useReveal.js    # IntersectionObserver scroll reveal
    └── components/         # one .jsx + .css per component
        ├── Loader          # brand intro loader with logo + gold progress bar
        ├── Header          # sticky header, shrink on scroll, scrollspy, mobile menu
        ├── Hero            # arch photo, quote card, premium fill-sweep buttons
        ├── Marquee         # auto-scrolling dark strip
        ├── TiredSection    # "Tired of Being Tired?" + animated transform pills + benefit cards
        ├── About           # meet Sarah Mansell
        ├── WorkWithMe      # Restore / Rebalance / Renew steps with photos
        ├── Packages        # compact Restore £495 / Renew £890 cards
        ├── Testimonials    # auto-advancing carousel, pause on hover
        ├── Booking         # opening hours, location + front-end-only enquiry form
        └── Footer          # social icons with brand-colour hover fill
```

## Notes

- **Enquiry form is front-end only.** Submitting validates the fields, copies a
  composed enquiry to the clipboard, and shows a message directing the visitor to
  paste it into the booking form at
  https://www.burnouttobrilliance.co.uk/contact-1. Package buttons
  ("Start with Restore" / "Start with Renew") pre-select the matching option in
  the form.
- **Social links are the real profiles:** LinkedIn
  (sarah-mansell-0b0ba32a), Instagram (burnoutresetguide), WhatsApp
  (wa.me/447897382338). No Facebook or YouTube icons.
- **Copy uses Sarah Mansell throughout** (the prototype mistakenly said
  "Sarah Jane" in several places; this build uses the correct name).
- **Fonts match the prototype:** Cormorant Garamond headings, Outfit body
  (loaded from Google Fonts).
- **No em dashes** anywhere in the copy; the transform pills keep their
  "→" arrows.
- Hero photo is the therapy-room photo (`hero-room.webp`) and the booking
  section background is the cup/book/muffins photo (`closing-cta.webp`), both
  from the original site.
