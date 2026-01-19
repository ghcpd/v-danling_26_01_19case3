function ComparisonView({ products }) {
  const [product1, product2] = products;

  const priceDiff = Math.abs(product1.price - product2.price);
  const ratingDiff = Math.abs(product1.rating - product2.rating);

  return (
    <section className="comparison-view">
      <h2>Product Comparison</h2>
      <div className="comparison-grid">
        <div className="comparison-column">
          <div className="comparison-header">Product 1</div>
          <div className="comparison-card">
            <h3>{product1.name}</h3>
            <p className="compare-price">${product1.price.toFixed(2)}</p>
            <p className="compare-rating">⭐ {product1.rating.toFixed(1)}</p>
          </div>
        </div>

        <div className="comparison-column">
          <div className="comparison-header">Product 2</div>
          <div className="comparison-card">
            <h3>{product2.name}</h3>
            <p className="compare-price">${product2.price.toFixed(2)}</p>
            <p className="compare-rating">⭐ {product2.rating.toFixed(1)}</p>
          </div>
        </div>
      </div>

      <div className="comparison-summary">
        <h3>Comparison Summary</h3>
        <ul>
          <li>
            <strong>Price Difference:</strong> ${priceDiff.toFixed(2)}
            {product1.price < product2.price && ' (Product 1 is cheaper)'}
            {product2.price < product1.price && ' (Product 2 is cheaper)'}
            {product1.price === product2.price && ' (Same price)'}
          </li>
          <li>
            <strong>Rating Difference:</strong> {ratingDiff.toFixed(1)} stars
            {product1.rating > product2.rating && ' (Product 1 rated higher)'}
            {product2.rating > product1.rating && ' (Product 2 rated higher)'}
            {product1.rating === product2.rating && ' (Same rating)'}
          </li>
        </ul>
      </div>
    </section>
  );
}

export default ComparisonView;
