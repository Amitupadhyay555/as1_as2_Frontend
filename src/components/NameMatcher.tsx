import React, { useState } from 'react';
import api, { API_BASE_URL } from '../config';

interface NameMatchResult {
  best_match: { [key: string]: number };
  all_matches: { [key: string]: number }[];
}

const NameMatcher: React.FC = () => {
  const [inputName, setInputName] = useState('');
  const [result, setResult] = useState<NameMatchResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!inputName.trim()) {
      setError('Please enter a name to search');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const response = await api.post<NameMatchResult>('api/match-name', {
        name: inputName.trim()
      });
      
      setResult(response.data);
    } catch (err) {
      setError(`Failed to connect to the server at ${API_BASE_URL}. Make sure the backend is running and CORS is configured.`);
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const getBestMatchName = () => {
    if (!result?.best_match) return '';
    return Object.keys(result.best_match)[0] || '';
  };

  const getBestMatchScore = () => {
    if (!result?.best_match) return 0;
    return Object.values(result.best_match)[0] || 0;
  };

  return (
    <div className="component-container">
      <h2 className="component-title">🔍 Name Matching System</h2>
      <p style={{ marginBottom: '2rem', color: '#666' }}>
        Enter a name to find the most similar names from our database of 50+ names using advanced similarity algorithms.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label className="input-label" htmlFor="name-input">
            Enter Name:
          </label>
          <input
            id="name-input"
            type="text"
            className="input-field"
            value={inputName}
            onChange={(e) => setInputName(e.target.value)}
            placeholder="e.g., Gita, Amit, Priya..."
            disabled={loading}
          />
        </div>
        
        <button 
          type="submit" 
          className="submit-button"
          disabled={loading || !inputName.trim()}
        >
          {loading ? 'Searching...' : 'Find Similar Names'}
        </button>
      </form>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {loading && (
        <div className="loading">
          <div className="loading-spinner"></div>
        </div>
      )}

      {result && !loading && (
        <div className="results-container">
          <h3 style={{ marginBottom: '1rem', color: '#4a5568' }}>Search Results</h3>
          
          {/* Best Match */}
          {getBestMatchName() && (
            <div className="result-card best-match">
              <h4 style={{ marginBottom: '0.5rem' }}>🏆 Best Match</h4>
              <div className="match-item" style={{ borderColor: 'rgba(255,255,255,0.3)' }}>
                <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
                  {getBestMatchName()}
                </span>
                <span className="similarity-score" style={{ background: 'rgba(255,255,255,0.3)' }}>
                  {(getBestMatchScore() * 100).toFixed(1)}%
                </span>
              </div>
            </div>
          )}

          {/* All Matches */}
          {result.all_matches && result.all_matches.length > 0 && (
            <div className="result-card">
              <h4 style={{ marginBottom: '1rem' }}>📋 All Similar Names (Ranked)</h4>
              {result.all_matches.slice(0, 10).map((match, index) => {
                const name = Object.keys(match)[0];
                const score = Object.values(match)[0];
                return (
                  <div key={index} className="match-item">
                    <span style={{ fontWeight: index === 0 ? 'bold' : 'normal' }}>
                      #{index + 1} {name}
                    </span>
                    <span className="similarity-score">
                      {(score * 100).toFixed(1)}%
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          {/* Input Info */}
          <div className="result-card" style={{ background: '#e2e8f0' }}>
            <p style={{ color: '#4a5568', fontSize: '0.9rem' }}>
              <strong>Search Query:</strong> "{inputName}" | 
              <strong> Results:</strong> {result.all_matches?.length || 0} matches found |
              <strong> Algorithm:</strong> Multi-factor similarity scoring (Jaro-Winkler, Fuzzy, Soundex)
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default NameMatcher; 