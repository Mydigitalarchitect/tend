---
document: figma-density-stage-5
project: Tend
stage: 5
date: 2026-07-06
figmaPage: 📱 Flows
figmaRowY: 20800
---

# Stage 5 — Connect Context

## Goal

Connect must feel useful for couples without **mock bilateral connection**. Stack **give blocks** (share status, outbound history, safety) with **one primary take** (share or invite).

---

## Give/Take map

### H1-D · Couple

| Order | Type | Block |
|-------|------|-------|
| 1 | Give | Screen title · Connect |
| 2 | Give | HubCard · TODAY · share status |
| 3 | Take | Primary · Share from check-in (or start check-in if none today) |
| 4 | Give | HubCard · WHAT YOU SHARED · outbound list |
| 5 | Give | HubCard · INVITE · secondary copy |
| 6 | Nav | QuickLink · Share only if it feels safe → H3-D |
| 7 | Nav | QuickLink · Invite them to Tend → F3 |

**One primary** per state: Share **or** Start check-in, not equal weight with Invite.

### H2-D · Solo

| Order | Block |
|-------|-------|
| 1 | Give | "Connection starts with you" |
| 2 | Give | Body · practice solo first |
| 3 | Take | Primary · Invite someone to Tend |
| 4 | Give | HubCard · change scenario hint → Profile |

### H3-D · Safety (edge C-06, S-20)

| Block | Content |
|-------|---------|
| Safety card | "Share only if it feels safe" |
| Body | You choose what to send |
| Link | Safety and resources → F6 |

### H4-D · Partner quiet (edge TD-09, v1.1 preview)

Outbound-only copy; link to invite, no guilt.

---

## Frame inventory

| Frame | Column @ y=20800 |
|-------|------------------|
| H2-D | 0 |
| H1-D | 1 |
| H3-D | 2 |
| H4-D | 3 (gray note) |

Row label: `Row/Density · Connect context` at y=20764.

---

## Copy deck

### H1 · WHAT YOU SHARED

- Label: `WHAT YOU SHARED`
- Sub: "Only you see this unless you sent it"
- Row: "Tuesday · I appreciated how you listened when I had a hard day."

### H1 · TODAY

- "Share your check-in"
- "Send what you wrote today through Messages or Mail."

### H2

- "Connection starts with you"
- "Practice showing up for yourself first. Invite a partner when you're ready."
- "In a relationship? Change your scenario in Profile to unlock couple check-ins."

### H3

- "Share only if it feels safe"
- "You choose what to send. If sharing feels unsafe, save privately or skip."

---

## Prototype

| Source | Destination |
|--------|-------------|
| Primary Share | D1-D or system share spec |
| Invite link | F3 overlay |
| Safety link | H3-D or F6 |
| Tab bar | Couple: H1-D · Solo: H2-D |

---

## Edge cases

| ID | Frame |
|----|-------|
| TD-P01 | H1-D |
| C-06 / S-20 | H3-D |
| TD-09 | H4-D |

---

## Acceptance checklist

- [ ] H1-D shows outbound history only, no "partner viewed"
- [ ] One rose primary on H1-D and H2-D
- [ ] Safety link visible on couple Connect
- [ ] Zero overlap at y=20800

---

## Forbidden

- Partner inbox thread
- Read receipts
- Compatibility %
- "They answered" / bilateral reveal v1
- Coercive "share now" guilt copy
