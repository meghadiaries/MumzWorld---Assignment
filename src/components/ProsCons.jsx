import React from 'react';

const ProsCons = ({ products }) => {
  if (!products || products.length === 0) return null;

  return (
    <div className="pros-cons-grid">
      {products.map((product) => (
        <div key={product.id} className="pc-card">
          <h3>{product.name}</h3>
          
          <h4 style={{ color: 'var(--success)', marginBottom: '0.5rem' }}>Pros</h4>
          <ul className="pc-list pros">
            {product.pros && product.pros.map((pro, index) => (
              <li key={index}>{pro}</li>
            ))}
            {(!product.pros || product.pros.length === 0) && <li>Great features</li>}
          </ul>

          <h4 style={{ color: 'var(--danger)', marginBottom: '0.5rem', marginTop: '1rem' }}>Cons</h4>
          <ul className="pc-list cons">
            {product.cons && product.cons.map((con, index) => (
              <li key={index}>{con}</li>
            ))}
            {(!product.cons || product.cons.length === 0) && <li>High demand</li>}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default ProsCons;
