function ProductCard({ product, selected, disabled, onToggle }) {
  return (
    <article className={`card ${selected ? 'selected' : ''} ${disabled ? 'disabled' : ''}`}>
      <div className="card-top">
        <h2>{product.name}</h2>
        <p className="price">${product.price.toFixed(2)}</p>
      </div>
      <p className="rating">Rating: {product.rating.toFixed(1)} / 5</p>

      <button
        className="select-btn"
        onClick={onToggle}
        disabled={disabled}
        aria-pressed={selected}
      >
        {selected ? 'Selected' : 'Select'}
      </button>
    </article>
  );
}

export default ProductCard;
