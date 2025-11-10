# Yugansh Kanoje — Developer Handoff & Implementation Guide

> **Purpose:** Implementation-ready instructions for building the Yugansh Kanoje academic portfolio website. This document assumes the visual design and mockups (hero + about + full-page preview images) are final. It contains recommended tech stack, architecture, components breakdown, styling tokens (Tailwind example), accessibility and performance notes, 3D/visual asset guidance, and deployment checklist.

---

## 1. High-level tech recommendation

- **Framework:** Next.js (App Router). Reason: server-side rendering, image optimization, file-system routing, and excellent developer DX.
- **Language:** TypeScript.
- **Styling:** Tailwind CSS for utility-first styling, with a small custom CSS file for advanced effects (glass blur, shader fallbacks).
- **Animations:** Framer Motion for page/section transitions and small interactive animations. Use Lottie for lightweight complex animations if provided.
- **3D / Interactive visual components:** three.js via `react-three-fiber` (R3F) for the capsule and planetary models. Use `drei` helpers for common controls and loaders.
- **State management:** React Context for global UI state (theme, motion preference), local component state for cards/modals.
- **Hosting / CDN:** Vercel (Next.js native) or Netlify. Use Cloudflare CDN in front for global performance if required.
- **Image & asset optimization:** Next/Image for raster assets; GLTF/DRACO compression for 3D assets.

---

## 2. Project structure (recommended)

```
/ (root)
├─ public/                    # static assets (svg, favicon, json)
│  ├─ assets/
│  │  ├─ images/
│  │  ├─ gltf/                # capsule.glb, mars.glb
│  │  └─ svgs/
├─ src/
│  ├─ app/                    # Next.js app router pages
│  │  ├─ layout.tsx
│  │  ├─ page.tsx              # home (hero + about snapshot)
│  │  ├─ research/             # /research page
│  │  │  ├─ page.tsx
│  │  │  └─ [slug]/page.tsx    # project detail
│  │  ├─ publications/page.tsx
│  │  └─ contact/page.tsx
│  ├─ components/
│  │  ├─ ui/
│  │  │  ├─ Button.tsx
│  │  │  ├─ Card.tsx
│  │  │  ├─ Modal.tsx
│  │  │  └─ Icon.tsx
│  │  ├─ hero/
│  │  │  ├─ Hero.tsx
│  │  │  └─ Capsule3D.tsx      # R3F component for 3D capsule
│  │  ├─ about/
│  │  ├─ project/
│  │  └─ layout/
│  ├─ lib/                    # helpers (formatDate, api)
│  ├─ styles/                 # extra css and tailwind overrides
│  └─ data/                   # local JSON for projects/publications (or fetched)
├─ .next/
├─ package.json
└─ tailwind.config.js
```

---

## 3. Styling tokens & Tailwind config

**Color tokens (CSS variables)**

```css
:root{
  --space-bg: #0B0F17;
  --deep-charcoal: #12161D;
  --amber-start: #FF7A2E;
  --amber-end: #E25A00;
  --teal-accent: #58D6C9;
  --frost-white: #F5F8FA;
  --muted-text: #B8C1C9;
  --glass: rgba(255,255,255,0.04);
}
```

**Tailwind config (excerpt)**

```js
// tailwind.config.js
module.exports = {
  content: ['./src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        space: '#0B0F17',
        charcoal: '#12161D',
        amberStart: '#FF7A2E',
        amberEnd: '#E25A00',
        teal: '#58D6C9',
        frost: '#F5F8FA',
        muted: '#B8C1C9'
      },
      fontFamily: {
        display: ['Space Grotesk', 'Orbitron', 'ui-sans-serif'],
        body: ['Inter', 'system-ui']
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(90deg,var(--amber-start), rgba(0,0,0,0))'
      }
    }
  }
}
```

