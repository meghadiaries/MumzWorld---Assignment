import React from 'react';

const ComparisonTable = ({ products }) => {
  if (!products || products.length === 0) return null;

  return (
    <div className="table-wrapper">
      <table className="comparison-table">
        <thead>
          <tr>
            <th>Product Name</th>
            <th>Price (AED)</th>
            <th>Key Features</th>
            <th>Best For</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td><strong>{product.name}</strong></td>
              <td>{product.price}</td>
              <td style={{ fontSize: '0.9rem' }}>{product.features}</td>
              <td>
                <span className="best-for-badge">{product.bestFor}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ComparisonTable;
