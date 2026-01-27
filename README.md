# Kanban Board

A modern, feature-rich Kanban board application built with Next.js 15, React 19, and TypeScript.

## Features

### Boards
- ✅ Create multiple boards
- ✅ Rename boards inline
- ✅ Delete boards (with confirmation)
- ✅ Switch between boards via sidebar

### Columns
- ✅ Add new columns
- ✅ Reorder columns via drag-and-drop
- ✅ Rename columns inline
- ✅ Delete columns (removes all cards inside)
- ✅ Default columns: "To Do", "In Progress", "Done"

### Cards
- ✅ Create cards with:
  - Title (required)
  - Description
  - Color labels (10 preset colors)
  - Due date
  - Priority (low/medium/high)
- ✅ Edit cards by clicking
- ✅ Delete cards
- ✅ Drag cards between columns
- ✅ Reorder cards within columns

### UI/UX
- ✅ Dark theme with custom colors
- ✅ Plus Jakarta Sans font
- ✅ Responsive design (mobile & desktop)
- ✅ Collapsible sidebar on mobile
- ✅ Smooth animations and hover effects
- ✅ Custom scrollbars

### Data Persistence
- ✅ All data saved to localStorage
- ✅ Persists across page reloads
- ✅ No backend required (for now)

## Tech Stack

- **Next.js 15** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Styling
- **@hello-pangea/dnd** - Drag-and-drop functionality
- **localStorage** - Data persistence (Supabase integration planned for Phase 2)

## Design

- **Background**: `#0D0F1C`
- **Cards**: `#1A1D2E`
- **Accent**: `#47A8DF`
- **Font**: Plus Jakarta Sans
- **Border Radius**: 12px (cards), 16px (columns)

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone git@github-kanban:jonmac909/kanban.git
cd kanban

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Usage

1. **Create a Board**: Click "+ New Board" in the sidebar
2. **Add Columns**: Click "+ Add Column" on the right
3. **Create Cards**: Click "+ Add Card" in any column
4. **Drag & Drop**: Drag cards between columns or reorder them
5. **Edit**: Click any card to edit its details
6. **Organize**: Use labels, priorities, and due dates to organize your work

## Keyboard Shortcuts

- Click card title/column title to rename inline
- Press Enter in forms to submit
- Click outside modals to close

## Roadmap

### Phase 2 (Planned)
- [ ] Supabase integration for cloud storage
- [ ] User authentication
- [ ] Real-time collaboration
- [ ] Card comments
- [ ] File attachments
- [ ] Activity log
- [ ] Search and filtering
- [ ] Keyboard shortcuts
- [ ] Dark/light theme toggle
- [ ] Export to JSON/CSV

## Development

Built by Ana for Jon's Kanban project.

## License

MIT
