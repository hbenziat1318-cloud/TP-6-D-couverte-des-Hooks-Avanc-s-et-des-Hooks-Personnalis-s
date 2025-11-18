// src/components/CompteurRendu.js
import React, { useRef, useEffect, useState } from 'react';
import './CompteurRendu.css';

function CompteurRendu() {
  const compteur = useRef(0);
  const [trigger, setTrigger] = useState(0);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    compteur.current += 1;
    const timestamp = new Date().toLocaleTimeString();
    setHistory(prev => [...prev.slice(-4), { count: compteur.current, time: timestamp }]);
    
    console.log(`?? Le composant a été affiché ${compteur.current} fois.`);
  });

  const forceRerender = () => {
    setTrigger(prev => prev + 1);
  };

  const resetCompteur = () => {
    compteur.current = 0;
    setHistory([]);
    setTrigger(prev => prev + 1);
  };

  return (
    <div className="compteur-rendu">
      <div className="rendu-display magic-display">
        <div className="rendu-counter">
          <span className="rendu-number">{compteur.current}</span>
          <span className="rendu-label">rendus effectués</span>
        </div>
        <div className="rendu-particles">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="particle" style={{ animationDelay: `${i * 0.2}s` }}>?</div>
          ))}
        </div>
      </div>
      
      <div className="rendu-controls">
        <button className="btn btn-magic btn-warning" onClick={forceRerender}>
          <span className="btn-icon">??</span>
          Forcer un re-rendu
          <span className="btn-badge">+1</span>
        </button>
        
        <button className="btn btn-magic btn-secondary" onClick={resetCompteur}>
          <span className="btn-icon">??</span>
          Reset Compteur
        </button>
      </div>

      <div className="rendu-history">
        <h4 className="history-title">?? Historique des rendus</h4>
        <div className="history-list">
          {history.map((item, index) => (
            <div key={index} className="history-item">
              <span className="history-count">#{item.count}</span>
              <span className="history-time">{item.time}</span>
              <div className="history-bar" style={{ width: `${(item.count / compteur.current) * 100}%` }}></div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="rendu-info magic-info">
        <div className="info-item">
          <span className="info-icon">??</span>
          <div>
            <strong>useRef</strong> ne déclenche pas de re-rendu
          </div>
        </div>
        <div className="info-item">
          <span className="info-icon">??</span>
          <div>
            Vérifiez la console du navigateur
          </div>
        </div>
        <div className="info-item">
          <span className="info-icon">?</span>
          <div>
            Compteur persistant entre les rendus
          </div>
        </div>
      </div>
    </div>
  );
}

export default CompteurRendu;
