# AteizaTech — AI Engineering & Cybersecurity Portfolio

Personal technology portfolio for **Abdulmumin Abubakar Sideeq** (`AteizaTech`), focused exclusively on **AI Engineering** and **Cybersecurity**.

## Technology Stack

- **Framework**: Next.js (App Router, TypeScript)
- **Styling**: Tailwind CSS v4 with dark/light theme tokens
- **Icons**: Lucide React
- **Forms & Validation**: React Hook Form + Zod (client and server validation)

## Application Routes

- `/` — Homepage (Hero, About preview, AI Engineering & Cybersecurity overviews, Projects, Research & Stack, Learning Journey, Contact)
- `/about` — Background, learning philosophy, and professional objectives
- `/ai-engineering` — AI Engineering learning focus, toolkit, and experiments
- `/cybersecurity` — Cybersecurity learning focus, toolkit, isolated lab showcase, and security projects
- `/projects` & `/projects/[slug]` — Filterable showcase (`All Projects`, `AI Engineering`, `Cybersecurity`, `Completed`, `In Progress`, `Upcoming`) and structured project documentation
- `/research` — Technical notes and lab write-ups
- `/learning` — Chronological timeline separating completed milestones, ongoing study, and future objectives
- `/contact` — Validated contact page backed by `POST /api/contact`

## Development Commands

```bash
npm install
npm run dev
npm run lint
npm run build
npx tsc --noEmit
```

## Environment Variables

Copy `.env.example` to `.env.local`:

- `NEXT_PUBLIC_SITE_URL` — Optional canonical URL for sitemap and metadata
- `RESEND_API_KEY` — Optional Resend API key for live contact email delivery
- `CONTACT_TO_EMAIL` — Destination inbox for contact submissions
- `CONTACT_FROM_EMAIL` — Verified sender address

## Deployment

Configured for `output: 'standalone'` in `next.config.ts` and ready for Node.js or Vercel deployment.