**Important utilities**
- `backdrop-filter: blur(8px)` for glass panels (include fallback for unsupported browsers). Use `-webkit-backdrop-filter` for Safari.
- Use `mix-blend-mode` for subtle glow overlays where needed.

---

## 4. Component breakdown & behaviors

### Global Layout & Shell
- `Header`: left-aligned small logo (YK monogram), right-aligned links: Home / Research / Publications / CV / Contact. Collapse into hamburger for < 900px.
- `Footer`: social links (Google Scholar, ORCID, GitHub, LinkedIn), copyright, small site map.

### Hero (Hero.tsx)
- Structure: 2-column on desktop (text left, 3D capsule right). On mobile stack vertically.
- Use `framer-motion` for the hero text entrance and for the CTA hover effect.
- 3D Component: `Capsule3D.tsx` loads `capsule.glb` with `useGLTF` (drei), lights (soft rim + fill), and a thin reflective material.
- Add a `prefers-reduced-motion` check. If reduced, show a static hero PNG instead.

### About panel
- Grid layout with left `MarsHUD` and right text block.
- `MarsHUD`: R3F or static Mars image with SVG HUD rings overlay. On hover animate ring strokes (stroke-dashoffset) or use CSS-based rotation.

### Project Card (Card.tsx)
- Props: `title, shortDesc, thumbnail, status, tags, slug`.
- Visual: glass card with subtle border (1px, rgba white), thumbnail top, content bottom with translucent band.
- Hover: translateY(-6px), border glow (box-shadow with amber or teal depending on tag).

### Project Detail
- Use server-side rendering for each project page (Next.js getStaticPaths/getStaticProps or app router equivalents) or fetch from a CMS.
- Left: 3D/visual component or video; Right: metadata and content.

### Publications list
- Paginated server-side list or client-side lazy-load. Each item: title, authors, venue, year, icons for PDF/BibTeX.

### Contact
- Form integrated with an email service or hosted function (Vercel Serverless, Netlify Forms, or Formspree).
- Bot-detection: hidden honeypot field + rate-limiter on serverless function.

---

## 5. 3D asset & R3F integration notes

- **Asset formats:** prefer `.glb` (GLTF binary) for easy loading. Provide DRACO-compressed versions to reduce size.
- **Loaders:** use `@react-three/drei`'s `useGLTF` and `useProgress` to show a loading ring.
- **Lights:** a warm orange fill + soft cool rim (teal) to match palette.
- **Performance:** use `dpr={[1,1.5]}` on canvas, `shadows` only if required, and `msaa` carefully. Use low-poly models for mobile fallback.
- **Fallback:** on mobile or `prefers-reduced-motion`, replace the canvas with an optimized PNG/WebP image.

---

## 6. Accessibility & internationalization

- **Contrast:** ensure all important text meets WCAG AA. Use the `frost` color on dark backgrounds and `muted` for secondary text.
- **Keyboard:** All interactive elements must be reachable by keyboard; visible focus states required.
- **ARIA:** Provide landmarks (`role="main"`, `role="navigation"`) and ARIA labels for the capsule canvas (`aria-label="Decorative 3D capsule"` if purely decorative). If interactive, implement full keyboard controls and descriptive label.
- **Language:** set `<html lang="en">`.
- **Reduce motion:** respect `prefers-reduced-motion` to disable or simplify animations.

---

## 7. Data management & CMS options

- If you want a simple static site: put `projects/` and `publications/` as JSON or MDX files in `src/data/` and build-time render.
- For dynamic editing: use a headless CMS (Sanity, Contentful, or Netlify CMS) and fetch content at build or run time.
- Store PDF publications in `public/assets/pubs/` with stable filenames.

---

## 8. SEO & metadata

- Each page: set descriptive `<title>`, `<meta name="description">`, and Open Graph tags (`og:image` for hero preview, `og:site_name = Yugansh Kanoje`).
- Create `sitemap.xml` and `robots.txt` at build time.

---

## 9. Testing & QA

