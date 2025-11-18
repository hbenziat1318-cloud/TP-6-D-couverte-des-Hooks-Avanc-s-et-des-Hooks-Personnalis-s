// src/components/FocusInput.js
import React, { useRef, useState } from 'react';
import './FocusInput.css';

function FocusInput() {
  const inputRef = useRef(null);
  const [isFocused, setIsFocused] = useState(false);
  const [inputValue, setInputValue] = useState('');

  const handleFocus = () => {
    inputRef.current.focus();
    setIsFocused(true);
    
    setTimeout(() => setIsFocused(false), 2000);
  };

  const handleInputFocus = () => {
    setIsFocused(true);
  };

  const handleInputBlur = () => {
    setIsFocused(false);
  };

  return (
    <div className="focus-input">
      <div className="input-container">
        <div className={`input-wrapper ${isFocused ? 'focused' : ''}`}>
          <input 
            ref={inputRef}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Cliquez sur le bouton pour me focus..."
            className="focus-input-field magic-input"
            onFocus={handleInputFocus}
            onBlur={handleInputBlur}
          />
          <div className="input-decoration">
            <div className="input-sparkle"></div>
            <div className="input-glow"></div>
          </div>
          <div className="floating-label">
            ?? Zone de texte magique
          </div>
        </div>
      </div>
      
      <div className="focus-controls">
        <button 
          className="btn btn-magic btn-primary focus-btn"
          onClick={handleFocus}
        >
          <span className="btn-icon">??</span>
          Focus Magique
          <span className="btn-sparkle">?</span>
        </button>
        
        <button 
          className="btn btn-magic btn-secondary"
          onClick={() => setInputValue('')}
        >
          <span className="btn-icon">??</span>
          Effacer
        </button>
      </div>
      
      <div className="focus-info magic-info">
        <div className="info-item">
          <span className="info-icon">??</span>
          <div>
            <strong>useRef</strong> permet de manipuler le DOM directement
          </div>
        </div>
        <div className="info-item">
          <span className="info-icon">?</span>
          <div>
            Pas de re-rendu lors de la modification de la ref
          </div>
        </div>
      </div>
    </div>
  );
}

export default FocusInput;
