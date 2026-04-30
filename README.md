A multi-page frontend application built with TypeScript, SCSS, and Vite. Includes pages for Home, Catalog, Product, Cart, About, and Contact.

## Prerequisites

- [Node.js](https://nodejs.org/) v18+
- npm v9+

## Getting Started

### Install dependencies

```bash
npm install
```

### Start development server

```bash
npm run dev
```

Opens the app at `http://localhost:5173` with hot module replacement.

### Build for production

```bash
npm run build
```

Output is placed in the `dist/` folder.

### Preview production build

```bash
npm run preview
```

## Code Quality

```bash
# Run all linters
npm run lint

# TypeScript only
npm run lint:ts

# SCSS only
npm run lint:scss

# TypeScript type-check (no emit)
npm run ts-compile
```
