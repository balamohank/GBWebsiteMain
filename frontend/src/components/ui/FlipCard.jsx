import React from 'react';
import './FlipCard.css';

const FlipCard = ({ icon: Icon, symbol, title, description, features }) => {
  return (
    <div className="flip-card">
      <div className="flip-content">
        {/* Back (shown first, flips to front on hover) */}
        <div className="flip-back">
          <div className="flip-back-content">
            <div className="flip-icon-container">
              {Icon && <Icon className="flip-icon" />}
            </div>
            <span className="flip-hover-text">Hover Me</span>
          </div>
          <div className="flip-circle" id="bottom"></div>
          <div className="flip-circle" id="right"></div>
        </div>
        
        {/* Front (shown on hover) */}
        <div className="flip-front">
          <div className="flip-front-content">
            <div className="flip-badge">{symbol}</div>
            <div className="flip-spacer"></div>
            <div className="flip-description">
              <div className="flip-title">
                <p><strong>{title}</strong></p>
              </div>
              <p className="flip-desc-text">{description}</p>
              <div className="flip-features">
                {features && features.slice(0, 2).map((feature, idx) => (
                  <span key={idx} className="flip-feature">{feature}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlipCard;
