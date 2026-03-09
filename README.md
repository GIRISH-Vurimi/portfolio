# Next-Level AI & Systems Portfolio

> **Production-ready portfolio** built with Next.js 14, TailwindCSS, and Framer Motion — showcasing ML engineering, LLM systems, and printing backends.

## ✨ Features

- **Animated Hero** — Canvas particle network, typewriter headline, AI tagline generator
- **5 Pages** — Home, About (timeline), Projects (filterable grid), Playground, Contact
- **Live AI Playground** — Calls OpenAI-compatible API, mock fallback if no key
- **Printing Backend Visualizer** — Animated real-time job queue simulator
- **API Routes** — `/api/playground` (LLM proxy + rate limit + safety) and `/api/contact` (email + Slack)
- **Accessibility First** — Skip link, ARIA labels, keyboard nav, WCAG AA colors
- **Glassmorphism UI** — Dark theme with teal/violet design tokens, Framer Motion animations

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ ([nodejs.org](https://nodejs.org))
- npm 9+

### Install & Run

```bash
# 1. Install dependencies
npm install

# 2. Copy env template
cp .env.local.example .env.local
# Edit .env.local with your values (see below)

# 3. Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## ⚙️ Environment Variables

Copy `.env.local.example` → `.env.local` and fill in:

| Variable | Description | Required |
|---|---|---|
| `OPENAI_API_KEY` | OpenAI API key for live playground | No (mock mode works without it) |
| `OPENAI_MODEL` | Model to use (default: `gpt-4o-mini`) | No |
| `CONTACT_EMAIL` | Email address to receive contact form submissions | No |
| `SMTP_HOST` / `SMTP_USER` / `SMTP_PASS` | SMTP credentials for sending email | No |
| `SLACK_WEBHOOK_URL` | Slack webhook for contact form notifications | No |
| `NEXT_PUBLIC_SITE_URL` | Your deployed URL | No |
| `NEXT_PUBLIC_CALENDLY_URL` | Your Calendly link | No |

> The playground works in **mock mode** without any API key — safe to deploy right away.

## 🗂️ Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout (SEO, fonts, skip link)
│   ├── page.tsx            # Home / Hero page
│   ├── about/page.tsx      # About + timeline
│   ├── projects/page.tsx   # Projects grid + visualizer
│   ├── playground/page.tsx # AI playground
│   ├── contact/page.tsx    # Contact form
│   ├── not-found.tsx       # 404 page
│   └── api/
│       ├── playground/route.ts   # LLM proxy + rate limit + safety
│       └── contact/route.ts      # Contact form handler
├── components/
│   ├── Header.tsx          # Sticky animated nav
│   ├── Footer.tsx          # Footer with social links
│   ├── Hero.tsx            # Canvas bg + typewriter + AI taglines
│   ├── ProjectCard.tsx     # Hover card with impact metrics
│   ├── Timeline.tsx        # Animated alternating timeline
│   ├── Playground.tsx      # Chat UI with preset prompts
│   ├── PrintingVisualizer.tsx  # Animated job queue
│   ├── ContactForm.tsx     # Validated form with honeypot
│   └── ui/
│       ├── Button.tsx      # Multi-variant button
│       ├── Badge.tsx       # Tag/pill component
│       └── Section.tsx     # InView-triggered section + SectionTitle
├── data/
│   ├── projects.ts         # Project showcase data
│   └── timeline.ts         # Career timeline data
├── lib/
│   ├── llm.ts              # OpenAI-compatible LLM client + mock
│   ├── rateLimit.ts        # In-memory rate limiter
│   ├── safety.ts           # Prompt safety checker + PII redaction
│   ├── motionVariants.ts   # Framer Motion reusable variants
│   └── utils.ts            # cn(), formatDate(), truncate()
└── styles/globals.css      # Design tokens, glassmorphism, animations
```

## 🎨 Personalization

1. **Your info** — Update names, links, and copy in `src/data/projects.ts`, `src/data/timeline.ts`, `src/components/Header.tsx`, and `src/components/Footer.tsx`
2. **Headshot** — Add `public/images/headshot.png` (the About page currently uses an emoji placeholder)
3. **Resume** — Add your PDF at `public/resume.pdf`
4. **Calendly** — Set `NEXT_PUBLIC_CALENDLY_URL` in `.env.local`

## ☁️ Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push to GitHub
2. Import repo in [vercel.com/new](https://vercel.com/new)
3. Add env variables in Vercel dashboard
4. Deploy — done!

## 📝 Adding Projects

Edit `src/data/projects.ts` — add a new object to the `projects` array:

```ts
{
  id: 'my-new-project',
  title: 'My New Project',
  tagline: 'One-line description',
  description: 'Short paragraph for the card',
  longDescription: 'Full detail...',
  tags: ['Tag1', 'Tag2'],
  tech: ['Python', 'React'],
  impact: ['Metric 1', 'Metric 2'],
  github: 'https://github.com/...',
  featured: false,
  domain: 'ml', // 'ml' | 'llm' | 'printing' | 'generative' | 'systems'
}
```

## 🛡️ Security Notes

- Playground prompts are safety-checked server-side (blocklist + length limit)
- PII is redacted before logging
- Contact form uses a honeypot field for bot protection
- Rate limiting: 10 requests/60s per IP (configurable via env vars)

## 📄 License

MIT
