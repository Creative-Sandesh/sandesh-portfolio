# Across the Code-Verse

Interactive comic portfolio for Sandesh Bohara, built with Next.js App Router. The UI uses editable HTML and CSS over original artwork, with lightweight JavaScript for the project archive, skill network, themes, chapter guide, and motion.

## Run locally

Requires Node.js 20.9+ and npm.

```sh
npm install
npm run dev
```

Open http://localhost:3000. Run `npm run build` before deployment.

## Where to edit

- `public/body.html`: portfolio content and semantic page structure.
- `public/site.css`: colors, layout, responsive rules, and reduced-motion behavior.
- `public/site.js`: project data, illustrated covers, filtering, skill map, guide dialogue, themes, and interactions.
- `app/hero-scene.tsx`: procedural Three.js hero characters, portal, skyline, and animation lifecycle.
- `public/assets/figma-guide-duo.png`: the original Kathmandu–NYC illustration used as the fallback when WebGL or motion is unavailable.
- `app/api/contact/route.ts`: validated server-side contact endpoint.

The homepage follows the [Figma reference](https://www.figma.com/design/s4xXUVATB0pz61Q8uoBdLX?node-id=7-111). The design's illustration is stored locally; temporary Figma URLs are not used at runtime.

## Contact delivery

Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`, `CONTACT_FROM` (verified sender), and `CONTACT_TO`. Without these settings, the form offers a prefilled email draft. The API validates input and includes a honeypot and basic in-memory rate limit. A shared rate limiter and bot protection would be needed for a public high-traffic deployment.

## Deployment

Push this project to a repository, import it into Vercel, and configure the three contact environment variables. A live deployment and real email delivery have not been verified.

## Verification and current limits

- `node --check public/site.js` and `npm run build` pass.
- WebGL hero captures are in `hero-3d-preview.png` and `hero-3d-mobile.png`; earlier layout captures remain in `desktop-preview-final.png` and `mobile-preview-390.png`.
- A local headless-browser smoke check confirmed no 390px horizontal overflow, a loaded hero image, six projects, AI filtering, project dialog open/close, theme switching, mobile menu, motion toggle, guide visibility, and the contact email-draft fallback. A full accessibility audit has not been run.
- The new hero characters are original, procedural 3D figures based on portrait cues. They are not a scanned likeness or rigged GLB model. The floating guide still uses an SVG companion and cropped portrait. The six project covers are SVG graphics; there are no separate project routes or page-turn sequences yet.
- Project and career copy was preserved from the existing app and should be checked against current CVs and repositories before public release. Résumé PDFs are in `public/assets`; review them before publishing.
