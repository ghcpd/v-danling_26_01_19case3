import { useState } from 'react';
import './App.css';
import { products } from './data/products';
import ProductList from './components/ProductList';
import ComparisonView from './components/ComparisonView';

function App() {
  const [selectedProducts, setSelectedProducts] = useState([]);

  const handleProductSelect = (product) => {
    setSelectedProducts((prev) => {
      // If product already selected, remove it
      if (prev.find((p) => p.id === product.id)) {
        return prev.filter((p) => p.id !== product.id);
      }
      
      // If already have 2 products, don't add more
      if (prev.length >= 2) {
        return prev;
      }
      
      // Add product to selection
      return [...prev, product];
    });
  };

  const isProductSelected = (productId) => {
    return selectedProducts.some((p) => p.id === productId);
  };

  const canSelectMore = selectedProducts.length < 2;

  return (
    <div className="app">
      <header className="app-header">
        <h1>Product Comparison App</h1>
        <p className="subtitle">
          Select up to 2 products to compare ({selectedProducts.length}/2 selected)
        </p>
      </header>

      <main className="app-main">
        <ProductList
          products={products}
          selectedProducts={selectedProducts}
          onProductSelect={handleProductSelect}
          isProductSelected={isProductSelected}
          canSelectMore={canSelectMore}
        />

        {selectedProducts.length === 2 && (
          <ComparisonView products={selectedProducts} />
        )}
      </main>
    </div>
  );
}

export default App;
