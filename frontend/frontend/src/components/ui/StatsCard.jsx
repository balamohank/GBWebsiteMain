import React from 'react';
import './StatsCard.css';

const StatsCard = ({ value, label }) => {
  return (
    <div className="stats-outer">
      <div className="stats-dot"></div>
      <div className="stats-card">
        <div className="stats-ray"></div>
        <div className="stats-text">{value}</div>
        <div className="stats-label">{label}</div>
        <div className="stats-line topl"></div>
        <div className="stats-line bottoml"></div>
        <div className="stats-line leftl"></div>
        <div className="stats-line rightl"></div>
      </div>
    </div>
  );
};

export default StatsCard;
