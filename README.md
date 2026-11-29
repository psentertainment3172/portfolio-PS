# Creative Portfolio (React + Vite + Framer Motion)

**Run locally:** install Node 18+, then `npm install` and `npm run dev` (open the printed URL). Production build: `npm run build`.

**Customize (one place each):**
- `src/config/siteConfig.js`: name, logo, profile image, hero text, accent/background/font, email, socials, nav, about, categories.
- `src/data/projects.js`: add, edit or delete projects. `src/data/services.js`, `src/data/skills.js`: services and software.

**Replace media:** put files in `public/assets/` (e.g. `public/assets/projects/showreel.jpg`, `public/assets/videos/showreel.mp4`) and set `thumbnail` / `video` to `/assets/...`. Project videos preview on hover and play in the modal. Hero video: `hero.video` in siteConfig. New fonts: update the `<link>` in `index.html` and `theme.font`.

**Contact form:** with `formEndpoint` empty, Send inquiry opens the visitor's email app (nothing is sent silently). To send directly, create a Formspree form and paste its URL into `formEndpoint`.

**Deploy:** Netlify: connect the repo (`netlify.toml` is included). Vercel: import the repo; Vite is detected automatically (build `npm run build`, output `dist`).
