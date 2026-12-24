# DSA Arena

A lightweight, frontend-only DSA quiz game built with Next.js, TypeScript and browser localStorage.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Add a question

1. Create a JSON file in `src/data/questions/`.
2. Follow the schema below.
3. Import the JSON file in `src/data/questions/index.ts` and add it to the `questions` array.
4. Commit and redeploy. No UI code changes are needed.

### Question schema

```json
{
  "id": "pattern-002",
  "mode": "pattern",
  "title": "Recognize the pattern",
  "difficulty": "Medium",
  "topic": "Arrays",
  "language": "cpp",
  "prompt": "Which pattern is used?",
  "code": "int left = 0;\\nfor (int right = 0; right < n; right++) { /* ... */ }",
  "options": ["Sliding Window", "Two Pointers", "Binary Search", "Prefix Sum"],
  "answer": "Sliding Window",
  "hint": "Watch how the boundaries move.",
  "explanation": "Explain the reasoning here.",
  "tags": ["arrays"]
}
```

### Supported modes

- `pattern`: identify the DSA pattern.
- `problem`: identify the coding problem.
- `debug`: identify the bug.

### Difficulty

Use `Easy`, `Medium` or `Hard`.

## Progress storage

Progress is stored in the browser under the localStorage key `dsa-arena-stats`. It is local to each browser/device and can be cleared by clearing site data.

## Deployment

Import the GitHub repository into Vercel. Use the default Next.js build settings. Every push to the connected deployment branch triggers a new deployment.

## Architecture

- `app/`: Next.js application and styles.
- `src/data/questions/`: question bank and typed registry.
- No API routes, database, authentication or server-side persistence.
