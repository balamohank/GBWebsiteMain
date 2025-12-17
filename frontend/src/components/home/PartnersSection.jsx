import React from 'react';
import { partners } from '../../data/mock';

const PartnersSection = () => {
  return (
    <section className="partners">
      <div className="container">
        <p className="partners__label">Trusted by Industry Leaders</p>
        
        {/* Partner Logos - Infinite Scroll Animation */}
        <div className="partners__track">
          <div className="partners__list animate-marquee">
            {[...partners, ...partners].map((partner, index) => (
              <div key={`${partner.id}-${index}`} className="partners__item">
                <span className="partners__item-name">{partner.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
