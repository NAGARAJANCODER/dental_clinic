# PearlCare Dental Clinic: website

React + Vite + Tailwind CSS v4, with GSAP (ScrollTrigger, SplitText, Draggable + Inertia), Lenis smooth scrolling
and Framer Motion.

Type: **Zodiak** (display serif, self-hosted from Fontshare, free for commercial use) and **Hanken Grotesk** (text).

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Edit the content
All clinic details live in **`src/data/site.js`**: name, address, phone, WhatsApp, email, hours, map location,
social links, services, doctors, testimonials, gallery and appointment time slots.

Before launch, replace:
- Clinic name, address, phone, WhatsApp number, email and `mapQuery` (all marked PLACEHOLDER).
- **Doctors:** names, qualifications, bios and photos (`public/images/doctor-*.webp`).
- **Testimonials:** use genuine, consented patient reviews.
- Set `sampleContent = false` to hide the "sample content" notes.
- **Gallery and section photos:** these are Unsplash stock images standing in for the clinic's own photography.

## Booking and contact backend
Copy `.env.example` to `.env` and set:

```
VITE_BOOKING_ENDPOINT=https://...   # receives a JSON POST for appointment requests
```

Any endpoint that accepts JSON works (Formspree, Getform, a serverless function, your own API).
The appointment form reports success only when the endpoint returns a 2xx response, and even then it
says the request is awaiting confirmation. Without an endpoint, it never claims a booking. It offers a
prefilled WhatsApp message and a call button instead.

## Hero video
- `public/video/hero-desktop.mp4` (1600×900) and `hero-mobile.mp4` (720×960 portrait crop) are re-encodes of
  the supplied `Dentist_examining_patient_in_clinic_…mp4`. They have a keyframe every 6 frames and no audio,
  so scroll-scrubbing stays smooth both ways. The original file is untouched.
- The clip is fetched fully into memory before scrubbing starts. Until then, the poster frame shows.
- Reduced motion, Data Saver and 2G connections get the static poster without pinning.

To re-encode a new clip (ffmpeg):
```bash
ffmpeg -i input.mp4 -an -vf scale=1600:-2 -c:v libx264 -preset slow -crf 23 -g 6 -keyint_min 6 \
  -sc_threshold 0 -bf 0 -pix_fmt yuv420p -movflags +faststart public/video/hero-desktop.mp4
```

## PNG cut-outs (`public/cutouts/`)
Transparent cut-outs of the dentists, the dental chair, instruments and toothbrushes, made with
[rembg](https://github.com/danielgatis/rembg) using the BiRefNet-portrait model for people and ISNet for objects. Each one
ships as a `.png` and a much lighter `.webp`. The `<Cutout>` component serves the WebP and falls back to the PNG.
They come from Unsplash stock photos, so replace them with cut-outs of the clinic's own team and rooms:

```bash
pip install "rembg[cpu]"
rembg i -m birefnet-portrait team-photo.jpg public/cutouts/doctor-1.png
```
Then export a `.webp` next to it (any image tool, quality around 80).
