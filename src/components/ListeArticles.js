// src/components/ListeArticles.js
import React from 'react';
import useFetch from '../hooks/useFetch';
import './ListeArticles.css';

function ListeArticles() {
  const { data, chargement, erreur } = useFetch('https://jsonplaceholder.typicode.com/posts?_limit=6');

  if (chargement) return (
    <div className="chargement-container">
      <div className="chargement-animation">
        <div className="book">
          <div className="book__pg-shadow"></div>
          <div className="book__pg"></div>
          <div className="book__pg book__pg--2"></div>
          <div className="book__pg book__pg--3"></div>
          <div className="book__pg book__pg--4"></div>
          <div className="book__pg book__pg--5"></div>
        </div>
      </div>
      <p className="chargement-text">Chargement des articles magiques...</p>
      <div className="loading-dots">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  );

  if (erreur) return (
    <div className="erreur-container magic-error">
      <div className="erreur-icon">💥</div>
      <h3 className="erreur-title">Erreur de chargement</h3>
      <p className="erreur-message">{erreur.message}</p>
      <button 
        className="btn btn-magic btn-primary" 
        onClick={() => window.location.reload()}
      >
        <span className="btn-icon">🔄</span>
        Réessayer
      </button>
    </div>
  );

  return (
    <div className="liste-articles">
      <div className="articles-header">
        <div className="articles-stats">
          <span className="stat-badge">
            📚 {data?.length || 0} articles magiques chargés
          </span>
        </div>
        <div className="articles-filter">
          <span className="filter-text">Derniers articles</span>
        </div>
      </div>
      
      <div className="articles-grid">
        {data && data.map((article) => (
          <article key={article.id} className="article-card magic-article">
            <div className="article-glow"></div>
            <div className="article-header">
              <span className="article-badge">#{article.id}</span>
              <div className="article-meta">
                <span className="article-user">👤 User {article.userId}</span>
              </div>
            </div>
            <h3 className="article-title">{article.title}</h3>
            <p className="article-body">{article.body}</p>
            <div className="article-footer">
              <button className="article-btn">
                <span className="btn-icon">📖</span>
                Lire la suite
              </button>
              <div className="article-actions">
                <span className="action-icon">❤️</span>
                <span className="action-icon">🔖</span>
                <span className="action-icon">🔗</span>
              </div>
            </div>
          </article>
        ))}
      </div>
      
      <div className="hook-info magic-info">
        <div className="info-item">
          <span className="info-icon">🔄</span>
          <div>
            Utilisation du Hook personnalisé <strong>useFetch</strong>
          </div>
        </div>
        <div className="info-item">
          <span className="info-icon">🌐</span>
          <div>
            Données récupérées depuis JSONPlaceholder API
          </div>
        </div>
      </div>
    </div>
  );
}

export default ListeArticles;
