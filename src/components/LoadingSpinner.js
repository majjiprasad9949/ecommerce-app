import React from 'react';
import '../styles/ProductGrid.css';

function LoadingSpinner() {
  return (
    <div className="loading-container">
      <div className="spinner"></div>
      <p>Loading products...</p>
    </div>
  );
}

export default LoadingSpinner;