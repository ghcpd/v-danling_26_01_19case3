function ComparePanel({ products, onClear }) {
  const [first, second] = products;
  const cheaper = first.price === second.price ? null : first.price < second.price ? first.id : second.id;
  const higherRating =
    first.rating === second.rating ? null : first.rating > second.rating ? first.id : second.id;

  return (
    <section className="compare-panel" aria-live="polite">
      <div className="panel-head">
        <div>
          <p className="eyebrow">Comparison</p>
          <h3>{first.name} vs {second.name}</h3>
        </div>
        <button className="ghost" onClick={onClear}>Clear selection</button>
      </div>

      <div className="compare-grid">
        {[first, second].map((item) => (
          <div key={item.id} className="compare-card">
            <h4>{item.name}</h4>
            <p className="price">${item.price.toFixed(2)}</p>
            <p className="rating">Rating: {item.rating.toFixed(1)} / 5</p>
            <ul className="badges">
              {cheaper === item.id && <li className="badge positive">Best price</li>}
              {higherRating === item.id && <li className="badge highlight">Top rated</li>}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ComparePanel;
