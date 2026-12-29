# 0004. Artifact Links and Diagrams

**Date**: 2026-12-11

Part of [0001 Portfolio Core](index.md). This child owns scope feature 6 and defines the two shared proof components: the artifact link and the flow diagram viewer.

## Summary

Every claim on the site ends in one of two honest states: a real link a reviewer can open, or a clear badge saying the link is pending or the repo is private. Beside those links, each case study shows its system flow as clickable steps, where picking a step reveals how data moves and how failures are handled.

## Requirements

**User stories**:

1. As a senior engineering lead, I want every demo and repo link to either open or plainly say why it cannot, so that I never wonder whether a missing link was an oversight.
2. As a senior engineering lead, I want to step through a system flow and read the contract at each hop, so that I can judge the architecture without a diagram legend hunt.

**Acceptance criteria**:

1. **AC-1**: One artifact link component renders all demo, repo, and social links site wide. Available links render a real anchor opening in a new tab with safe relationship attributes. Pending links render a disabled badge reading Link pending. Private links render a disabled badge reading Repo private. The component never renders a placeholder address or an empty href. The resume navigation entry is not handled by this component. It is an ordinary internal link to the resume page, supplied by the screen design that shows it. (2026-12-28: the component is also used on the experience page for tool and repo chips; this keeps the one-component rule. Callers may pass `buttonAppearance` for rail and chip styling, with the state still owned here.)
2. **AC-2**: Link labels are fixed and honest: Live demo, Source repository, GitHub, and LinkedIn. The component accepts the label as a prop so callers stay explicit. No Resume label exists here, because that navigation entry points at an internal page. (2026-12-28: the label prop is a closed union of those four strings, so a caller cannot pass a new label. The case study rail and home cards now pass `Live demo` and `Source repository`; they previously passed `Open Live Demo` and `Open Repository`, which AC-2 did not allow.)
3. **AC-3**: The flow viewer renders each flow step as a real button showing its layer and label. Activating a step shows that step detail text (its data contract and failure handling note) in a panel beside or below the steps. The first step is selected by default.
4. **AC-4**: Layer names shown to readers are plain words: Client, API, Queue, AI, Database. The stored layer values stay client, api, queue, ai, db. (2026-12-28: `ai` mapped to "AI Worker" in code; fixed to "AI" and covered by tests.)
5. **AC-5**: At 375px wide, the flow viewer and every code block scroll inside their own containers and wrap text inside panels. The page itself shows zero sideways scroll.
6. **AC-6**: Both components match their screen images under screenshot comparison, including one selected flow step state. Disabled badges are not focusable and do not act as buttons. (2026-12-28: checked live in a headless browser at 1280px and 375px on the built export: flow steps are buttons with the first pressed by default, click and Enter both switch the detail panel, the step row scrolls inside its own box (765px content in 293px at 375px), the code block scrolls inside its own box (991px content in 291px), and the page has 0px sideways scroll. No pending or private badge exists in the current data, so the badge states were verified by unit test instead, including that the badge is a span with no role, no tabindex, no handler, and cannot take focus.)

## Decision

**Chosen option**: one artifact link component with three states, and one client side flow viewer with button steps and a detail panel, both matching `docs/types.ts` (`ArtifactLink`, `FlowViewerProps`, `SystemFlowNode`) (basis: `docs/types.ts`, component contracts already defined with the never render a placeholder href rule; `docs/project-doc.md`, missing links visibly disabled instead of fake addresses).

Inline rationale: links are the credibility surface of this site, so one component with three states makes the honest path the only path. Clickable steps win over a static picture because each step already carries a detail field, and a picture would strand that proof. Runner up for diagrams was a fixed list with notes under each step. It lost because the types file defines an optional controlled selection contract, and the screen image shows a selectable flow. Runner up for links was hiding missing links. It lost because a reviewer cannot tell pending from forgotten, which is the exact doubt the proof backed rule exists to remove.

