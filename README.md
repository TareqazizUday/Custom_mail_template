# Custom Email Template

A web app to create professional email templates using **templates**, **drag-and-drop editor**, or **custom HTML**.

## Features

- **Home** – Choose between Templates, Visual Editor, or Code Editor
- **Templates** – Pick from branded email templates (e.g. Announce, Welcome) and customize
- **Visual Editor** – Drag-and-drop rows and content blocks to build emails
- **Code Editor** – Write and preview custom HTML email templates
- **Themes** – Switch between **Luxe** (dark gold/black) and **Light** (white) theme from the nav bar

## Tech Stack

- **Vite** – Build tool
- **React 18** + **TypeScript**
- **Tailwind CSS** + **shadcn/ui** (Radix)
- **React Router** – Routing
- **TanStack Query** – Data fetching (optional)

## Getting Started

### Prerequisites

- Node.js (v18+)
- npm

### Install & Run

```sh
# Install dependencies
npm install

# Start development server
npm run dev
```

Then open **http://localhost:8080** in your browser.

### Other Scripts

```sh
npm run build      # Production build
npm run preview    # Preview production build
npm run lint       # Run ESLint
npm run test       # Run tests
```

## Project Structure

```
src/
  components/     # Reusable UI (AppNav, editor panels, etc.)
  contexts/       # Theme context (luxe / light)
  data/           # Template definitions
  hooks/           # Custom hooks
  pages/           # Home, Design (Templates), Editor, CodeEditor
  types/           # TypeScript types
```

## License

Private project.
