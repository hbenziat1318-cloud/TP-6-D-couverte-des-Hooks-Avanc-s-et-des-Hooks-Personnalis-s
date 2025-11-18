// src/App.js
import React from 'react';
import Compteur from './components/Compteur';
import FocusInput from './components/FocusInput';
import CompteurRendu from './components/CompteurRendu';
import ListeArticles from './components/ListeArticles';
import Timer from './components/Timer';
import './App.css';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">
            <span className="title-icon">🎯</span>
            TP Hooks Avancés - Niveau Débutant
          </h1>
          <p className="app-subtitle">
            Découverte des Hooks React Avancés avec un Design Magique ✨
          </p>
        </div>
        <div className="floating-elements">
          <div className="floating-element element-1">⚡</div>
          <div className="floating-element element-2">🎨</div>
          <div className="floating-element element-3">🚀</div>
        </div>
      </header>

      <main className="app-main">
        <div className="components-grid">
          <section className="component-card magic-card">
            <div className="card-header">
              <h2>🧮 Compteur avec useReducer</h2>
              <span className="badge badge-reducer">useReducer</span>
            </div>
            <Compteur />
          </section>

          <section className="component-card magic-card">
            <div className="card-header">
              <h2>🎯 Focus avec useRef</h2>
              <span className="badge badge-ref">useRef</span>
            </div>
            <FocusInput />
          </section>

          <section className="component-card magic-card">
            <div className="card-header">
              <h2>📊 Compteur de rendus</h2>
              <span className="badge badge-effect">useRef + useEffect</span>
            </div>
            <CompteurRendu />
          </section>

          <section className="component-card magic-card">
            <div className="card-header">
              <h2>📝 Liste d'articles</h2>
              <span className="badge badge-custom">Hook Personnalisé</span>
            </div>
            <ListeArticles />
          </section>

          <section className="component-card magic-card">
            <div className="card-header">
              <h2>⏱️ Timer avec nettoyage</h2>
              <span className="badge badge-effect">useEffect</span>
            </div>
            <Timer />
          </section>
        </div>
      </main>

      <footer className="app-footer">
        <div className="footer-content">
          <p>TP React - Hooks Avancés • Créé avec ❤️ et un peu de Magie CSS</p>
          <div className="footer-sparkles">
            <span>✨</span><span>🌟</span><span>💫</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
