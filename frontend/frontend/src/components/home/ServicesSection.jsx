import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Layers, RefreshCw, Building, ArrowRight } from 'lucide-react';
import { services } from '../../data/mock';

const iconMap = {
  'trending-up': TrendingUp,
  layers: Layers,
  'refresh-cw': RefreshCw,
  building: Building,
};

const ServicesSection = () => {
  return (
    <section className="services">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <h2 className="label">Designed for Individuals & Enterprises</h2>
          <h3 className="heading-lg">
            A Suite of Automated
            <span className="text-gold-gradient"> Gold Products</span>
          </h3>
        </div>

        {/* Services Grid */}
        <div className="services__grid">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || TrendingUp;
            // const isLarge = index === 0;
            const isLarge = 0;
            
            return (
              <Link
                key={service.id}
                to={service.link}
                className={`services__card ${isLarge ? 'services__card--large' : ''}`}
              >
                <div className="services__card-bg" />
                
                <div className="services__card-content">
                  <div className="card-icon">
                    <Icon />
                  </div>

                  <p className="services__card-subtitle">{service.subtitle}</p>
                  <h4 className="services__card-title">{service.title}</h4>
                  <p className="services__card-desc">{service.description}</p>

                  <div className="services__card-link">
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>

                {/* {isLarge && <div className="services__card-decoration" />} */}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
