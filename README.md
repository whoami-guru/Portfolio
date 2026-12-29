# Guruprasath R S — Personal Portfolio Website

A clean, responsive personal portfolio website built for **Guruprasath R S**, a Computer Science and Engineering (B.E.) student at **Sethu Institute of Technology**.

It showcases education, skills, projects, verified certificates, a printable/downloadable resume, and direct contact links — with **Light mode as default** and a **Dark mode toggle** in the navigation bar.

---

## Sections Included

- **Home** — Introduction, availability badge, profile photo, quick stats, social links, resume download, and resume preview.
- **About** — Short background in simple English and areas of interest.
- **Education** — Timeline featuring B.E. CSE (CGPA 9.23), HSC (85.33%), and SSLC (91.6%) with highlighted score badges.
- **Skills** — Filterable toolkit grouped into **Programming**, **Web & Databases**, **Tools & Systems** (including Word, Excel, PowerPoint), and **Hardware** (Arduino, Raspberry Pi Pico).
- **Projects** — Filterable cards with schematic previews, live demo links, and GitHub links:
  - [CodeViz — Code Visualizer](https://github.com/Guru-Madurai/CodeViz.git) ([Live Demo](https://codeviz.ai.studio/))
  - [Prompt-lab](https://github.com/whoami-guru/prompt-lab.git)
  - [Handbook-bot](https://github.com/whoami-guru/handbook-bot.git)
  - [Portfolio Website](https://github.com/whoami-guru/My_First_WebSite.git)
- **Certificates** — Filterable certificates with highlighted dates and scores, an in-app PDF viewer, download links, and verification links:
  - Data Analytics with Python — NPTEL (IIT Roorkee)
  - Java Programming — Infosys Springboard
  - Programming in Modern C++ (Elite) — NPTEL (IIT Kharagpur)
  - Generative AI Virtual Internship — EdVyro
- **Connect With Me** — Quick links to LinkedIn and GitHub.
- **Contact** — Working email compose form plus direct Gmail, GitHub, LinkedIn, and WhatsApp actions.

---

## Key Features

- **Light / Dark Theme Switch** — Defaults to Light theme and saves your choice in `localStorage`.
- **Smart Navigation Bar** — Sticky header with custom SVG **"G"** favicon, smooth left-to-right hover underline animation, direct active-section underline on click (without flashing links in between), and a mobile menu.
- **Resume Preview & PDF** — Includes both a printable in-app resume modal and a downloadable one-page PDF (`public/Guruprasath_R_S_Resume.pdf`).
- **Certificate PDF Viewer** — View, download, or open any uploaded certificate PDF directly from the page.
- **Subtle Animated Background** — Lightweight canvas node grid that respects `prefers-reduced-motion`.

---

## Tech Stack

- **React 19** & **TypeScript**
- **Vite 8**
- **Tailwind CSS v4**
- **Lucide React** (icons)
- **Google Fonts** (`Bricolage Grotesque`, `DM Sans`, `IBM Plex Mono`)

---

## Project Structure

```text
├── index.html                          # Entry HTML, metadata, fonts & favicon link
├── public/
│   ├── favicon.svg                     # Custom vector "G" monogram favicon
│   ├── Guruprasath_R_S_Resume.pdf      # Downloadable one-page resume PDF
│   └── assets/                         # Profile photo and uploaded certificate PDFs
├── src/
│   ├── main.tsx                        # React root entry point
│   ├── App.tsx                         # Theme state, scroll tracking & modal wiring
│   ├── index.css                       # Tailwind v4 tokens, dual-theme vars & print rules
│   ├── data/
│   │   └── portfolio.ts                # Profile, education, skills, projects & certificates data
│   └── components/
│       ├── AmbientGrid.tsx             # Subtle animated node background canvas
│       ├── Navbar.tsx                  # Sticky header with theme toggle & mobile menu
│       ├── PortfolioSections.tsx       # All page sections and interactive filters
│       ├── ProjectCardVisual.tsx       # Custom visual headers for project cards
│       ├── CertificateModal.tsx        # In-app certificate PDF preview modal
│       └── ResumeModal.tsx             # Printable & downloadable resume preview modal
├── package.json
└── vite.config.ts
```

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`.

### 3. Type-check & build for production

```bash
npm run lint
npm run build
```

### 4. Preview the production build

```bash
npm run preview
```

---

## Customizing Content

All personal details, education entries, skills, projects, certificates, and social links are stored in one place:

- Edit **`src/data/portfolio.ts`** to update text, links, or add new projects and certificates.
- Replace **`public/Guruprasath_R_S_Resume.pdf`** whenever you update your resume PDF.
- Replace **`public/favicon.svg`** to change the site icon.

---

## Contact

- **Email:** [guruprasathsg74@gmail.com](mailto:guruprasathsg74@gmail.com)
- **GitHub:** [github.com/whoami-guru](https://github.com/whoami-guru)
- **LinkedIn:** [linkedin.com/in/guruprasath-r-s-595a0b3a8](https://www.linkedin.com/in/guruprasath-r-s-595a0b3a8/)
- **WhatsApp:** +91 9042459325
