# DSA Arena

A frontend-only DSA recognition and debugging game built with Next.js, TypeScript and browser localStorage.

## Run locally

```bash
npm install
npm run dev
```

## Add or update questions

**All game content lives in one file: `src/data/questions/question-bank.json`.** Add a new object to its array, edit an existing object, commit and redeploy. You do not need to touch the UI or TypeScript files.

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

Use `"mode": "debug"` and include `expectedFix` with one valid corrected C++ solution. The player rewrites the code. The checker ignores whitespace and letter case, but preserves punctuation and operators. Add `acceptedFixes` as an array when you want to accept multiple valid implementations.

### Supported values

- `mode`: `pattern`, `problem`, or `debug`
- `difficulty`: `Easy`, `Medium`, or `Hard`
- `language`: currently `cpp`

Every question needs a unique `id`, `title`, `topic`, `prompt`, `code`, `answer`, `hint`, `explanation`, and `tags`. Use `acceptedAnswers` for alternate typed answer spellings. Debug questions also need `expectedFix`.

## Features

- Typed pattern and problem-name recognition (not multiple choice).
- Corrected-code submission for debugging rounds.
- Difficulty and topic filters.
- Random question order without repeats until the available pool is exhausted.
- Review incorrectly answered questions.
- Browser-only progress stored in localStorage under `dsa-arena-stats`.

No database, API routes, authentication or server-side persistence.

## Deploy

Import this repository into Vercel and use the standard Next.js settings. Pushes to the connected branch trigger redeployment.
