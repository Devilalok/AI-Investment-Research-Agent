# AI Investment Research Agent

A Next.js application that lets a user enter a company name and receive an AI-assisted invest/pass recommendation with supporting reasoning.

## What it does

- Accepts a company name from the UI.
- Sends the query to a server-side research route.
- Uses LangChain with OpenAI when an API key is available.
- Falls back to a deterministic heuristic analysis when no OpenAI key is configured.
- Returns a concise recommendation, score, summary, catalyst, and risk view.

## Run locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy the example environment file and add an OpenAI key if you want the AI path to run:
   ```bash
   cp .env.example .env.local
   ```
3. Start the app:
   ```bash
   npm run dev
   ```
4. Open http://localhost:3000

## Verify

- Unit tests: `npm test`
- Production build: `npm run build`

## LLM build transcript

A written log of the AI-assisted build session is available in [docs/llm-session-transcript.md](docs/llm-session-transcript.md).

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
