# Todo App

A beautiful and functional todo list application built with Next.js and TypeScript.

## Features

- ✅ Add new tasks with title and description
- ✏️ Edit existing tasks inline
- 🗑️ Delete tasks
- ✓ Mark tasks as completed/incomplete
- 🔍 Filter tasks by status (All, Active, Completed)
- 💾 Persistent storage using localStorage
- 📱 Responsive design for mobile and desktop
- 🎨 Modern UI with smooth animations

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

To create a static build:

```bash
npm run build
```

The static files will be generated in the `out` directory.

## Usage

1. **Adding Tasks**: Type a task title in the input field and optionally add a description, then click "Add Task"
2. **Editing Tasks**: Click the edit button (✏️) on any task to modify its title and description
3. **Completing Tasks**: Click the circle button (○) next to a task to mark it as complete
4. **Deleting Tasks**: Click the delete button (🗑️) to remove a task
5. **Filtering**: Use the filter buttons (All, Active, Completed) to view different task sets

## Technical Details

- Built with Next.js 14 and React 18
- TypeScript for type safety
- CSS Modules for component styling
- localStorage for data persistence
- Responsive design with mobile-first approach
- Static export configuration for easy deployment

## Project Structure

```
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── TodoApp.tsx
│   └── TodoApp.module.css
├── next.config.js
├── package.json
├── tsconfig.json
└── README.md
```
