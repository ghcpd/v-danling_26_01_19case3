# Product Comparison App

A simple, interactive React application that allows users to select and compare products side-by-side.

## Features

- ✅ Display a list of products with name, price, and rating
- ✅ Select up to two products for comparison
- ✅ Visual comparison view with price and rating differences
- ✅ Responsive design for mobile and desktop
- ✅ Interactive UI with hover effects and animations

## Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (version 18 or higher recommended)
- **npm** (comes with Node.js)

## Installation

1. **Navigate to the project directory** (if not already there):
   ```bash
   cd "c:\Users\v-danlingyin\Documents\microsoft_projects_files\bugBash\26.1\1.19\case3\Claude-Sonnet-4.5"
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

## Running the Application

Start the development server:

```bash
npm run dev
```

The application will start and you'll see output similar to:
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

Open your browser and navigate to `http://localhost:5173/` (or the URL shown in your terminal).

## How to Use

1. **Browse Products**: View the list of available products displayed as cards
2. **Select Products**: Click on any product card to select it (you can select up to 2 products)
   - Selected products will be highlighted with a "✓ Selected" badge
   - Once 2 products are selected, other products will be disabled
3. **Compare**: When exactly 2 products are selected, a comparison view will automatically appear below showing:
   - Side-by-side product details
   - Price difference
   - Rating difference
4. **Deselect**: Click on a selected product again to deselect it

## Project Structure

```
.
├── index.html                 # Entry HTML file
├── package.json               # Project dependencies and scripts
├── vite.config.js            # Vite configuration
├── src/
│   ├── main.jsx              # Application entry point
│   ├── App.jsx               # Main app component with state management
│   ├── App.css               # Global styles
│   ├── components/
│   │   ├── ProductList.jsx   # Product list container
│   │   ├── ProductCard.jsx   # Individual product card
│   │   └── ComparisonView.jsx # Comparison display component
│   └── data/
│       └── products.js       # Mock product data
```

## Technology Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **CSS3** - Styling with modern features

## Build for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist/` directory.

To preview the production build locally:

```bash
npm run preview
```

## Troubleshooting

- **Port already in use**: If port 5173 is busy, Vite will automatically use the next available port
- **Dependencies not installing**: Try deleting `node_modules` folder and `package-lock.json`, then run `npm install` again
- **Browser not opening automatically**: Manually open the URL shown in the terminal

## License

This is a demonstration project created for educational purposes.
