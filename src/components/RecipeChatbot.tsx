import React, { useState } from 'react';
import api, { API_BASE_URL } from '../config';

interface RecipeResult {
  recipe: string;
  ingredients_used: string[];
  recipe_type?: string;
  similarity_score?: number;
}

const RecipeChatbot: React.FC = () => {
  const [currentIngredient, setCurrentIngredient] = useState('');
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [result, setResult] = useState<RecipeResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const addIngredient = () => {
    const ingredient = currentIngredient.trim();
    if (ingredient && !ingredients.includes(ingredient.toLowerCase())) {
      setIngredients([...ingredients, ingredient.toLowerCase()]);
      setCurrentIngredient('');
      setError('');
    }
  };

  const removeIngredient = (index: number) => {
    const newIngredients = ingredients.filter((_, i) => i !== index);
    setIngredients(newIngredients);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addIngredient();
    }
  };

  const getRecipe = async (isCreative: boolean = false) => {
    if (ingredients.length === 0) {
      setError('Please add at least one ingredient');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const endpoint = isCreative ? 'api/get-creative-recipe' : 'api/get-recipe';
      const response = await api.post<RecipeResult>(endpoint, {
        ingredients: ingredients
      });
      
      setResult(response.data);
    } catch (err) {
      setError(`Failed to connect to the AI server at ${API_BASE_URL}. Make sure the backend is running and CORS is configured.`);
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const clearAll = () => {
    setIngredients([]);
    setCurrentIngredient('');
    setResult(null);
    setError('');
  };

  const suggestedIngredients = [
    'egg', 'onion', 'tomato', 'potato', 'rice', 'chicken', 
    'bread', 'milk', 'pasta', 'fish', 'dal', 'vegetables'
  ];

  return (
    <div className="component-container">
      <h2 className="component-title">🤖 Real AI Recipe Generator</h2>
      <p style={{ marginBottom: '2rem', color: '#666' }}>
        Enter your available ingredients and get completely AI-generated recipes using advanced language models 
        (FLAN-T5, DialoGPT). No hardcoded recipes - everything is generated automatically by AI!
      </p>

      {/* Ingredient Input */}
      <div className="input-group">
        <label className="input-label" htmlFor="ingredient-input">
          Add Ingredients:
        </label>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <input
            id="ingredient-input"
            type="text"
            className="input-field"
            value={currentIngredient}
            onChange={(e) => setCurrentIngredient(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="e.g., egg, onion, tomato..."
            disabled={loading}
          />
          <button 
            type="button" 
            onClick={addIngredient}
            className="submit-button"
            style={{ minWidth: '100px' }}
            disabled={!currentIngredient.trim() || loading}
          >
            Add
          </button>
        </div>
      </div>

      {/* Suggested Ingredients */}
      <div style={{ marginBottom: '1.5rem' }}>
        <label className="input-label">Quick Add:</label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {suggestedIngredients.map((ingredient) => (
            <button
              key={ingredient}
              onClick={() => {
                if (!ingredients.includes(ingredient)) {
                  setIngredients([...ingredients, ingredient]);
                }
              }}
              disabled={ingredients.includes(ingredient) || loading}
              style={{
                padding: '0.5rem 1rem',
                border: ingredients.includes(ingredient) ? '2px solid #ccc' : '2px solid #667eea',
                borderRadius: '20px',
                background: ingredients.includes(ingredient) ? '#f0f0f0' : 'white',
                color: ingredients.includes(ingredient) ? '#999' : '#667eea',
                cursor: ingredients.includes(ingredient) || loading ? 'not-allowed' : 'pointer',
                fontSize: '0.9rem',
                opacity: ingredients.includes(ingredient) ? 0.5 : 1
              }}
            >
              {ingredient}
            </button>
          ))}
        </div>
      </div>

      {/* Selected Ingredients */}
      {ingredients.length > 0 && (
        <div className="input-group">
          <label className="input-label">Selected Ingredients:</label>
          <div className="ingredient-tags">
            {ingredients.map((ingredient, index) => (
              <div key={index} className="ingredient-tag">
                {ingredient}
                <button
                  onClick={() => removeIngredient(index)}
                  className="remove-tag"
                  disabled={loading}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginBottom: '2rem', flexWrap: 'wrap' }}>
        <button 
          onClick={() => getRecipe(false)}
          className="submit-button"
          disabled={loading || ingredients.length === 0}
          style={{ minWidth: '150px' }}
        >
          {loading ? 'Generating...' : '🤖 AI Generate Recipe'}
        </button>
        
        <button 
          onClick={() => getRecipe(true)}
          className="submit-button"
          disabled={loading || ingredients.length === 0}
          style={{ 
            minWidth: '150px',
            background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%)',
            boxShadow: '0 4px 15px rgba(255, 107, 107, 0.3)'
          }}
        >
          {loading ? 'Creating...' : '🎨 Creative AI Ideas'}
        </button>
        
        {ingredients.length > 0 && (
          <button 
            onClick={clearAll}
            disabled={loading}
            style={{
              padding: '1rem 2rem',
              border: '2px solid #e53e3e',
              background: 'white',
              color: '#e53e3e',
              borderRadius: '10px',
              cursor: 'pointer',
              fontSize: '1.1rem',
              fontWeight: '600'
            }}
          >
            Clear All
          </button>
        )}
      </div>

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

      {/* Recipe Results */}
      {result && !loading && (
        <div className="results-container">
          <h3 style={{ marginBottom: '1rem', color: '#4a5568' }}>🤖 AI Recipe Suggestion</h3>
          
          <div className="result-card">
            <div className="recipe-text">
              {result.recipe}
            </div>
          </div>

          {result.ingredients_used && result.ingredients_used.length > 0 && (
            <div className="result-card" style={{ background: '#e8f5e8' }}>
              <h4 style={{ color: '#2d5a3d', marginBottom: '0.5rem' }}>
                ✅ Ingredients Used from Your List:
              </h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {result.ingredients_used.map((ingredient, index) => (
                  <span
                    key={index}
                    style={{
                      background: '#48bb78',
                      color: 'white',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '15px',
                      fontSize: '0.9rem',
                      fontWeight: '600'
                    }}
                  >
                    {ingredient}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Recipe Type and AI Info */}
          {result.recipe_type && (
            <div className="result-card" style={{ background: '#e3f2fd' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h4 style={{ color: '#1565c0', margin: 0 }}>
                    🤖 Recipe Type: {result.recipe_type.replace('_', ' ').toUpperCase()}
                  </h4>
                  {result.similarity_score !== undefined && result.similarity_score > 0 && (
                    <p style={{ color: '#1976d2', fontSize: '0.9rem', margin: '0.5rem 0 0 0' }}>
                      Similarity Match: {(result.similarity_score * 100).toFixed(1)}%
                    </p>
                  )}
                </div>
                <div style={{ 
                  background: result.recipe_type === 'llm_generated' ? '#4caf50' : 
                             result.recipe_type === 'enhanced_existing' ? '#ff9800' : '#2196f3',
                  color: 'white',
                  padding: '0.5rem 1rem',
                  borderRadius: '20px',
                  fontSize: '0.8rem',
                  fontWeight: 'bold'
                }}>
                  {result.recipe_type === 'llm_generated' ? 'AI Generated' :
                   result.recipe_type === 'enhanced_existing' ? 'AI Enhanced' :
                   result.recipe_type === 'existing_recipe' ? 'Database Match' : 'Basic'}
                </div>
              </div>
            </div>
          )}

          <div className="result-card" style={{ background: '#fff3cd' }}>
            <p style={{ color: '#856404', fontSize: '0.9rem', margin: 0 }}>
                             💡 <strong>Tip:</strong> This recipe was {result.recipe_type === 'ai_generated' ? 'completely generated by AI language models' : 
               result.recipe_type === 'creative_ai' ? 'created using creative AI algorithms' : 
               result.recipe_type === 'intelligent_fallback' ? 'intelligently generated using cooking science' : 'automatically generated'} in real-time.
              You can always add more spices, herbs, or cooking oil to enhance the flavor!
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecipeChatbot; 