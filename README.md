# Automobili Valmora — Luxury 3D Automotive Concept

An independent, production-ready luxury automotive digital experience inspired by Sant'Agata supercar editorial architecture and scroll-driven 3D storytelling.

> **Independence Notice:** Automobili Valmora is an original conceptual portfolio showcase and is not affiliated with, endorsed by, or an official website of Automobili Lamborghini S.p.A.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, Lucide React
- **3D Engine:** Three.js WebGL with physical clearcoat car paint (`MeshPhysicalMaterial`), `RoomEnvironment` PMREM studio reflections, `OrbitControls`, `GLTFLoader` support, and software-WebGL fallback/pacing
- **Animation:** GSAP + ScrollTrigger + Lenis smooth scrolling
- **Backend:** Express (`server.ts`) + Vercel Serverless Function (`/api/contact.ts`) with Zod validation, sanitization, rate limiting, honeypot spam protection, and optional Supabase / Resend integrations
- **Testing:** `node:test` via `tsx --test`

## Project Structure

```
├── api/contact.ts              # Vercel serverless handler for POST /api/contact
├── server.ts                   # Express dev/production server on port 3000
├── src/
│   ├── components/
│   │   ├── forms/              # Validated ContactForm
│   │   ├── layout/             # Footer
│   │   ├── navigation/         # Header & mobile drawer
│   │   ├── sections/           # Hero, Showcase, ScrollStory, Performance, Design, CTA
│   │   ├── three/              # VehicleScene, VehicleModel, VehicleLighting, EnvironmentScene, ModelViewer
│   │   └── ui/                 # CookieConsentBanner
│   ├── lib/
│   │   ├── data/               # Vehicle catalog, finishes, camera presets, news
│   │   ├── navigation/         # RouterContext + Lenis + GSAP ScrollTrigger sync
│   │   ├── three/              # Pure scroll choreography math & unit tests
│   │   └── validation/         # Shared Zod validation & unit tests
│   ├── pages/                  # Home, Models, ModelDetail, Design, Innovation, Motorsport, News, Contact
│   └── types/                  # TypeScript interfaces
├── .env.example                # Environment variables template
├── vercel.json                 # Vercel SPA + API routing configuration
└── package.json
```

## Replacing the Procedural 3D Supercar with a Licensed `.glb` Asset

By default, the 3D Showroom renders a 14-part procedural composite wedge supercar with zero external dependencies. To swap in your own licensed `.glb` / `.gltf` supercar model:

1. Place your compressed Draco/GLB asset inside `public/models/valmora-v12.glb`.
2. Set `VITE_GLTF_MODEL_URL="/models/valmora-v12.glb"` in `.env` (or Vercel Environment Variables).
3. `VehicleScene.tsx` automatically loads the model via `GLTFLoader`, normalizes its scale, grounds it at `y = 0`, and falls back to the procedural model if loading fails.

## Local Development in VS Code

```bash
# 1. Install dependencies
npm install

# 2. Copy environment template (optional credentials)
cp .env.example .env

# 3. Start full-stack dev server (Vite + Express API on http://localhost:3000)
npm run dev

# 4. Run unit tests, typecheck, and production build
npm test
npm run typecheck
npm run build
```

## GitHub & Vercel Deployment

```bash
# Initialize & push to GitHub
git init
git add .
git commit -m "feat: initial Automobili Valmora 3D website"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

1. Open [vercel.com](https://vercel.com) → **Add New Project** → Import your GitHub repository.
2. Framework Preset: **Vite** (or Other with `npm run build` and output directory `dist`).
3. Add optional environment variables (`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `CONTACT_RECIPIENT_EMAIL`, `VITE_GLTF_MODEL_URL`) if desired.
4. Click **Deploy**. Subsequent pushes to `main` automatically trigger production deployments.
