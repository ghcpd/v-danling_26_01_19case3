import ProductCard from './ProductCard';

function ProductList({ products, selectedProducts, onProductSelect, isProductSelected, canSelectMore }) {
  return (
    <section className="product-list-section">
      <h2>Available Products</h2>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isSelected={isProductSelected(product.id)}
            onSelect={() => onProductSelect(product)}
            disabled={!canSelectMore && !isProductSelected(product.id)}
          />
        ))}
      </div>
    </section>
  );
}

export default ProductList;
