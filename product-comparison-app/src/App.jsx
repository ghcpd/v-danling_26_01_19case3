import { useState } from 'react'
import './App.css'

// Mock product data
const mockProducts = [
  { id: 1, name: 'MacBook Pro 14"', price: 1999, rating: 4.8 },
  { id: 2, name: 'Dell XPS 15', price: 1599, rating: 4.5 },
  { id: 3, name: 'ThinkPad X1 Carbon', price: 1449, rating: 4.6 },
  { id: 4, name: 'HP Spectre x360', price: 1299, rating: 4.4 },
  { id: 5, name: 'ASUS ROG Zephyrus', price: 1799, rating: 4.7 },
  { id: 6, name: 'Microsoft Surface Laptop', price: 1299, rating: 4.3 },
]

function ProductCard({ product, isSelected, onSelect, disabled }) {
  return (
    <div 
      className={`product-card ${isSelected ? 'selected' : ''} ${disabled ? 'disabled' : ''}`}
      onClick={() => !disabled && onSelect(product)}
    >
      <div className="product-checkbox">
        <input 
          type="checkbox" 
          checked={isSelected} 
          onChange={() => onSelect(product)}
          disabled={disabled}
        />
      </div>
      <h3 className="product-name">{product.name}</h3>
      <p className="product-price">${product.price.toLocaleString()}</p>
      <div className="product-rating">
        <span className="stars">{'★'.repeat(Math.round(product.rating))}</span>
        <span className="rating-value">{product.rating}</span>
      </div>
    </div>
  )
}

function ComparisonView({ products, onClose }) {
  const [product1, product2] = products

  const getComparisonClass = (val1, val2, higherIsBetter = true) => {
    if (val1 === val2) return 'equal'
    if (higherIsBetter) {
      return val1 > val2 ? 'better' : 'worse'
    }
    return val1 < val2 ? 'better' : 'worse'
  }

  return (
    <div className="comparison-overlay">
      <div className="comparison-modal">
        <div className="comparison-header">
          <h2>Product Comparison</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        <div className="comparison-content">
          <table className="comparison-table">
            <thead>
              <tr>
                <th>Feature</th>
                <th>{product1.name}</th>
                <th>{product2.name}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="feature-name">Price</td>
                <td className={getComparisonClass(product1.price, product2.price, false)}>
                  ${product1.price.toLocaleString()}
                </td>
                <td className={getComparisonClass(product2.price, product1.price, false)}>
                  ${product2.price.toLocaleString()}
                </td>
              </tr>
              <tr>
                <td className="feature-name">Rating</td>
                <td className={getComparisonClass(product1.rating, product2.rating, true)}>
                  {'★'.repeat(Math.round(product1.rating))} {product1.rating}
                </td>
                <td className={getComparisonClass(product2.rating, product1.rating, true)}>
                  {'★'.repeat(Math.round(product2.rating))} {product2.rating}
                </td>
              </tr>
              <tr>
                <td className="feature-name">Price Difference</td>
                <td colSpan="2" className="price-diff">
                  ${Math.abs(product1.price - product2.price).toLocaleString()}
                  {product1.price !== product2.price && (
                    <span className="diff-note">
                      {' '}({product1.price < product2.price ? product1.name : product2.name} is cheaper)
                    </span>
                  )}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function App() {
  const [selectedProducts, setSelectedProducts] = useState([])
  const [showComparison, setShowComparison] = useState(false)

  const handleSelectProduct = (product) => {
    setSelectedProducts(prev => {
      const isAlreadySelected = prev.find(p => p.id === product.id)
      
      if (isAlreadySelected) {
        // Deselect the product
        return prev.filter(p => p.id !== product.id)
      } else if (prev.length < 2) {
        // Select the product (max 2)
        return [...prev, product]
      }
      return prev
    })
  }

  const isProductSelected = (productId) => {
    return selectedProducts.some(p => p.id === productId)
  }

  const isSelectionDisabled = (productId) => {
    return selectedProducts.length >= 2 && !isProductSelected(productId)
  }

  const handleCompare = () => {
    if (selectedProducts.length === 2) {
      setShowComparison(true)
    }
  }

  const handleCloseComparison = () => {
    setShowComparison(false)
  }

  const handleClearSelection = () => {
    setSelectedProducts([])
    setShowComparison(false)
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Product Comparison App</h1>
        <p className="subtitle">Select up to 2 products to compare</p>
      </header>

      <main className="app-main">
        <div className="selection-info">
          <span className="selection-count">
            {selectedProducts.length} of 2 products selected
          </span>
          {selectedProducts.length > 0 && (
            <button className="clear-btn" onClick={handleClearSelection}>
              Clear Selection
            </button>
          )}
          {selectedProducts.length === 2 && (
            <button className="compare-btn" onClick={handleCompare}>
              Compare Now
            </button>
          )}
        </div>

        <div className="products-grid">
          {mockProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              isSelected={isProductSelected(product.id)}
              onSelect={handleSelectProduct}
              disabled={isSelectionDisabled(product.id)}
            />
          ))}
        </div>
      </main>

      {showComparison && selectedProducts.length === 2 && (
        <ComparisonView 
          products={selectedProducts} 
          onClose={handleCloseComparison}
        />
      )}
    </div>
  )
}

export default App
