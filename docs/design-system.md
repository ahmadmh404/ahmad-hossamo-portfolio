# Design System — Proof-Backed Engineering Portfolio

## 1. Aesthetic Direction

- **Documentation-Grade:** Structured like Stripe Docs or Linear’s engineering blog—crisp hierarchy, high information density, zero fluff.
- **High-Signal & Technical:** Monospace metadata, architectural flow diagrams, and inspectable code/schema blocks take center stage over decorative visuals.
- **Calm & Restrained:** High-contrast typography and disciplined whitespace without gradients, floating blobs, or scroll-jacking motion.
- **Artifact-First:** Every visual container exists to showcase verifiable system architecture, live demos, or source repositories.

---

## 2. Color Palette (Light & Dark Modes)

Mapped directly to Shadcn/UI CSS variables (`app/globals.css`). Designed for crisp reading contrast and subtle 1px structural borders rather than heavy drop shadows.

### Light Mode (`:root`)

| Token                    | Hex       | Role                                                                  |
| :----------------------- | :-------- | :-------------------------------------------------------------------- |
| `--background`           | `#FAFAFA` | Crisp off-white canvas (reduces glare during deep technical reading)  |
| `--foreground`           | `#09090B` | Deep zinc ink for primary headings and body copy                      |
| `--card`                 | `#FFFFFF` | Pure white surface for case study cards and diagram containers        |
| `--card-foreground`      | `#09090B` | Primary text inside cards                                             |
| `--primary`              | `#18181B` | High-contrast charcoal for primary CTAs (`View Live`, `Inspect Repo`) |
| `--primary-foreground`   | `#FAFAFA` | Crisp white text on primary buttons                                   |
| `--secondary`            | `#F4F4F5` | Subtle zinc tint for tech stack pills and inactive tabs               |
| `--secondary-foreground` | `#27272A` | Muted dark text on secondary surfaces                                 |
| `--muted`                | `#F4F4F5` | Background for inline code snippets and diagram nodes                 |
| `--muted-foreground`     | `#52525B` | Secondary metadata (dates, roles, architectural annotations)          |
| `--accent`               | `#E4E4E7` | Hover states on interactive rows and link triggers                    |
| `--accent-foreground`    | `#09090B` | Active text on hover surfaces                                         |
| `--border`               | `#E4E4E7` | 1px hairline structural dividers between sections and diagram blocks  |

### Dark Mode (`.dark`)

| Token                    | Hex       | Role                                                        |
| :----------------------- | :-------- | :---------------------------------------------------------- |
| `--background`           | `#09090B` | Deep obsidian-zinc background                               |
| `--foreground`           | `#FAFAFA` | Crisp off-white primary text                                |
| `--card`                 | `#111113` | Elevated surface for case study cards and system diagrams   |
| `--card-foreground`      | `#FAFAFA` | Primary text inside cards                                   |
| `--primary`              | `#FAFAFA` | High-contrast white for primary artifact triggers           |
| `--primary-foreground`   | `#09090B` | Dark text on primary buttons                                |
| `--secondary`            | `#1C1C1F` | Dark zinc tint for tech stack badges and secondary controls |
| `--secondary-foreground` | `#E4E4E7` | Crisp light text on secondary badges                        |
| `--muted`                | `#18181B` | Surface for code blocks and diagram backgrounds             |
| `--muted-foreground`     | `#A1A1AA` | Muted silver for dates, labels, and system annotations      |
| `--accent`               | `#27272A` | Hover states on interactive rows and buttons                |
| `--accent-foreground`    | `#FAFAFA` | Active text on hover surfaces                               |
| `--border`               | `#27272A` | Subtle 1px structural borders                               |

---

## 3. Typography System

Paired via `next/font/google` for zero layout shift (`CLS = 0`).

- **UI & Prose Sans (`--font-sans`):** `Inter` — Clean geometric grotesque for headings, architectural narratives, and trade-off explanations.
- **Technical Monospace (`--font-mono`):** `JetBrains Mono` — Used for tech stack tags, system diagram labels, API/pipeline steps, dates, and code snippets.

