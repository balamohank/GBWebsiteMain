import React from 'react';
import { CheckCircle, ShieldCheck, Zap, Globe } from 'lucide-react';
import { features } from '../../data/mock';

const iconMap = {
  'check-circle': CheckCircle,
  'shield-check': ShieldCheck,
  zap: Zap,
  globe: Globe,
};

const FeaturesSection = () => {
  return (
    <section className="features">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <h2 className="label">Trust and Transparency</h2>
          <h3 className="heading-lg">
            Technology Built Within
            <span className="text-gold-gradient"> Transparent Frameworks</span>
          </h3>
          <p className="text-body" style={{ maxWidth: '42rem', margin: '1.5rem auto 0' }}>
            Gold Bucks maintains the highest commitments to responsible finance,  security,
            and transparency in the industry.
          </p>
        </div>

        {/* Features Grid */}
        <div className="features__grid">
          {features.map((feature) => {
            const Icon = iconMap[feature.icon] || CheckCircle;
            return (
              <div key={feature.id} className="features__card">
                <div className="features__card-icon">
                  <Icon />
                </div>
                <h4 className="features__card-title">{feature.title}</h4>
                <p className="features__card-desc">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
