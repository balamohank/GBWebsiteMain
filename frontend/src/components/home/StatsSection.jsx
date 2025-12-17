import React from 'react';
import { stats } from '../../data/mock';
import StatsCard from '../ui/StatsCard';

const StatsSection = () => {
  return (
    <section className="stats">
      <div className="container">
        <div className="stats__grid">
          {stats.map((stat) => (
            <StatsCard 
              key={stat.label}
              value={stat.value}
              label={stat.label}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
