import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

const InputForm = ({ onSearch, isLoading }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit} className="input-group glass-card" style={{ maxWidth: '800px' }}>
      <div className="input-field">
        <label htmlFor="query" style={{ fontSize: '1.2rem', color: 'var(--accent-color)' }}>
          How can I help you today?
        </label>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-light)', marginBottom: '0.5rem' }}>
          Ask me anything: "Gift for a 6 month old", "Best diapers for sensitive skin", or "Travel strollers under 1000 AED".
        </p>
        <div style={{ position: 'relative' }}>
          <input
            id="query"
            type="text"
            placeholder="Search Mumzworld catalog..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            disabled={isLoading}
            style={{ width: '100%', paddingRight: '120px' }}
            required
          />
          <button 
            type="submit" 
            className="btn-primary" 
            disabled={isLoading || !query.trim()}
            style={{ 
              position: 'absolute', 
              right: '5px', 
              top: '5px', 
              bottom: '5px', 
              padding: '0 1.5rem',
              borderRadius: '8px' 
            }}
          >
            {isLoading ? "..." : "Ask AI"}
          </button>
        </div>
      </div>
    </form>
  );
};

export default InputForm;
