# DSA Arena

A frontend-only DSA recognition and debugging game built with Next.js, TypeScript and browser localStorage.

## Run locally

```bash
npm install
npm run dev
```

## Add questions

Add a JSON file under `src/data/questions/`, then import it and append it to the `questions` array in `src/data/questions/index.ts`. The interface does not need to change.

### Pattern / problem question

```json
{
  "id": "pattern-002",
  "mode": "pattern",
  "title": "Recognize the pattern",
  "difficulty": "Medium",
  "topic": "Arrays",
  "language": "cpp",
  "prompt": "Study the code. Which pattern is being used?",
  "code": "int left = 0;\\nfor (int right = 0; right < n; right++) { /* ... */ }",
  "answer": "Sliding Window",
  "acceptedAnswers": ["Variable Size Sliding Window"],
  "hint": "Watch how the boundaries move.",
  "explanation": "Explain the reasoning.",
  "tags": ["arrays"]
}
```

### Debug question

Use `mode: "debug"` and add `expectedFix` containing one valid corrected C++ solution. The player types the corrected code. The checker ignores whitespace and capitalization but otherwise checks the submitted code against `expectedFix`, so keep the expected fix focused and deterministic.

## Game modes

- `pattern`: type the DSA pattern.
- `problem`: type the coding problem name.
- `debug`: rewrite the corrected code.

Difficulty values: `Easy`, `Medium`, `Hard`.

## Browser storage

Progress is stored locally in `localStorage` under `dsa-arena-stats`. It is per browser/device. No accounts, API routes or database are used.

## Deploy

Import this repository into Vercel and use the standard Next.js settings. Pushes to the connected branch trigger redeployment.
