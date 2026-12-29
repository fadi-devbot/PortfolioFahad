# Fahad Manshad — Portfolio

Personal developer portfolio for **Fahad Manshad**, Software Engineer & Full Stack Developer based in Islamabad, Pakistan (Open to Remote).

Built with React, TypeScript, Vite, and Tailwind CSS, featuring a minimal dark interface, consistent `Inter` typography throughout, responsive layouts, scroll-reveal transitions, and SEO metadata — deployed on **Cloudflare Pages**.

[![Live Site](https://img.shields.io/badge/Live-fahad--manshad.pages.dev-0a0a0a?style=flat-square&logo=cloudflarepages&logoColor=white)](https://fahad-manshad.pages.dev)
[![React](https://img.shields.io/badge/React-19-1a1a1a?style=flat-square&logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-1a1a1a?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-7-1a1a1a?style=flat-square&logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-1a1a1a?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

**Live Portfolio:** [https://fahad-manshad.pages.dev](https://fahad-manshad.pages.dev)

---

## Sections

- **Hero & Navigation** — Fixed responsive header with mobile drawer, clear headline positioning, location, and direct CTAs.
- **About & Core Strengths** — Professional summary, key focus areas, and four core engineering strengths.
- **Work Experience** — Timeline covering Freelance Web Developer & UI/UX Designer (`2025 – Present`), Junior Solution Engineer at Sectem Technologies (`Feb 2026 – Nov 2026`), and Software Engineering Trainee (`Nov 2025 – Feb 2026`).
- **Projects** — Organized into Company Websites (Sectem Technologies), Client Websites, WordPress Websites, and Freelance & Personal Projects.
- **Technical Skills** — Marquee strip paired with categorized cards (`Languages`, `Frontend`, `Backend`, `Databases`, `Tools & Platforms`, `Other`).
- **Education & Languages** — Foundation University Islamabad (BS Computer Science, ongoing), ICS (Rawalpindi), and spoken languages (English, Urdu, Arabic).
- **Contact** — Direct email CTA alongside GitHub and LinkedIn links.

---

## Featured Projects

### Company Websites (Sectem Technologies)

| Project | Type | Stack / Focus | Link |
| --- | --- | --- | --- |
| **Interstate Electrical Contractors** | Company Website | Next.js, UI/UX, Local SEO, Conversion Design | [glendoraelectrician.com](https://glendoraelectrician.com) |
| **Xpertixe** | Company Website | Next.js, UX Strategy, UI Design, Scalable Architecture | [xpertixe.com](https://xpertixe.com) |
| **Sectem Technologies** | Company Website | Company site, industry pages & case studies | [sectem.com](https://sectem.com) |
| **ToolCRM / Callerly.ai / Contlify / SeeItOnYou** | Product Landing Pages | Responsive interfaces & production releases | [sectem.com](https://sectem.com) |

### Client Websites

| Project | Type | Stack / Focus | Link |
| --- | --- | --- | --- |
| **Rajgan Transport** | Client Website | Next.js, Responsive Design, Technical SEO | [rajgantransport.com](https://rajgantransport.com/) |

### WordPress Websites

| Project | Type | Stack / Focus | Link |
| --- | --- | --- | --- |
| **Nayyab Interior** | E-commerce Store | WordPress, WooCommerce | [nayyabinterior.com](https://nayyabinterior.com/) |
| **Sikka Paints** | E-commerce Store | WordPress, WooCommerce | [sikkapaints.com](https://sikkapaints.com/) |

### Freelance & Personal Projects

| Project | Category | Stack | Link |
| --- | --- | --- | --- |
| **Callerly.ai** | AI Voice Agent | Next.js, OpenAI API | [callerly.ai](https://callerly.ai) |
| **Gemini Chat Agent** | AI Chatbot | Cloudflare Workers, AI | [Live Demo](https://gemini-agent.fahad600969.workers.dev) |
| **Nexus Marketing** | Agency Landing Page | React, Tailwind CSS | [Live Demo](https://nexusmarketing.pages.dev/) |
| **The Culinary Atelier** | Restaurant Landing Page | Next.js, Framer Motion | [Live Demo](https://theculinaryatelier.pages.dev/) |
| **Construction Hub** | Product Landing Page | React, Cloudflare | [Live Demo](https://landingpage-5zq.pages.dev/) |
| **Chat Agent** | AI Chat Interface | JavaScript, Cloudflare Pages | [Live Demo](https://vanilla-chat-demo-tmpl-2jz.pages.dev/) |

---

## Project Structure

```text
PortfolioFahad/
├── index.html          # Page metadata and Open Graph tags
├── src/
│   ├── App.tsx         # Main portfolio layout and section data
│   ├── index.css       # Inter typography, dark theme tokens, animations
│   ├── main.tsx        # React entry point
│   ├── hooks/          # Custom hooks
│   ├── lib/            # Utility helpers
│   └── components/ui/  # shadcn/ui components
├── dist/               # Production build output
├── tailwind.config.js  # Tailwind CSS configuration
├── tsconfig.json       # TypeScript configuration
└── vite.config.ts      # Vite build configuration
```

---

## Local Development

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Type-check and build for production
npm run build

# Preview the production build locally
npm run preview

# Run ESLint
npm run lint
```

---

## Cloudflare Pages Deployment

This portfolio is deployed to **Cloudflare Pages** as a static Vite build.

| Setting | Value |
| --- | --- |
| **Project Name** | `fahad-manshad` |
| **Production URL** | [https://fahad-manshad.pages.dev](https://fahad-manshad.pages.dev) |
| **Build Command** | `npm run build` |
| **Build Output Directory** | `dist` |
| **Production Branch** | `main` |

To deploy updates via Wrangler CLI:

```bash
npm run build
npx wrangler pages deploy dist --project-name=fahad-manshad
```

Or connect the GitHub repository directly in the Cloudflare Dashboard under **Workers & Pages** using the build settings above for automatic deployments on every push to `main`.

---

## Contact

- **Email:** [fahadmanshad2@gmail.com](mailto:fahadmanshad2@gmail.com)
- **GitHub:** [github.com/fadi-bot](https://github.com/fadi-bot)
- **LinkedIn:** [linkedin.com/in/fahadmanshad](https://linkedin.com/in/fahadmanshad)
- **Portfolio:** [fahad-manshad.pages.dev](https://fahad-manshad.pages.dev)
