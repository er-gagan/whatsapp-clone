# WhatsApp Clone (Frontend Only)

A responsive WhatsApp Web UI clone built with Next.js 16 (App Router), TypeScript, and Tailwind CSS v4. No backend — all data is mocked locally.

## Stack

- Next.js 16.2.7 (App Router, Turbopack)
- React 19.2
- TypeScript 5.7
- Tailwind CSS 4
- lucide-react (icons)

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Structure

```
src/
  app/
    layout.tsx
    page.tsx
    globals.css
  components/
    Sidebar.tsx
    ChatListItem.tsx
    ChatWindow.tsx
    ChatHeader.tsx
    MessageBubble.tsx
    MessageInput.tsx
    TypingBubble.tsx
    MessageTicks.tsx
    EmptyState.tsx
  data/
    mockData.ts
  types/
    index.ts
```

## Features

- Two-pane WhatsApp Web style layout, collapses to single pane on mobile
- Chat list with search, filter tabs (All / Unread / Groups), pinned & muted indicators, unread badges
- Chat window with message bubbles, tails, timestamps, single/double/blue tick status
- Typing indicator animation
- Working message composer (mock local send + simulated reply)
- Fully responsive down to small mobile widths
