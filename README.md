# Saipujeet — Multi-Page Java & Backend Developer Portfolio

A standalone, recruiter-focused **multi-page** personal portfolio built with **React 19**, **TypeScript**, **React Router**, **Vite**, **Tailwind CSS**, **Lucide React**, and **React Icons**.

## Routes

| Route | Page |
| --- | --- |
| `/` | Home — Hero, configurable avatar, Java 17 snapshot, tech highlights & featured project teasers |
| `/about` | About — Professional intro, career objective, development interests, editable education timeline |
| `/skills` | Skills — Recognizable technology icons across Programming Languages, Backend, Frontend, Databases & Developer Tools |
| `/projects` | Projects — Responsive project cards with thumbnails, icon badges, key features, GitHub & View Details links |
| `/projects/foodbridge` | FoodBridge — Detailed overview, problem, solution, architecture diagram, features, implementation, challenges & screenshot slots |
| `/projects/trustpay` | TrustPay — Detailed overview, problem, solution, architecture diagram, features, implementation, challenges & screenshot slots |
| `/resume` | Resume — Live PDF preview & download (once uploaded), education & technical skills summary |
| `/contact` | Contact — Email/GitHub/LinkedIn, validated contact form (honest fallback until endpoint configured), optional city-level map |

SPA fallback rewrites are included for deployment (`vercel.json` and `public/_redirects`) so direct URL loads and refreshes work on every route.

## Scripts

```bash
npm install
npm run dev        # Start local dev server
npm run typecheck  # Type-check with TypeScript
npm run build      # Type-check and build production bundle into dist/
npm run preview    # Preview built bundle locally (supports SPA routing)
```

## Customization Checklist

1. **Profile, Avatar, Resume, Form & City Map** — `src/data/profile.ts`
   - `avatar.imagePath`: add photo under `public/images/avatar.jpg` or leave `null` for monogram avatar.
   - `socials`: add real LinkedIn URL and email (`mailto:`) and set `isPlaceholder: false`.
   - `education`: replace bracketed placeholders with verified degree, college, dates, location, and optional CGPA.
   - `experience` / `certifications`: add ONLY verified entries (section stays hidden while empty).
   - `contactForm.endpointUrl`: optional real form endpoint (e.g., Formspree). While `null`, the validated form offers Copy Draft / Email App fallback instead of faking delivery.
   - `cityMap`: set `enabled: true` and provide a city-zoom OpenStreetMap embed URL (never a residential address).
2. **Skills** — `src/data/skills.ts`
   - Organized across 5 categories with `used` vs. `learning` status and zero fake percentages.
3. **Projects & Screenshots** — `src/data/projects.ts`
   - Add TrustPay GitHub/demo URLs and FoodBridge demo/API docs URLs when available.
   - Place real PNG/JPG/WebP screenshots under `public/screenshots/<slug>/` and update `thumbnailPath` / `screenshots[].filePath`.
4. **Resume PDF** — Place your PDF at `public/resume/Saipujeet_Resume.pdf` (auto-detected via `content-type: application/pdf`).
