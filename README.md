# Product Comparison App

A minimal React + Vite frontend that lists mock products, lets you select up to two, and shows a comparison panel only when two are chosen. No backend or auth required.

## Prerequisites
- Node.js 18+ and npm

## Setup
```bash
npm install
```

## Run locally
```bash
npm run dev
```
Then open the printed local URL (default http://localhost:5173/). The dev server auto-opens in most setups.

## Build for production
```bash
npm run build
```
To preview the production build:
```bash
npm run preview
```

## Project structure
- `src/App.jsx` — main page composition and selection logic
- `src/components/ProductCard.jsx` — single product tile
- `src/components/ComparePanel.jsx` — two-item comparison view
- `src/data/products.js` — mock catalog data
- `src/styles.css` — layout and styling

## How it works
- Displays a responsive grid of mock products (name, price, rating).
- You can select up to two cards; third selections are ignored until one is deselected.
- The comparison panel appears only when exactly two products are selected and highlights best price and top rating.
- "Clear selection" resets the choices.
