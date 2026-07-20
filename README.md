# Cessfit — Serdivan / Sakarya

Boutique 1-on-1 Pilates, Yoga & Personal Training atelier landing page.

**Stack:** Next.js 14 (App Router) · Tailwind CSS v3 · Framer Motion · lucide-react · TypeScript

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

---

## ⚠️ Two assets still need to be supplied

### 1. `public/logo.png` — currently a temporary stand-in

The real Cessfit logo was **not present** in the project when this was built. The
`public/logo.png` in the repo is a generated placeholder so the layout renders
instead of showing broken images.

**Replace `public/logo.png` with the real logo file.** Nothing else needs to
change — the path is referenced from the Navbar, Hero, Footer, favicon and OG
image. A transparent PNG, roughly 840×280, works best.

### 2. Studio photography

Every photo slot renders an on-brand placeholder (greige plate + ink line motif
+ a faint label). Drop real photos into `public/images/` and pass `src` to the
matching `<AtelierImage />` — that single prop is the whole swap:

```tsx
<AtelierImage
  src="/images/reformer.jpg"   // ← add this line
  alt="Reformer & Mat Pilates — Cessfit stüdyo görseli"
  shape="arch"
/>
```

| Where | File | Slot |
| --- | --- | --- |
| `components/Practices.tsx` | 4 entries | Reformer, Yoga, Antrenman, Stüdyo detayı |
| `components/Founder.tsx` | 1 entry | Cess portresi (`tone="dark"`) |

---

## Design system

Sampled from the logo — warm handmade paper, ink linework, one whisper of sage.

| Token | Hex | Use |
| --- | --- | --- |
| `paper` | `#F3EEE6` | page canvas |
| `surface` | `#FBF8F3` | soft warm white sections |
| `greige` | `#E7E0D5` | secondary surface / testimonials |
| `ink` | `#1A1712` | text & line art |
| `taupe` | `#7A7266` | muted body text |
| `sage` | `#8A9A82` | hairline underlines, active dots — never a fill |
| `inkblock` | `#211D17` | the single dark editorial band (Founder) |

**Type:** Fraunces 300/400 (display) · Mulish 300/400 (body) · Parisienne
(script — used exactly 3 times: hero, founder, "nefes al").

**Separators** are 1px ink hairlines and hand-drawn `InkLine` motifs, not
shadows or boxes.

### `components/InkLine.tsx`

The brand's atomic decorative unit — a single-stroke SVG that draws itself
(`pathLength: 0 → 1`) on viewport entry.

```tsx
<InkLine variant="divider" stroke="#1A1712" strokeWidth={1} className="w-full" />
```

Variants: `figure` · `divider` · `glyph` · `arc` · `breath` · `leaf`

---

## Notes for future edits

- **Turkish uppercase.** The page is `lang="tr"`, where CSS
  `text-transform: uppercase` maps `i` → `İ`. English strings that pass through
  an uppercase style (`TRAINING`, `INSTRUCTOR`, `TRAINER`, `INSTAGRAM`) are
  therefore written **pre-uppercased** in the source. Turkish strings are left
  cased so they uppercase correctly (`Değerlendirmeler` → `DEĞERLENDİRMELER`).
- **Motion.** Shared variants live in `lib/motion.ts`. Everything honours
  `useReducedMotion()` — draw-ons render complete, reveals render instant, and
  the testimonial carousel stops auto-rotating.
- **Recovery copy** is deliberately framed as supportive movement work
  alongside the member's own recovery, with a non-clinical disclaimer at the
  foot of `Practices.tsx`. It makes no medical or healing claim — please keep
  it that way.
- **Contact details** live in `Contact.tsx`, `Footer.tsx`, `MobileCallBar.tsx`
  and the JSON-LD block in `app/layout.tsx`. Update all four together.
