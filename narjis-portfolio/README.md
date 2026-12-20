# Narjis Tabbassum — Personal Portfolio

A warm minimalist, editorial personal portfolio website built with React, Vite, Tailwind CSS, Framer Motion, and Lucide React.

## Design Direction

- **Palette**: Warm ivory (`#FAF8F3`), soft cream (`#F1EEE6`), deep charcoal (`#292B27`), warm grey (`#77766F`), muted sage green (`#899B82`), soft terracotta (`#C98F78`), dusty beige (`#D9CDBB`), white (`#FFFFFF`), and warm borders (`#E8E3D9`).
- **Typography**: `Playfair Display` for editorial headings paired with `DM Sans` for crisp, readable body text.
- **Sections**: Navigation, Hero, About, Technical & Soft Skills, Projects (9 projects grouped into 3 filterable categories), Leadership & Responsibilities, Beyond Technology (Hobbies), My Resume (View & Download), Contact, and Footer.
- **Accessibility**: Semantic landmarks, skip-to-content link, reduced-motion support via Framer Motion's `<MotionConfig reducedMotion="user">` and CSS `@media (prefers-reduced-motion: reduce)`.

## Projects Included (9)

- **AI & Machine Learning**: MIRROR AI, Teacher Portal for AI Grading System, FARMA AI, Sunflower Disease Classification
- **Full-Stack Development**: ArtisanConnect, MotiveX, PetCare
- **Geospatial Intelligence & Social Impact**: Auto-Rickshaw Geo-Clustering, DisasterShield AI / SETU

## Resume PDF

The synchronized, ATS-friendly, one-page resume PDF is stored at `public/resume.pdf` and served directly by:
- **View Resume** (`/resume.pdf` opened in a new browser tab)
- **Download Resume** (`/resume.pdf` downloaded as `Narjis-Tabbassum-Resume.pdf`)

## Replacing Optional Assets

### Portrait Photograph
1. Add your portrait photo to `src/assets/images/portrait.jpg`.
2. Open `src/components/Hero.jsx`.
3. Import it and assign it to `PORTRAIT_SRC`:
   ```jsx
   import portraitImg from '../assets/images/portrait.jpg'
   const PORTRAIT_SRC = portraitImg
   ```

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deployment (Vercel)

This project preserves `vercel.json` (`npm run build` → `dist`, with `/resume.pdf` served inline as `application/pdf`). Push updates to the existing repository connected to Vercel to redeploy to the same URL.

## Structure

```text
public/
  resume.pdf               # Synchronized one-page ATS-friendly resume PDF
src/
  assets/
    images/                # Editorial project illustrations (and optional portrait)
    resume/                # Optional backup location for resume source files
  components/
    About.jsx
    Contact.jsx
    Experience.jsx
    Footer.jsx
    Hero.jsx
    Interests.jsx          # Beyond Technology (Hobbies)
    Navbar.jsx
    Projects.jsx           # 9 projects across 3 filterable categories
    ResumeSection.jsx      # My Resume (View & Download)
    Reveal.jsx
    Skills.jsx             # Technical Skills & Soft Skills
  data/
    projects.js
    skills.js
  App.jsx
  index.css
  main.jsx
```
