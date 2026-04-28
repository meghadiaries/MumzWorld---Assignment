import React, { useState } from 'react';
import { getAIRecommendation } from './services/aiService';
import InputForm from './components/InputForm';
import ComparisonTable from './components/ComparisonTable';
import ProsCons from './components/ProsCons';
import Recommendation from './components/Recommendation';
import { Heart } from 'lucide-react';

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const handleSearch = async (query) => {
    setIsLoading(true);
    setResults(null);
    setErrorMsg(null);

    try {
      const data = await getAIRecommendation(query);
      if (data.outOfScope) {
        setErrorMsg("I'm sorry, I couldn't find any products in our catalog that match your request. I'm specialized in baby gear, toys, and essentials. Could you try asking about something else?");
      } else {
        setResults(data);
      }
    } catch (error) {
      console.error("Failed to fetch recommendation:", error);
      setErrorMsg("Oops! Something went wrong while talking to MumzMatch. Please try again in a moment.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1 style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem', color: 'var(--accent-color)' }}>
          <Heart size={32} fill="var(--accent-color)" />
          MumzMatch: Best-Fit Finder
        </h1>
        <p style={{ maxWidth: '600px', margin: '1rem auto', fontSize: '1.1rem', fontWeight: '500' }}>
          Stop scrolling through thousands of reviews. Get your perfect product match in 60 seconds.
        </p>
        <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>
          Our AI analyzes features, expert specs, and real mom feedback to find your best fit instantly.
        </p>
      </header>

      <main>
        <InputForm onSearch={handleSearch} isLoading={isLoading} />

        {isLoading && (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>MumzMatch is searching the catalog for you...</p>
          </div>
        )}

        {errorMsg && !isLoading && (
          <div className="glass-card" style={{ textAlign: 'center', padding: '3rem', margin: '2rem auto', maxWidth: '700px' }}>
            <h3 style={{ color: 'var(--text-main)', marginBottom: '1rem' }}>Hmm, I'm not sure about that.</h3>
            <p style={{ color: 'var(--text-light)', lineHeight: '1.6' }}>{errorMsg}</p>
          </div>
        )}

        {results && !isLoading && !errorMsg && (
          <div className="results-container">
            <section>
              <Recommendation recommendation={results.recommendation} />
            </section>

            <section>
              <h2 style={{ marginBottom: '1.5rem', color: 'var(--accent-color)', textAlign: 'center' }}>Top Matching Products</h2>
              <ComparisonTable products={results.products} />
            </section>

            <section>
              <h2 style={{ marginBottom: '1.5rem', color: 'var(--accent-color)', textAlign: 'center' }}>Expert Product Breakdown</h2>
              <ProsCons products={results.products} />
            </section>
          </div>
        )}
      </main>

      <footer style={{ marginTop: '5rem', textAlign: 'center', padding: '2rem', borderTop: '1px solid #eee', color: 'var(--text-light)', fontSize: '0.9rem' }}>
        <p>© 2026 MumzMatch | The Ultimate Time-Saver for Busy Moms</p>
      </footer>
    </div>
  );
}

export default App;
