# ELI5 Bot — OpenAI Version
Explain any topic like I'm 5, powered by OpenAI's gpt-5.4-mini.

Built with: Next.js · Tailwind CSS · OpenAI SDK

## Run locally
- Clone the repo
- Add `OPENAI_API_KEY` to `.env.local`
- `npm install && npm run dev`

## Error Fix related to "--turbopack"
- Delete `.next` folder & `package-lock.json`
- then Run `npm run dev` should fix the issue.