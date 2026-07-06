# AI Investment Research Agent

A polished React + Vite frontend with an Express backend that lets a user enter a company name and receive an AI-assisted invest/pass recommendation with supporting reasoning.

## What it does

- Accepts a company name from the UI.
- Sends the request to a server-side research endpoint.
- Uses LangChain with OpenAI when an API key is available.
- Falls back to a deterministic heuristic analysis when AI is unavailable or rate-limited.
- Returns a recommendation, score, summary, rationale, catalyst, risk, and confidence.

## Tech stack

- Frontend: React, Vite, TypeScript
- Backend: Express, Node.js
- AI: LangChain + OpenAI
- Testing/build: Vitest, Vite build

## Run locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a local environment file and add an OpenAI key if you want the AI path to run:
   ```bash
   cp .env.example .env.local
   ```
3. Start the app:
   ```bash
   npm run dev
   ```
4. Open the frontend in your browser. The Vite dev server will choose the next available port if 5173 is already in use.

## Verify

- Unit tests: `npm test`
- Production build: `npm run build`

## Project documents

- Detailed project report: [docs/project-report.pdf](docs/project-report.pdf)
- Decision and scoring guide: [docs/decision-scoring-guide.pdf](docs/decision-scoring-guide.pdf)

## Notes

- The app is designed to be resilient. If OpenAI quota or API access is unavailable, it still returns a fallback analysis.
- The backend uses a configurable port via `PORT` in `.env.local`.
# AI-Investment-Research-Agent
