# Newberry Treasure International School — Website

A clean, parent-friendly marketing website built with **Next.js 15**, **TypeScript**, and **Tailwind CSS**.

---

## Getting Started

### Prerequisites
- Node.js 18 or above
- npm

### Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
npm start
```

---

## Project Structure

```
├── app/
│   ├── layout.tsx           ← Root layout (Header + Footer)
│   ├── page.tsx             ← Home page
│   ├── about/page.tsx       ← About page
│   ├── admissions/page.tsx  ← Admissions page
│   ├── contact/page.tsx     ← Contact page
│   └── globals.css          ← Global styles & CSS variables
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── SectionHeading.tsx
│   ├── SchoolLevelCard.tsx
│   ├── ValueCard.tsx
│   ├── CTABanner.tsx
│   ├── GalleryGrid.tsx
│   └── ContactForm.tsx
├── lib/
│   └── siteContent.ts       ← 🎯 MAIN CONTENT FILE — edit this first
└── tailwind.config.ts
```

---

## Where to Update Content

### ✅ Most content edits → `lib/siteContent.ts`

This is the single source of truth for:
- School name, tagline, location
- Hero headlines and CTAs
- School level descriptions
- "Why choose us" points
- Gallery image URLs
- About page copy
- Admissions steps
- Contact details

Open the file and search for the value you want to change.

---

## Factual vs Placeholder Content

| Field | Status | Where |
|---|---|---|
| School name | ✅ Verified | `school.name` |
| Kubwa, Abuja location | ✅ Verified | `school.location.city` |
| British/Nigerian orientation | ✅ Verified | `school.orientation` |
| Day school | ✅ Verified | `school.orientation` |
| Crèche to secondary intake | ✅ Verified | `admissions.ageGroups` |
| CCTV / safe environment | ✅ Verified | `home.whyChooseUs[0]` |
| Street address | ⚠️ **Placeholder** | `school.location.streetAddress` |
| Phone number | ⚠️ **Placeholder** | `contact.phone` |
| Email address | ⚠️ **Placeholder** | `contact.email` |
| Opening hours | ⚠️ **Placeholder** | `contact.openingHours` |
| School fees | ⚠️ **Placeholder** | `admissions.placeholders.feesNote` |
| Admission requirements | ⚠️ **Placeholder** | `admissions.placeholders.requirementsNote` |
| Documents required | ⚠️ **Placeholder** | `admissions.placeholders.documentsNote` |
| Academic calendar | ⚠️ **Placeholder** | `admissions.placeholders.calendarNote` |
| Google Maps embed | ⚠️ **Placeholder** | `school.location.mapEmbedUrl` |
| Website domain | ⚠️ **Placeholder** | `app/layout.tsx` → `metadataBase` |

> **Before going live**: Replace all ⚠️ placeholders with confirmed school information.

---

## Adding a Google Map

1. Go to [Google Maps](https://maps.google.com), find the school address
2. Click **Share → Embed a map** and copy the `src=""` URL
3. Paste it into `lib/siteContent.ts`:
   ```ts
   mapEmbedUrl: "https://www.google.com/maps/embed?pb=..."
   ```
4. Replace the map placeholder in `app/contact/page.tsx` with an `<iframe>` using that URL

---

## Contact Form

The form at `/contact` currently **does not send emails**. To make it functional:
- Use a service like [Formspree](https://formspree.io), [EmailJS](https://emailjs.com), or a Next.js API route
- Update the `handleSubmit` function in `components/ContactForm.tsx`

---

## Replacing Placeholder Images

Gallery and hero images are sourced from [Unsplash](https://unsplash.com).
To replace with official school photos:
1. Upload images to `/public/images/`
2. Update the `url` fields in `lib/siteContent.ts` → `home.gallery.images`
3. Update hero and section images in each page file

---

## Updating the Domain

Before deploying, update the `metadataBase` URL in `app/layout.tsx`:

```ts
metadataBase: new URL("https://your-actual-domain.com"),
```
