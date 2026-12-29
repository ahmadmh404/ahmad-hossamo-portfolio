# Ahmad Hossamo: Engineering Portfolio

A static portfolio with architecture case studies for production-style systems. Full-Stack Software Engineer with AI integration where it helps.

## Case studies

- **Hamsah** (In Progress): Arabic parenting mobile app with a layered Hono API, Clerk auth, and a server-verified Parent Gate. [Repo](https://github.com/ahmadmh404/hamsah-platform)
- **MeawTube**: video platform with asynchronous AI pipelines. [Demo](https://youtube-clone-chi-fawn.vercel.app/) · [Code](https://github.com/ahmadmh404/youtube-clone)
- **AI-Powered Job Board**: resume summarization and applicant ranking on background workflows. [Demo](https://ai-powered-job-board-ten.vercel.app/) · [Code](https://github.com/ahmadmh404/ai-powered-job-board)

## How it is built

- Next.js App Router with static export: no database and no runtime server.
- All content lives in typed files under `src/data/` and is validated with Zod at build time, so a missing field or malformed link fails the build.
- Tailwind CSS and shadcn/ui.

## Run it

```bash
bun install
bun run dev
bun run test
bun run build
```
