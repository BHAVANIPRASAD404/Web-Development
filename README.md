# Sagar Events — Website

A complete, production-ready marketing website for **Sagar Events**, an event
planning and decoration business. Built with React + Vite + Tailwind CSS.

"We Create Moments. You Create Memories."

---

## 1. What's inside

- Single-page site with a sticky nav linking to Home, Services, Experiences,
  Gallery, About and Contact
- Hero, services grid, "why choose us", featured experiences, 4-step process,
  filterable gallery with lightbox, testimonials carousel, about/stats,
  final CTA, and a validated contact form
- Floating WhatsApp button (pre-filled message) + back-to-top button
- Fully responsive, mobile nav with hamburger menu, scroll-reveal animations,
  reduced-motion support, keyboard-accessible focus states
- **All editable business info lives in one file:** `src/data/siteConfig.js`

## 2. Requirements

- [Node.js](https://nodejs.org/) 18 or newer
- npm (comes with Node)

## 3. Run it locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## 4. Build for production

```bash
npm run build
```

This creates a `dist/` folder with the fully compiled, optimized static
site — HTML, CSS and JS, ready to upload anywhere.

To preview the production build locally before deploying:

```bash
npm run preview
```

## 5. Update your business information (no code changes needed)

Open **`src/data/siteConfig.js`**. Everything below can be edited there:

| What | Where in the file |
|---|---|
| Phone number, WhatsApp number, email, address | `business` object |
| WhatsApp default message | `business.whatsappDefaultMessage` |
| Social media links | `business.social` |
| Homepage stats (100+ Celebrations, etc.) | `stats` |
| Services grid (name, description, image, icon) | `services` |
| "Why Choose Us" cards | `whyChooseUs` |
| Featured experience cards | `experiences` |
| "How It Works" steps | `processSteps` |
| Gallery images + categories | `galleryImages`, `galleryCategories` |
| Testimonials | `testimonials` |
| Contact form dropdown options | `eventTypes`, `budgetRanges` |

**Important — before launch, update:**
1. `business.phone` / `business.phoneHref` — your real phone number
2. `business.whatsappNumber` — digits only, with country code, no `+` or spaces
   (e.g. `919876543210`)
3. `business.email` and `business.location`
4. `business.social` — your real Instagram / Facebook / YouTube links
5. Swap the Unsplash placeholder image URLs in `services`, `experiences`,
   `galleryImages`, `HeroSection.jsx`, `AboutSection.jsx` and
   `CustomEventSection.jsx` for your own event photography

## 6. Contact form behavior

The form validates every field client-side (name, phone, email format,
event type, date, location, budget, message). On successful submission it
opens WhatsApp with a pre-filled summary of the enquiry, so submissions
reach the team instantly with no backend required.

To route submissions to email or a database instead, replace the
`window.open(...)` call inside `handleSubmit` in
`src/components/ContactForm.jsx` with a call to your API or a form service
(e.g. Formspree, EmailJS, or your own backend endpoint).

## 7. Deployment

The site builds to plain static files (`dist/`), so it can be hosted
anywhere that serves static sites.

### Option A — Vercel (recommended, free tier available)
1. Push this project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → **New Project** → import the repo
3. Framework preset: **Vite** (auto-detected)
4. Build command: `npm run build` — Output directory: `dist`
5. Click **Deploy**

### Option B — Netlify
1. Push this project to a GitHub repository
2. Go to [netlify.com](https://netlify.com) → **Add new site** → **Import an
   existing project**
3. Build command: `npm run build` — Publish directory: `dist`
4. Click **Deploy site**

### Option C — Any static host (GitHub Pages, Hostinger, cPanel, S3, etc.)
1. Run `npm run build`
2. Upload the contents of the generated `dist/` folder to your host's
   public/root directory

## 8. Project structure

```
sagar-events/
├── index.html                  # SEO meta tags, fonts, favicon link
├── public/
│   └── favicon.svg
├── src/
│   ├── main.jsx                 # React entry point
│   ├── App.jsx                  # Composes all sections
│   ├── index.css                # Tailwind + global styles + animations
│   ├── data/
│   │   └── siteConfig.js        # ← EDIT BUSINESS INFO HERE
│   ├── hooks/
│   │   └── useScrollReveal.js
│   └── components/
│       ├── Navbar.jsx
│       ├── HeroSection.jsx
│       ├── ServicesSection.jsx / ServiceCard.jsx
│       ├── WhyChooseUs.jsx
│       ├── ExperiencesSection.jsx
│       ├── HowItWorks.jsx
│       ├── Gallery.jsx
│       ├── CustomEventSection.jsx
│       ├── Testimonials.jsx
│       ├── AboutSection.jsx
│       ├── CTASection.jsx
│       ├── ContactSection.jsx / ContactForm.jsx
│       ├── Footer.jsx
│       ├── WhatsAppButton.jsx
│       ├── BackToTop.jsx
│       ├── PageLoader.jsx
│       ├── SectionHeading.jsx
│       ├── Garland.jsx          # signature string-lights divider motif
│       └── Icon.jsx             # dependency-free inline icon set
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── package.json
```

## 9. Design system

- **Colors:** deep plum/navy (`ink`, `plum`) as the premium base, warm gold
  (`gold`) for highlights, cream/parchment neutrals for light sections
- **Type:** Fraunces (display serif) for headlines, Manrope (sans) for body
  and UI text — loaded from Google Fonts in `index.html`
- **Signature motif:** a string-lights "garland" divider (`Garland.jsx`)
  used between sections, echoing the fairy lights strung at every Sagar
  Events venue
