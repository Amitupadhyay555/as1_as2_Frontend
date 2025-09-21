import React, { useState } from 'react';
import './App.css';
import NameMatcher from './components/NameMatcher';
import RecipeChatbot from './components/RecipeChatbot';

function App() {
  const [activeTab, setActiveTab] = useState<'name' | 'recipe'>('name');

  return (
    <div className="App">
      <header className="App-header">
        <h1>🤖 AI Assignment Dashboard</h1>
        <p>Advanced Name Matching & LLM-Powered Recipe Chatbot</p>
      </header>
      
      <nav className="tab-navigation">
        <button 
          className={`tab-button ${activeTab === 'name' ? 'active' : ''}`}
          onClick={() => setActiveTab('name')}
        >
          🔍 Name Matcher
        </button>
        <button 
          className={`tab-button ${activeTab === 'recipe' ? 'active' : ''}`}
          onClick={() => setActiveTab('recipe')}
        >
          🤖 Real AI Recipe Generator
        </button>
      </nav>

      <main className="main-content">
        {activeTab === 'name' && <NameMatcher />}
        {activeTab === 'recipe' && <RecipeChatbot />}
      </main>

      <footer className="App-footer">
        <p>Built with React + FastAPI | AI Assignment 2024</p>
      </footer>
    </div>
  );
}

export default App;
