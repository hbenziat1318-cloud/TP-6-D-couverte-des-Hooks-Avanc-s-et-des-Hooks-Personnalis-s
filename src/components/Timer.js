// src/components/Timer.js
import React, { useState, useEffect } from 'react';
import './Timer.css';

function Timer() {
  const [secondes, setSecondes] = useState(0);
  const [isRunning, setIsRunning] = useState(true);
  const [laps, setLaps] = useState([]);

  useEffect(() => {
    if (!isRunning) return;

    const id = setInterval(() => {
      setSecondes((s) => s + 1);
    }, 1000);

    return () => clearInterval(id);
  }, [isRunning]);

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setSecondes(0);
    setLaps([]);
    setIsRunning(true);
  };

  const recordLap = () => {
    setLaps(prev => [...prev, secondes]);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getProgress = () => {
    return (secondes % 60) * (282.6 / 60);
  };

  return (
    <div className="timer">
      <div className="timer-display">
        <div className="timer-circle">
          <div className="timer-progress">
            <svg viewBox="0 0 100 100" className="progress-ring">
              <defs>
                <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ff6b6b" />
                  <stop offset="50%" stopColor="#feca57" />
                  <stop offset="100%" stopColor="#48dbfb" />
                </linearGradient>
              </defs>
              <circle 
                cx="50" 
                cy="50" 
                r="45" 
                className="progress-ring-background"
              />
              <circle 
                cx="50" 
                cy="50" 
                r="45" 
                className="progress-ring-circle"
                strokeDasharray={`${getProgress()} 282.6`}
              />
            </svg>
          </div>
          <span className="timer-time">{formatTime(secondes)}</span>
          <div className="timer-glow"></div>
        </div>
        <div className="timer-status">
          <span className={`status-indicator ${isRunning ? 'running' : 'paused'}`}>
            {isRunning ? '?? En cours' : '?? En pause'}
          </span>
        </div>
      </div>
      
      <div className="timer-controls">
        <button 
          className={`btn btn-magic ${isRunning ? 'btn-danger' : 'btn-success'}`}
          onClick={toggleTimer}
        >
          <span className="btn-icon">
            {isRunning ? '??' : '??'}
          </span>
          {isRunning ? 'Pause' : 'Reprendre'}
        </button>
        
        <button 
          className="btn btn-magic btn-warning"
          onClick={recordLap}
          disabled={!isRunning}
        >
          <span className="btn-icon">??</span>
          Tour
        </button>
        
        <button 
          className="btn btn-magic btn-secondary"
          onClick={resetTimer}
        >
          <span className="btn-icon">??</span>
          Reset
        </button>
      </div>

      {laps.length > 0 && (
        <div className="laps-container">
          <h4 className="laps-title">?? Tours enregistrés</h4>
          <div className="laps-list">
            {laps.map((lap, index) => (
              <div key={index} className="lap-item">
                <span className="lap-number">Tour #{index + 1}</span>
                <span className="lap-time">{formatTime(lap)}</span>
                <div className="lap-progress">
                  <div 
                    className="lap-bar" 
                    style={{ width: `${(lap / Math.max(...laps)) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      
      <div className="timer-info magic-info">
        <div className="info-item">
          <span className="info-icon">??</span>
          <div>
            <strong>useEffect</strong> avec fonction de nettoyage
          </div>
        </div>
        <div className="info-item">
          <span className="info-icon">??</span>
          <div>
            <code>clearInterval</code> empêche les fuites mémoire
          </div>
        </div>
        <div className="info-item">
          <span className="info-icon">?</span>
          <div>
            Timer précis avec gestion d'état
          </div>
        </div>
      </div>
    </div>
  );
}

export default Timer;
