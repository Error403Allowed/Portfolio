# Shrravan Balamurugan | Portfolio

Personal portfolio built with Next.js, TypeScript and Tailwind CSS.

- AI assistant: `/api/chat` (Groq), grounded in `data/portfolio.json`
- Contact form: `/api/email` (Formspree)
- Content lives in `data/portfolio.json` and `data/systems.ts`

## Run locally

```bash
npm install
cp .env.example .env.local   # add your Groq key(s)
npm run dev
```

## Environment variables

| Name | Purpose |
|---|---|
| `GROQ_API_KEY_1`, `GROQ_API_KEY_2` | Groq keys (round-robin) |
| `GROQ_MODEL` | Optional comma-separated model list |
| `FORMSPREE_ENDPOINT` | Optional, contact form endpoint |

The previous Vite version of this site is kept on the `legacy-vite` branch.
