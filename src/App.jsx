import { useMemo, useState } from 'react';
import ProductCard from './components/ProductCard';
import ComparePanel from './components/ComparePanel';
import products from './data/products';

function App() {
  const [selectedIds, setSelectedIds] = useState([]);
  const selectedProducts = useMemo(
    () => products.filter((item) => selectedIds.includes(item.id)),
    [selectedIds]
  );

  const handleToggle = (id) => {
    const isSelected = selectedIds.includes(id);

    if (isSelected) {
      setSelectedIds(selectedIds.filter((item) => item !== id));
      return;
    }

    if (selectedIds.length >= 2) {
      return; // silently ignore when already at limit
    }

    setSelectedIds([...selectedIds, id]);
  };

  return (
    <div className="app-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">Product Comparison App</p>
          <h1>Choose two products to compare instantly.</h1>
          <p className="sub">Mock data, fast interactions, no backend needed.</p>
        </div>
        <div className="pill">Select up to two</div>
      </header>

      <section className="grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            selected={selectedIds.includes(product.id)}
            disabled={!selectedIds.includes(product.id) && selectedIds.length >= 2}
            onToggle={() => handleToggle(product.id)}
          />
        ))}
      </section>

      {selectedProducts.length === 2 && (
        <ComparePanel products={selectedProducts} onClear={() => setSelectedIds([])} />
      )}
    </div>
  );
}

export default App;
