// src/components/Compteur.js
import React, { useReducer } from 'react';
import './Compteur.css';

const initialState = { count: 0 };

function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    case 'reset':
      return { count: 0 };
    case 'double':
      return { count: state.count * 2 };
    default:
      throw new Error('Action non reconnue');
  }
}

function Compteur() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div className="compteur">
      <div className="compteur-display magic-display">
        <div className="pulse-effect"></div>
        <span className="compteur-value">{state.count}</span>
        <div className="compteur-glow"></div>
      </div>
      
      <div className="compteur-controls">
        <button 
          className="btn btn-magic btn-danger"
          onClick={() => dispatch({ type: 'decrement' })}
        >
          <span className="btn-icon">➖</span>
          Décrémenter
        </button>
        
        <button 
          className="btn btn-magic btn-secondary"
          onClick={() => dispatch({ type: 'reset' })}
        >
          <span className="btn-icon">🔄</span>
          Reset
        </button>
        
        <button 
          className="btn btn-magic btn-success"
          onClick={() => dispatch({ type: 'increment' })}
        >
          <span className="btn-icon">➕</span>
          Incrémenter
        </button>
        
        <button 
          className="btn btn-magic btn-warning"
          onClick={() => dispatch({ type: 'double' })}
        >
          <span className="btn-icon">⚡</span>
          Double
        </button>
      </div>
      
      <div className="compteur-info magic-info">
        <div className="info-item">
          <span className="info-icon">🔄</span>
          <div>
            <strong>useReducer</strong> pour gérer l'état complexe
          </div>
        </div>
        <div className="info-item">
          <span className="info-icon">🎯</span>
          <div>
            Actions : increment, decrement, reset, double
          </div>
        </div>
      </div>
    </div>
  );
}

export default Compteur;
