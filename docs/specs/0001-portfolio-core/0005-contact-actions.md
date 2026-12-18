# 0005. Contact Actions

**Date**: 2026-12-11

Part of [0001 Portfolio Core](index.md). This child owns scope feature 7 and builds the fastest path from reading to reaching out.

## Summary

A reviewer who finishes reading should reach your inbox in one click. The copy button puts your email address on the clipboard and confirms with a check mark, the mail link opens the visitor mail program, and the social links go through the same honest link component as everything else.

## Requirements

**User stories**:

1. As a senior engineering lead, I want to copy your email address with one click, so that I can paste it into a new message without retyping.
2. As you, the owner, I want a working fallback when a browser blocks clipboard access, so that no reviewer bounces off a silent failure.

**Acceptance criteria**:

1. **AC-1**: The copy email button copies the profile email address to the clipboard on activation and shows clear confirmation: the icon changes from the lucide Copy icon to the lucide Check icon and the label reads Copied. The confirmation clears after 2000ms and the button returns to its idle state.
2. **AC-2**: When clipboard access is blocked or unavailable, the button area shows the address itself as selectable text, so a person can select it and copy by hand. No silent failure and no error toast that vanishes unread.
3. **AC-3**: The mail link uses the profile email in a `mailto:` address and opens the visitor system mail client with no extra form fields.
4. **AC-4**: GitHub and LinkedIn links render through the artifact link component (child spec 0004), so a supplied address opens for real and a missing one shows its badge state.
5. **AC-5**: The email address shown anywhere on the site comes from the profile entry in the data layer. No page hardcodes a second copy of the address.

## Decision

**Chosen option**: one client side copy button leaf component with success and blocked states, plus a plain mail link, both fed by the profile entry (basis: `docs/scope/scope.md` feature 7, one click copy with visual confirmation; `docs/types.ts`, `CopyEmailProps` controlled shape upgraded to own its clipboard state at integration).

Inline rationale: copying is the core action, so it owns the main button. The blocked state matters because clipboard access needs a secure context (an encrypted connection or the local dev address) and some browsers refuse it on request. Showing the address as selectable text turns that refusal into a ten second manual copy instead of a dead end. Runner up was making the mail link the primary action with copy as secondary. It lost because a reviewer often wants the address inside their own mail tool, docs, or chat, where paste beats a forced compose window.

Note on the types file: its copy props describe a controlled mock button with no clipboard code. At integration the real component owns its state and calls the browser clipboard API directly, which is the follow up the screen prompts already name (basis: `docs/v0-prompts.md`, real clipboard handling listed as integration work).

## Feature design

**Data model sketch**: consumes the single profile entry from child spec 0001 (email, GitHub link, LinkedIn link). No new fields.

**State transitions**: idle, then copied after a successful copy, then back to idle after 2000ms. Idle to blocked after a failed copy attempt. Blocked shows the selectable address text in place of the button label area.

**API surface** (component props and one plain anchor):

| Surface         | Inputs                       | Behavior                                                                                                                                                                            |
| --------------- | ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CopyEmailButton | email text from profile data | idle shows the lucide Copy icon, copies on activation, shows the lucide Check icon and Copied label on success, shows selectable address text in place of the label area on failure |
| Mail link       | email text from profile data | anchor with a `mailto:` address, no query fields                                                                                                                                    |

**Value sourcing**:

| Action                   | Value produced or shown                        | Source                             |
| ------------------------ | ---------------------------------------------- | ---------------------------------- |
| Copy to clipboard        | the exact email string placed on the clipboard | profile entry email field          |
| Confirmation display     | check icon and Copied wording                  | fixed strings in this spec         |
| Blocked fallback display | selectable email text                          | the same profile entry email field |
| Mail link target         | `mailto:` address                              | profile entry email field          |

**Key invariants**:

1. The clipboard write completes before any success display shows. A failed write never claims Copied.
2. The button is a leaf client component. Page content around it renders server side with or without JavaScript.
3. Timer cleanup runs on unmount, so leaving a page mid confirmation cannot set state on a gone component.

**Security model**: the email address is public static text by your decision in the scope. Clipboard writes happen only on explicit button activation, never on page load. No analytics or copy event tracking ships in this slice.

**Configuration required**: none.

**Critical test scenarios**:

1. Happy path: click the copy button on the home page, paste into a text field, and confirm the pasted text equals the profile email. The check icon and Copied label appear, then clear, verifies **AC-1**.
2. Failure case: block clipboard access in browser permissions and click again. The address appears as selectable text and a manual copy works, verifies **AC-2**.
3. Happy path: click the mail link and confirm the system mail client opens with your address in the recipient field, verifies **AC-3**.
4. Review case: search the built output for the email string. It appears only where profile data renders it, verifies **AC-5**.

## Build plan

1. Build the copy email button leaf at `src/components/shell/copy-email-button.tsx` with idle, copied, and blocked states, satisfies **AC-1**, **AC-2**.
2. Place the button and mail link in the shell rail on home in step 3, where the rail profile block is the home hero with no duplicate hero block and no copy button added to the mobile drawer in step 3, and place the button in the resume pending card with child spec 0006 in step 7, satisfies **AC-1**, **AC-3**.
3. Render GitHub and LinkedIn through the artifact link component wherever profile links appear, satisfies **AC-4**.
4. Test the blocked clipboard path by denying permission, satisfies **AC-2**, **AC-5**.

## Consequences

**Positive**:

1. Contact works in every placement with one component to maintain.
2. The fallback guarantees a human path even where clipboard rules refuse the automatic one.

**Negative / tradeoffs**:

1. Confirmation timing is a judgment call (a few seconds). Too short hides proof it worked, too long nags. The build picks a calm middle value and the screenshot check confirms legibility.
2. The copy button needs JavaScript. The mail link and selectable address text remain usable without it.

**Neutral**:

1. No contact form or mail service is added, per the deferred list in the scope.

## Follow-up

- [ ] You confirm the email address string in the profile entry matches the address you want published (`ahmadhossamo789@gmail.com` per the scope).
