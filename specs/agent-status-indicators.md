# Agent Status Indicators Spec

## Task
Agent status indicators in Mission Control (ID: a433faaf-ca97-4fb5-a17b-9603951c5b94)

## Overview
Add colored status indicators next to assignee names to show agent activity state.

## 1. UI Changes Needed

### Components to Modify:

| Component | File | Changes |
|-----------|------|---------|
| `Card` | `src/components/Card.tsx` | Add assignee display with status dot on task cards |
| `CardModal` | `src/components/CardModal.tsx` | Add assignee field with status indicator in detail view |
| Types | `src/types/index.ts` | Add `assignee` and `status` fields to Card type |

### Visual Design:
```
Task Card:
┌─────────────────────────┐
│ Task Title              │
│ Description...          │
│                         │
│ [labels]        ● Neo   │  ← Green/Yellow dot + name
└─────────────────────────┘

Detail View:
┌─────────────────────────┐
│ Task Title              │
│ ─────────────────────── │
│ Assignee: ● Neo         │  ← Status dot + name
│ Status: In Progress     │
│ ...                     │
└─────────────────────────┘
```

## 2. Status Determination Logic

```typescript
// Status color mapping based on task.status field
const getAgentStatusColor = (taskStatus: string): string => {
  switch (taskStatus) {
    case 'progress':
      return '#22C55E'; // Green - actively working
    case 'assigned':
    case 'review':
      return '#EAB308'; // Yellow - assigned but idle
    default:
      return '#6B7280'; // Gray - no status
  }
};
```

| Status Value | Color | Meaning |
|--------------|-------|---------|
| `progress` | 🟢 Green | Agent actively working on task |
| `assigned` | 🟡 Yellow | Agent assigned but not started |
| `review` | 🟡 Yellow | Agent assigned, task in review |

## 3. New Components Needed

### `AgentStatusBadge`
**File:** `src/components/AgentStatusBadge.tsx`

```typescript
interface AgentStatusBadgeProps {
  assignee: string;
  status: string;
  size?: 'sm' | 'md';
}
```

**Props:**
- `assignee`: Agent name to display
- `status`: Task status ('progress' | 'assigned' | 'review' | etc.)
- `size`: 'sm' for cards, 'md' for detail view

**Behavior:**
- Renders colored dot (8px sm / 12px md) + assignee name
- Green for 'progress', Yellow for 'assigned'/'review'
- Gray dot if no assignee

## 4. Type Changes

```typescript
// src/types/index.ts
export interface Card {
  id: string;
  title: string;
  description: string;
  labels: string[];
  dueDate?: string;
  priority: Priority;
  assignee?: string;        // NEW
  status?: string;          // NEW: 'progress' | 'assigned' | 'review' | 'done'
}
```

## Implementation Notes

1. Update types first to add `assignee` and `status` fields
2. Create `AgentStatusBadge` component with status color logic
3. Add badge to `Card` component footer (near due date)
4. Add assignee field with status to `CardModal` form
5. Status colors should use Tailwind classes: `bg-green-500`, `bg-yellow-500`

---
**Handoff:** @Neo - Implementation ready. Start with types, then AgentStatusBadge component.
