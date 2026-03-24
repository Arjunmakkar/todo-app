# Daily · To-Do App

A modern, minimal task manager inspired by Notion and Todoist — built with React, Vite, Tailwind CSS, Zustand, Framer Motion, and @dnd-kit.

---

## Features

### Core
- ✅ Add, edit, delete tasks
- ✅ Mark tasks as completed
- ✅ Due dates & times
- ✅ Priority levels (High / Medium / Low)
- ✅ Categories with icons & colors
- ✅ Custom tags
- ✅ Today focus view
- ✅ Search & filter tasks
- ✅ Drag & drop to reorder (dnd-kit)
- ✅ Dark mode / Light mode toggle
- ✅ Persistent storage via LocalStorage (Zustand persist)

### Advanced
- ✅ Streak tracker (daily consistency)
- ✅ Notes section inside tasks
- ✅ Subtasks with checklist & progress bar
- ✅ Progress tracking (today's completed vs pending)
- ✅ Stats header with daily overview
- ✅ Keyboard shortcuts

### UI/UX
- ✅ Clean minimal design (DM Sans font)
- ✅ Smooth Framer Motion animations
- ✅ Card-based task layout
- ✅ Sidebar navigation
- ✅ Top navbar with search
- ✅ Soft shadows, rounded corners
- ✅ Mobile responsive
- ✅ Empty states & loading states
- ✅ Lucide React icons throughout

---

## Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Install & Run

```bash
# 1. Unzip and enter the project
unzip todo-app.zip
cd todo-app

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open `http://localhost:5173` in your browser.

### Build for Production

```bash
npm run build
npm run preview   # preview the production build locally
```

---

## Deployment

### Vercel (recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag the `dist/` folder to https://app.netlify.com/drop
```

Or connect your GitHub repo in both platforms for auto-deploy on push.

---

## Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Sidebar.jsx       # Navigation, categories, streak
│   │   └── Topbar.jsx        # Search, dark mode, keyboard shortcuts
│   ├── tasks/
│   │   ├── TaskList.jsx      # DnD-enabled list with empty states
│   │   ├── TaskCard.jsx      # Individual task card
│   │   ├── StatsHeader.jsx   # Today's progress overview
│   │   └── FilterBar.jsx     # Priority filter + add button
│   └── modals/
│       ├── AddTaskModal.jsx  # Quick add modal
│       └── TaskModal.jsx     # Full task edit drawer
├── hooks/
│   └── useKeyboardShortcuts.js
├── utils/
│   └── helpers.js            # Priority config, date formatters
├── store.js                  # Zustand store (all app state)
├── App.jsx
├── main.jsx
└── index.css                 # Tailwind + design tokens
```

---

## Keyboard Shortcuts

| Key        | Action              |
|------------|---------------------|
| `N`        | New task            |
| `⌘ K`      | Focus search        |
| `1`        | Today view          |
| `2`        | Upcoming view       |
| `3`        | Completed view      |
| `D`        | Toggle dark mode    |
| `Escape`   | Close modal         |

---

## Extending

### Add Firebase sync
1. `npm install firebase`
2. Create `src/firebase.js` with your config
3. Replace the `persist` middleware in `store.js` with Firestore reads/writes on `addTask`, `updateTask`, `deleteTask`

### Add Auth
1. Use Firebase Auth or Supabase
2. Wrap `<App />` in an `<AuthProvider>`
3. Gate the main UI behind a login screen component

### Add Notifications
1. Request `Notification` permission on mount
2. Schedule `setTimeout` reminders when `dueTime` is set
3. Or use the Web Push API with a service worker for background alerts

---

## Tech Stack

| Package          | Purpose                     |
|------------------|-----------------------------|
| React 18         | UI framework                |
| Vite             | Build tool                  |
| Tailwind CSS 3   | Utility-first styling       |
| Zustand          | State management + persist  |
| Framer Motion    | Animations                  |
| @dnd-kit         | Drag & drop                 |
| date-fns         | Date formatting             |
| Lucide React     | Icons                       |
