# AI Investment Research Agent — Project Report

## Overview
The AI Investment Research Agent is a React + Vite application that lets a user enter a company name and receive a concise invest/pass recommendation with supporting reasoning. The app combines a modern frontend experience with an AI-backed analysis workflow and a deterministic fallback system so it remains usable even without an API key.

## What the app does
- Accepts a company name from the user.
- Sends the request to a server-side research endpoint.
- Uses an AI model to generate a compact investment memo.
- Falls back to a heuristic scoring model when the AI provider is unavailable or quota-limited.
- Presents the outcome in a polished interface with:
  - recommendation
  - score
  - summary
  - rationale
  - catalyst
  - risk
  - confidence

## Core workflow
1. User enters a company name in the frontend.
2. The form submits the request to the API route.
3. The server calls the analysis logic.
4. The analysis engine either:
   - uses OpenAI through LangChain, or
   - uses the built-in fallback heuristic.
5. The result is returned to the UI and displayed in a structured report.

## Technologies used
### Frontend
- Vite
- React
- TypeScript
- Tailwind CSS

### Backend / API
- Express.js API server
- Node.js runtime

### AI / LLM
- LangChain.js
- OpenAI via LangChain
- JSON-based response parsing for structured outputs

### Quality and reliability
- Vitest for unit testing
- ESLint for linting
- Vite build pipeline for production verification

## Project structure
- src/App.tsx — main landing page
- src/components/investment-research-panel.tsx — interactive UI and report display
- server/index.ts — research API endpoint
- src/lib/research-agent.ts — analysis engine and fallback scoring
- src/lib/research-agent.test.ts — unit tests
- docs/llm-session-transcript.md — AI-assisted build session notes

## How the AI logic works
The analysis engine prioritizes a practical research style:
- It requests a short investment memo in JSON form.
- It parses the model output into a consistent format.
- It normalizes the data into the UI model.
- If the AI call fails, it gracefully falls back to a deterministic scoring heuristic.

## Why this design is useful
- It is fast and easy to use.
- It works both with and without an LLM key.
- It is easy to extend with more data sources, financial APIs, or richer reasoning prompts.
- It demonstrates a modern AI product pattern: UI + API + model integration + fallback logic.

## Verification status
The project was verified with:
- unit tests via Vitest
- production build via Vite
- linting via ESLint
