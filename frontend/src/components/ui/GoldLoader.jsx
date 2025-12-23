import React from 'react';
import './GoldLoader.css';

const GoldLoader = () => {
  return (
    <div className="gold-loader-container">
      <div className="loader">
        <div className="node"></div>
        <div className="thread t1"></div>
        <div className="thread t2"></div>
        <div className="thread t3"></div>
        <div className="thread t4"></div>
      </div>
    </div>
  );
};

export default GoldLoader;
