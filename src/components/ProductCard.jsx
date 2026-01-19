function ProductCard({ product, isSelected, onSelect, disabled }) {
  return (
    <div 
      className={`product-card ${isSelected ? 'selected' : ''} ${disabled ? 'disabled' : ''}`}
      onClick={!disabled ? onSelect : undefined}
    >
      <h3 className="product-name">{product.name}</h3>
      <div className="product-details">
        <p className="product-price">${product.price.toFixed(2)}</p>
        <p className="product-rating">
          ⭐ {product.rating.toFixed(1)}
        </p>
      </div>
      {isSelected && <div className="selected-badge">✓ Selected</div>}
    </div>
  );
}

export default ProductCard;