- **Visual tests:** Storybook for components (optional) or Chromatic for visual regression.
- **Accessibility tests:** axe-core or pa11y.
- **Performance:** Lighthouse audits; ensure performance score > 70 for desktop and > 50 for mobile (3D will reduce mobile score unless optimized).
- **Cross-browser:** test Chrome, Safari (esp. backdrop-filter support), Firefox, Edge.

---

## 10. Build & deployment checklist

1. Optimize images (WebP, multiple sizes).
2. Export GLB models with Draco compression and generate mobile fallbacks (PNG).
3. Test `prefers-reduced-motion` and keyboard navigation.
4. Ensure sitemap and robots present. Add analytics (optional) with consent.
5. Deploy to Vercel; set environment variables for any serverless endpoints.
6. Monitor errors (Sentry) and performance (Lighthouse/SpeedCurve).

---

## 11. Example code snippets

**Hero layout (simplified React JSX)**

```tsx
export default function Hero(){
  return (
    <section className="min-h-screen grid grid-cols-1 md:grid-cols-2 items-center px-8 py-16 bg-space">
      <div>
        <h1 className="font-display text-6xl text-frost">YUGANSH\nKANOJE</h1>
        <p className="mt-6 text-muted max-w-xl">Exploring the Physics of Planets, Particles, and Intelligence.</p>
        <Button className="mt-8">Explore Research</Button>
      </div>
      <div className="relative">
        <Canvas className="w-full h-72 md:h-96">
          {/* R3F content loaded by Capsule3D */}
          <Suspense fallback={<div/>}>
            <Capsule3D />
          </Suspense>
        </Canvas>
      </div>
    </section>
  )
}
```

**Capsule3D (R3F simplified)**

```tsx
function Capsule3D(){
  const gltf = useGLTF('/assets/gltf/capsule.glb')
  return (
    <group>
      <mesh>
        <primitive object={gltf.scene} />
      </mesh>
      <ambientLight intensity={0.3} />
      <pointLight color={"#FF7A2E"} intensity={0.6} position={[2,2,2]} />
      <pointLight color={"#58D6C9"} intensity={0.2} position={[-2,1,0]} />
    </group>
  )
}
```

---

## 12. Figma / Designer handoff

- Provide the Figma file with pages: Home, Research Index, Project Detail, Publications, CV, Contact.
- Export color tokens, text styles, components (Buttons, Cards, Modals, Form Fields), and icons as SVG.
- Attach 3D models and notes about special effects (glow intensity, ring animations). If the 3D is not implemented in Figma, export hero as high-res PNG/WEBP for developer reference.

---

## 13. Deliverables & timeline (example)

- **Week 1:** Project kickoff, style tokens, static hero & about pages built.
- **Week 2:** Projects index + cards + project detail scaffolding. Integrate CMS or data files.
- **Week 3:** Publications, CV export, and contact form integration. Accessibility pass.
- **Week 4:** Polish animations, 3D performance tuning, final QA, and deploy.

---

## 14. Misc tips & gotchas

- Backdrop-filter (glass blur) is not supported in all browsers — provide semi-transparent fallback.
- 3D scenes can easily tank mobile performance — always include an image fallback and limit GLTF polycount.
- Avoid doing heavy post-processing in the fragment shader on mobile.
- Test with a slow network (throttling) and ensure the site loads critical content first.

---

## 15. Useful packages & versions (starter list)

- next@latest
- react@latest
- typescript
- tailwindcss
- framer-motion
- three
- @react-three/fiber
- @react-three/drei
- zustand or useContext (optional)


---

If you want I can now:
- Produce a **Figma-ready export** (a set of images for each major block) to drop into a Figma file; OR
- Generate **Tailwind tokens and full CSS file** for the exact colors/typography above; OR
- Create the **initial Next.js TypeScript repo scaffold** with minimal pages and components (I can produce the file list + key files to paste into your project).

Which would you like next?