## Feature design

**Data model sketch**: consumes `ArtifactLink` values (address plus state) and `SystemFlowNode` lists from child spec 0001. No new fields. Labels come from callers using the fixed list in AC-2.

**State transitions**: flow selection moves between step ids inside the viewer local state. Disabled badges have no state transitions because they never respond to input.

**API surface** (component props, no network surface):

| Component | Props | Behavior |
|---|---|---|
| ArtifactLink | link value, label text | available renders an anchor in a new tab. Pending and private render badge spans |
| FlowViewer | step list, optional selected step id, optional selection callback | renders step buttons and the detail panel for the selected step |

**Value sourcing**:

| Action | Value produced or shown | Source |
|---|---|---|
| Render a link | destination address | the link value address field, present only in the available state |
| Render a badge | Link pending or Repo private text | the link state field, wording fixed by this spec |
| Render flow steps | layer name and step label per button | stored layer value mapped to a plain name, plus the label field |
| Render the detail panel | data contract and failure note | the selected step detail field |
| Choose the default step | first step in list order | flow step list order from the data entry |

**Key invariants**:

1. The anchor branch renders only when state is available and the address is present. Both conditions are checked by validation upstream and again at render time.
2. Badges render as plain spans. They take no click handler, no tab stop, and no pointer cursor.
3. Step buttons are native buttons, so keyboard focus and activation work without extra code. The detail panel updates on selection and stays readable without JavaScript beyond the viewer leaf.

**Security model**: external anchors use `target="_blank"` with `rel="noopener noreferrer"`, so a destination page cannot reach back into this tab. Addresses come only from validated data entries. No user input reaches these components.

**Configuration required**: none.

**Critical test scenarios**:

1. Happy path: open a case study with an available demo link and confirm it opens the real destination in a new tab, verifies **AC-1**.
2. Failure case: render a pending demo link and a private repo link. Both show badges, neither responds to clicks, and view source shows no placeholder address, verifies **AC-1**, **AC-6**.
3. Interaction case: click and keyboard activate each flow step. The detail panel text changes to the matching step detail each time, verifies **AC-3**.
4. Small screen case: at 375px wide, scroll the flow area sideways inside its container while the page stays fixed, verifies **AC-5**.

## Build plan

1. Build the artifact link component at `src/components/shell/artifact-link.tsx` with the three states and the fixed label list, satisfies **AC-1**, **AC-2**.
2. Build the flow viewer with step buttons, layer name mapping, default selection, and the detail panel, satisfies **AC-3**, **AC-4**.
3. Add mobile containment (scrollable containers, wrapping panel text) to the viewer and to code blocks from child spec 0003, satisfies **AC-5**.
4. Run screenshot comparison for badge states and one selected step state at desktop width and 375px, satisfies **AC-6**.
5. (2026-12-28) Give `ArtifactLink` a default outline surface for `buttonAppearance` so a rail repo button with no caller class still looks like a button; pass the fixed labels from the rail and cards; map the `ai` layer to "AI"; add tests for the non-focusable badge and the AI and Database layer labels, satisfies **AC-1**, **AC-2**, **AC-4**, **AC-6**.

## Consequences

**Positive**:

1. One component carries the whole no dead links promise, so any future screen inherits it for free.
2. Flow details that were stranded in data become readable proof.

**Negative / tradeoffs**:

1. Badges saying pending look unfinished by design. That honesty is the point, but the site will wear it until real addresses land.
2. The flow viewer is a client leaf, so its state cannot be deep linked. Accepted for this slice.

**Neutral**:

1. The same link component serves social links, so those surfaces stay consistent without extra spec text. Resume links stay plain internal links supplied by the screen design that shows them.

## Follow-up

- [ ] You supply real addresses or confirm pending and private states per link (facts owed in child spec 0001). Screenshot comparison must use states that match the final data, not mock states.