### Scale & Measure Rules

| Element                         | Font                   | Size / Line Height         | Tracking   | Measure (`ch`)                                      |
| :------------------------------ | :--------------------- | :------------------------- | :--------- | :-------------------------------------------------- |
| **Page Title (`H1`)**           | `Inter` (600)          | `2.25rem` (36px) / `1.2`   | `-0.025em` | Max `45ch`                                          |
| **Section Heading (`H2`)**      | `Inter` (600)          | `1.5rem` (24px) / `1.3`    | `-0.02em`  | Max `55ch`                                          |
| **Subsection (`H3`)**           | `Inter` (500)          | `1.125rem` (18px) / `1.4`  | `-0.01em`  | Max `60ch`                                          |
| **Body Prose**                  | `Inter` (400)          | `1rem` (16px) / `1.65`     | `0em`      | **Max `68ch`** (strictly enforced for scannability) |
| **Technical Metadata / Badges** | `JetBrains Mono` (400) | `0.8125rem` (13px) / `1.5` | `0em`      | Unbounded (wraps cleanly)                           |
| **Code & Diagram Nodes**        | `JetBrains Mono` (400) | `0.875rem` (14px) / `1.6`  | `0em`      | Bounded horizontal scroll container                 |

---

## 4. Non-Negotiable UX & Tactile Rules

1. **Zero Unbacked Claims (Artifact-First Rule):** Every technical skill, project highlight, or architectural claim must link directly to a verifiable artifact (live demo URL, GitHub repo URL, or inspectable system diagram). If a URL is not yet supplied, render an explicit disabled badge (`Link Pending` / `Private Repo`)—never `#` or broken links.
2. **Zero Runtime Backend Dependencies:** Every route compiles as static HTML (SSG) at build time from validated local TypeScript data files. No database calls, no contact form mailers, and no AI chatbot widgets.
3. **Contained Diagrams & Code Blocks:** On mobile viewports (`375px`), system architecture diagrams and code blocks must never cause horizontal page scroll. They must either reflow vertically or scroll inside an explicit `overflow-x-auto` container with a subtle border.
4. **One-Click Frictionless Contact:** Copying `ahmadhossamo789@gmail.com` must execute in a single click with immediate visual confirmation (`Copied` state via Shadcn `Tooltip`/button state), paired alongside direct `mailto:`, GitHub, LinkedIn, and PDF resume links.

---

## 5. Shadcn/UI Component Mapping

Keep component overhead minimal and predictable:

| App Feature                                 | Shadcn Primitive     | Implementation Constraint                                                                                          |
| :------------------------------------------ | :------------------- | :----------------------------------------------------------------------------------------------------------------- |
| **Case Study Architecture / Code Views**    | `Tabs`               | Switch cleanly between `System Flow Diagram`, `Trade-Offs & Failure Modes`, and `Implementation Snippet`.          |
| **Tech Stack & Status Indicators**          | `Badge`              | Display verified stack tags (`Next.js`, `Inngest`, `tRPC`, `Upstash`) and explicit `Live` / `Link Pending` states. |
| **Case Study Cards & Diagram Frames**       | `Card`               | Flat 1px border (`border-border`), zero heavy shadows, structured header/content/footer layout.                    |
| **One-Click Email Copy Feedback**           | `Button` + `Tooltip` | Triggers `navigator.clipboard.writeText()` and swaps icon from `Copy` to `Check` for 2 seconds.                    |
| **Quick Project / Section Jump (Optional)** | `Command` (`Cmd+K`)  | Instant client-side keyboard navigation across projects, experience, and contact actions (zero network fetch).     |
| **Mobile Navigation Drawer**                | `Sheet`              | Clean slide-out navigation on mobile viewports for jumping between Overview, Case Studies, and Resume.             |
| **Section Dividers**                        | `Separator`          | Crisp 1px horizontal rules separating Overview, Selected Systems, Experience, and Education.                       |
