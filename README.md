# Gokul R. — Portfolio

Personal portfolio site for **Gokul R.**, Hardware Reliability & Embedded Systems Engineer.

> Building hardware whose arithmetic is as trustworthy as the silicon it switches.

**Live site:** https://gokulr2003.github.io/GokulR_Portfolio.github.io/

---

## Highlights

- **FPGA / RTL · Fault Tolerance** — Zero-DSP concurrent error detection FIR/MAC datapath (manuscript under review, Elsevier)
- **Edge AI** — INT8-quantized CNN for ECG classification, published in *Scientific Reports* (Nature Portfolio, Q1). DOI: [10.1038/s41598-026-55382-3](https://doi.org/10.1038/s41598-026-55382-3)
- **Power electronics** — CCM Boost PFC (220V AC → 400V DC), synchronous buck converter with embedded protection logic
- **Tooling** — JSON → Verilog/VHDL generator (94.5% dev-time reduction in a 45-student classroom trial)

## Tech stack

- [Next.js 16](https://nextjs.org/) (Turbopack, static export)
- React 19, TypeScript
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/) for animation
- Deployed via GitHub Pages + GitHub Actions

## Local development

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Production build

```bash
npm run build      # static export to ./out/
```

The deploy workflow at [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds and publishes to GitHub Pages on every push to `main`.

## Project structure

```
app/                              Next.js App Router entry, layout, global styles
components/
  Navbar.tsx
  BlueprintGrid.tsx               Page background (graph paper + grain + corner crosshairs)
  TitleBlock.tsx                  CAD-style section headers
  Panel.tsx                       Corner-bracketed content frames
  DatapathHero.tsx                Hero animation: FIR/MAC datapath with fault injection
  DatapathInteractive.tsx         Project 1: hover-to-inspect block diagram
  sections/
    Hero.tsx
    About.tsx
    Research.tsx
    Projects.tsx
    Experience.tsx
    Skills.tsx
    Currently.tsx
    Contact.tsx
lib/asset.ts                      Helper to prefix /public asset URLs with basePath
public/                           Static assets (CV PDF, profile photo)
```

## Contact

- Email: gokulr200305@gmail.com
- LinkedIn: [linkedin.com/in/gokul-2005r](https://www.linkedin.com/in/gokul-2005r/)
- GitHub: [github.com/GokulR2003](https://github.com/GokulR2003)
