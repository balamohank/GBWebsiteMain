import React from 'react';
import { partners } from '../../data/mock';

const PartnersSection = () => {
  return (
    <section className="py-20 bg-black border-y border-amber-900/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <p className="text-center text-gray-500 text-sm uppercase tracking-widest mb-12">
          Trusted by Industry Leaders
        </p>
        
        {/* Partner Logos - Infinite Scroll Animation */}
        <div className="relative overflow-hidden">
          <div className="flex animate-marquee space-x-12">
            {[...partners, ...partners].map((partner, index) => (
              <div
                key={`${partner.id}-${index}`}
                className="flex-shrink-0 w-40 h-16 bg-amber-400/5 border border-amber-400/10 rounded-xl flex items-center justify-center hover:bg-amber-400/10 hover:border-amber-400/20 transition-all duration-300 group"
              >
                <span className="text-gray-500 group-hover:text-amber-400/70 font-medium transition-colors">
                  {partner.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
