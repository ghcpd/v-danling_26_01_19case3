# Product Comparison App

A React-based product comparison application that allows users to browse products and compare up to two products side-by-side.

## Features

- **Product List**: Displays a grid of products with name, price, and rating
- **Product Selection**: Click to select up to 2 products for comparison
- **Comparison View**: Side-by-side comparison table showing:
  - Price comparison (highlights the cheaper option)
  - Rating comparison (highlights the better rated)
  - Price difference calculation
- **Visual Feedback**: 
  - Selected products are highlighted
  - Disabled state when 2 products already selected
  - Color-coded comparison results (green=better, red=worse)

## Tech Stack

- React 18
- Vite (Build tool)
- CSS (No external UI libraries)

## Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

## Getting Started

### 1. Install Dependencies

```bash
cd product-comparison-app
npm install
```

### 2. Run the Development Server

```bash
npm run dev
```

### 3. Open in Browser

Navigate to `http://localhost:5173` in your browser.

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

## Project Structure

```
product-comparison-app/
├── index.html          # HTML entry point
├── package.json        # Project dependencies
├── vite.config.js      # Vite configuration
├── src/
│   ├── main.jsx        # React entry point
│   ├── App.jsx         # Main application component
│   ├── App.css         # Application styles
│   └── index.css       # Global styles
└── README.md           # This file
```

## How to Use

1. **Browse Products**: View the product cards showing name, price, and rating
2. **Select Products**: Click on a product card or checkbox to select it (max 2)
3. **Compare**: When 2 products are selected, click "Compare Now" button
4. **View Comparison**: A modal displays the side-by-side comparison
5. **Clear Selection**: Use "Clear Selection" to start over

## Mock Data

The app uses mock laptop product data for demonstration purposes. No backend or API is required.
