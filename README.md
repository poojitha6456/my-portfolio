# Siripuram Poojitha — Developer Portfolio

A premium, production-ready developer portfolio built with **React 18 + TypeScript + Vite + Tailwind CSS + Framer Motion**. Every section is generated from a single source-of-truth data file (`src/data/resumeData.ts`), directly reflecting Siripuram Poojitha's resume.

---

## ✨ Features

- **Modern stack** — React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, React Router, EmailJS, React Helmet Async
- **Dark / light mode** with persisted preference (`localStorage`) and system-preference detection
- **Sticky, animated navbar** with scroll-spy active-link indicator and mobile menu
- **Hero section** with typing animation, animated background blobs, resume download, and social links
- **About** — highlights, strengths, and career goals derived from the resume
- **Education** — vertical timeline with CGPA, coursework, and achievements
- **Skills** — categorized, animated skill cards
- **Experience** — internships, mentorships, leadership, and training timeline
- **Projects** — expandable cards with problem statement, features, architecture overview, tags, and GitHub/demo links
- **Certifications & Achievements** — responsive card grids
- **Coding Profiles** — GitHub stats card plus placeholders for platforms not yet listed
- **GitHub Activity** — contribution-graph-style placeholder, ready to wire up to the GitHub API
- **Currently Learning, Testimonials (placeholder), FAQ accordion**
- **Resume Preview** — embedded PDF viewer + download button
- **Contact form** — client-side validation + EmailJS integration
- **Scroll progress bar, back-to-top button, cursor glow, loading screen, section reveal animations**
- **SEO** — per-page meta tags, Open Graph, Twitter cards, `robots.txt`, `sitemap.xml`
- **Custom 404 page**
- **Zero TypeScript / ESLint build errors**

---

## 🛠 Tech Stack

| Category  | Tools                                                        |
| --------- | ------------------------------------------------------------- |
| Core      | React 18, TypeScript, Vite                                    |
| Styling   | Tailwind CSS, custom design tokens, glassmorphism utilities   |
| Animation | Framer Motion, `react-intersection-observer`                  |
| Icons     | lucide-react, react-icons                                     |
| Routing   | React Router                                                   |
| Forms     | EmailJS (`@emailjs/browser`)                                    |
| SEO       | react-helmet-async                                              |
| Tooling   | ESLint (flat config), Prettier                                  |

---

## 📁 Folder Structure

```
portfolio/
├── public/
│   ├── favicon.svg
│   ├── og-image.png
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── resume.pdf
│   └── images/
│       ├── profile-placeholder.svg
│       ├── projects/
│       └── testimonials/
├── src/
│   ├── assets/                # local static assets
│   ├── components/
│   │   ├── common/            # Reveal, SectionHeading, SEO
│   │   ├── layout/             # Navbar, Footer, MainLayout
│   │   ├── sections/           # Hero, About, Projects, Contact, etc.
│   │   └── ui/                 # ThemeToggle, BackToTop, StatCard, etc.
│   ├── data/
│   │   └── resumeData.ts       # single source of truth — all resume content
│   ├── hooks/                  # useTheme, useTypingEffect, useCountUp, etc.
│   ├── pages/                  # HomePage, NotFoundPage
│   ├── index.css
│   ├── main.tsx
│   ├── App.tsx
│   └── vite-env.d.ts
├── eslint.config.js
├── tailwind.config.js
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json
├── vite.config.ts
├── .env.example
└── package.json
```

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables (optional, for the contact form)

Copy `.env.example` to `.env` and fill in your [EmailJS](https://www.emailjs.com/) credentials:

```bash
cp .env.example .env
```

```
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
VITE_SITE_URL=https://your-domain.netlify.app
```

> The contact form works without these — it will simply show a friendly message asking to email directly until EmailJS is configured.

### 3. Run the dev server

```bash
npm run dev
```

### 4. Build for production

```bash
npm run build
```

### 5. Preview the production build locally

```bash
npm run preview
```

### 6. Lint & format

```bash
npm run lint        # check for lint errors
npm run lint:fix    # auto-fix lint errors
npm run format      # format with Prettier
```

---

## 🖼 Replacing Placeholders

| Placeholder                           | Location                                    |
| -------------------------------------- | -------------------------------------------- |
| Profile photo                          | `public/images/profile-placeholder.svg`     |
| Project screenshots                    | `public/images/projects/*.svg`              |
| Testimonial avatars                    | `public/images/testimonials/*.svg`          |
| Resume PDF                             | `public/resume.pdf`                         |
| Open Graph image                       | `public/og-image.png`                       |
| Credential links (certifications)      | `src/data/resumeData.ts` → `certifications` |
| Coding profile links (LeetCode, etc.)  | `src/data/resumeData.ts` → `codingProfiles` |

To update **any** content on the site — projects, skills, experience, achievements — edit `src/data/resumeData.ts`. Every section reads from this single file.

---

## 📦 Deployment

### Deploy to Netlify

1. Push this repository to GitHub (see below).
2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site → Import an existing project**.
3. Connect your GitHub repository.
4. Build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Add environment variables (from `.env`) under **Site settings → Environment variables**.
6. Click **Deploy site**.

Alternatively, using the Netlify CLI:

```bash
npm install -g netlify-cli
netlify login
netlify init
netlify deploy --prod
```

### Deploy to Vercel

1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Framework preset: **Vite**.
4. Build command: `npm run build`, Output directory: `dist` (Vercel usually auto-detects this).
5. Add environment variables under **Project Settings → Environment Variables**.
6. Click **Deploy**.

Alternatively, using the Vercel CLI:

```bash
npm install -g vercel
vercel login
vercel --prod
```

### Deploy to GitHub Pages (optional)

1. Install the GitHub Pages helper:
   ```bash
   npm install -D gh-pages
   ```
2. In `vite.config.ts`, set `base: '/<your-repo-name>/'`.
3. Add to `package.json` scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```
4. Run:
   ```bash
   npm run deploy
   ```
5. In your GitHub repository, go to **Settings → Pages** and set the source to the `gh-pages` branch.

---

## 🌐 GitHub — Create the Repository & Push

### 1. Create a new repository on GitHub

- Go to [github.com/new](https://github.com/new)
- Name it (e.g. `portfolio`), leave it empty (no README/license — this project already has one), and click **Create repository**.

### 2. Push your local project

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<USERNAME>/<REPOSITORY>.git
git push -u origin main
```

Replace `<USERNAME>` and `<REPOSITORY>` with your GitHub username and the repository name you created.

---

## ✅ Code Quality

- No lorem ipsum — every piece of copy is derived from the resume or clearly labeled as a placeholder.
- Reusable, single-responsibility components (`Reveal`, `SectionHeading`, `StatCard`, `ProjectCard`, `SEO`).
- Centralized content in `src/data/resumeData.ts` — update once, reflected everywhere.
- Type-safe throughout (strict TypeScript, no `any` outside intentional narrow cases).
- Zero TypeScript, ESLint, and build errors (`npm run build` and `npm run lint` both pass clean).

---

## 📄 License

This project is personal portfolio code belonging to Siripuram Poojitha. Feel free to reference the structure for learning purposes, but please don't republish the content as your own.

---

Designed & Developed by **Siripuram Poojitha**
