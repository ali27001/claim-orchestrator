# AI-Powered Claim Orchestrator

A high-performance, fully responsive dashboard for insurance claim tracking with AI-driven insights and dynamic node management.

## Getting Started

```bash
npm install
npm run dev      # localhost:5173
npm run build    # production build
```

## Design Decisions

### Registry Pattern for Polymorphic UI
The `processDetails` array contains 8 heterogeneous node types, each with unique fields. Rather than a growing `if/else` or `switch` chain, I implemented a **Registry Pattern** in `src/components/nodes/registry.ts`:

```ts
const nodeRegistry: Record<string, NodeComponent> = {
  "Towing Service": TowingServiceNode,
  "File Review": FileReviewNode,
  // ...
}
export const getNodeRenderer = (title: string) => nodeRegistry[title] ?? DefaultNode
```

Adding a new node type is a single registry entry — zero changes to orchestration logic.

### Zod for Schema Validation
The API response is validated at the boundary via Zod. `ProcessDetailSchema` uses a base object + `z.record()` intersection — flexible enough for heterogeneous shapes while still enforcing `title` and `status` on every node.

### Zustand for UI State
Server state (claim data) lives in **React Query** with 30s stale time. Dynamic nodes (user-inserted notes/attachments) live in **Zustand** — cleanly separated, no re-fetching on UI interactions.

### Responsive Layout Strategy
- **Mobile** (`< 1024px`): Stacked layout. `ClaimHeader` renders as a top card; timeline fills full width.
- **Desktop** (`≥ 1024px`): CSS grid `320px_1fr`. Sidebar is sticky (`top-20`); timeline scrolls independently.
- All interactive elements have `min-h-[32px]` / `touch-manipulation` for touch targets.

### AI Features (Simulated)
- **Explain with AI**: Per-node button triggers a 1.2s simulated AI call, then displays a contextual plain-language explanation stored in Zustand (persists across expand/collapse).
- **Document Analyzer**: In the "Deduction Reason" node, a drag-and-drop upload zone simulates AI certificate validation (2s analysis, accepts PDF/JPG/PNG).

### Accordion UX
Nodes auto-expand if their status is `In Progress` or `Pending`, keeping the active step visible on load without overwhelming the user with all 8 nodes open.

## What I Would Improve With More Time

1. **Real AI integration** — Replace simulated delays with actual Claude API calls for contextual, dynamic explanations.
2. **Optimistic updates** — Dynamic node insertions synced to a backend with optimistic UI.
3. **Progress indicator** — A visual progress bar showing steps completed vs. total, anchored to the sidebar.
4. **Accessibility audit** — Full keyboard navigation for timeline accordion, focus trapping in document upload.
5. **E2E tests** — Playwright coverage for the golden path (load → expand active node → upload certificate → verify AI analysis).
6. **Virtual scrolling** — For claims with many process steps, virtualize the timeline to keep memory usage flat.

## AI Tools Used

- **Claude Code (claude-sonnet-4-6)** — Architecture planning, full implementation, and iterative debugging.
